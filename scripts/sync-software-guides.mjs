#!/usr/bin/env node
/* global console, process */
/**
 * Sync the Software section from the product guides in their source repositories.
 *
 * Sources (English is the source of truth, see CONTRIBUTING.md):
 *   zsoftly/zs-northstar  docs/guides         -> software/northstar/
 *   zsoftly/zs-northstar  itsm/docs/guides    -> software/northstar-itsm/
 *   zsoftly/zs-crm        docs/guides/<id>/   -> software/chat/, software/crm/, software/hub/
 *   zsoftly/zs-crm        workspace/docs/guides -> software/workspace/
 *
 * Point ZS_NORTHSTAR_DIR and ZS_CRM_DIR at local checkouts of the source repositories. A source
 * without its variable is cloned over SSH into a temporary directory and removed afterwards.
 *
 * Writes:
 *   src/content/docs/software/**     English pages, one per guide, plus overview pages
 *   src/content/docs/fr/software/**  NorthStar translations and markers for other products
 *   public/images/software/**        images the guides reference
 *   astro.config.mjs                 only the lines between the BEGIN/END GENERATED markers
 *
 * Every file in those three folders belongs to this script. Do not edit them by hand: change the
 * source guide and run the sync again. Output is deterministic and formatted with the repo's
 * Prettier config, so `pnpm fmt` leaves it alone.
 *
 * Usage:
 *   node scripts/sync-software-guides.mjs           write the generated files
 *   node scripts/sync-software-guides.mjs --check   exit 1 if the committed files differ
 *
 * See docs/software-guides.md.
 */
import { execFileSync } from 'node:child_process';
import { Buffer } from 'node:buffer';
import { mkdtemp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const SCRIPT = 'scripts/sync-software-guides.mjs';
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const EN_DIR = 'src/content/docs/software';
export const FR_DIR = 'src/content/docs/fr/software';
export const IMAGE_DIR = 'public/images/software';
export const ICON_DIR = 'public/icons/software';
export const CONFIG_FILE = 'astro.config.mjs';
export const CHANGELOG_DIR = 'src/content/docs/changelog';
export const FR_CHANGELOG_DIR = 'src/content/docs/fr/changelog';
const RELEASE_NOTES_DIR = 'docs/release-notes';
const ROUTE_ROOT = '/software';
const IMAGE_ROUTE = '/images/software';
const ICON_ROUTE = '/icons/software';

export const SOURCES = {
  northstar: {
    repo: 'zsoftly/zs-northstar',
    branch: 'zsoftly',
    env: 'ZS_NORTHSTAR_DIR',
  },
  crm: {
    repo: 'zsoftly/zs-crm',
    branch: 'main',
    env: 'ZS_CRM_DIR',
  },
};

/**
 * Products in sidebar and card order. `product` is the frontmatter value the source guides use.
 * A product whose guide folder is missing or empty is left out of the site until guides exist.
 */
export const PRODUCTS = [
  {
    id: 'northstar',
    name: 'NorthStar',
    short: 'NorthStar',
    source: 'northstar',
    dir: 'docs/guides',
    product: 'northstar',
    description:
      'Plan and track team work: boards, issues, sprints, releases, roadmaps and reports.',
  },
  {
    id: 'northstar-itsm',
    name: 'NorthStar ITSM',
    short: 'NorthStar ITSM',
    source: 'northstar',
    dir: 'itsm/docs/guides',
    product: 'itsm',
    description:
      'Run a service desk: requests, incidents, problems, changes, on-call and a knowledge base.',
  },
  {
    id: 'chat',
    name: 'ZSoftly Chat',
    short: 'Chat',
    source: 'crm',
    dir: 'docs/guides/chat',
    product: 'chat',
    description: 'Talk with your team in channels, direct messages, huddles and meetings.',
  },
  {
    id: 'workspace',
    name: 'ZSoftly Workspace',
    short: 'Workspace',
    source: 'crm',
    dir: 'workspace/docs/guides',
    product: 'workspace',
    description:
      'Drive, Docs, Mail, Calendar and Meet, with one inbox and one search across your apps.',
  },
  {
    id: 'crm',
    name: 'ZSoftly CRM',
    short: 'CRM',
    source: 'crm',
    dir: 'docs/guides/crm',
    product: 'crm',
    description: 'Track leads and deals through to a win.',
  },
  {
    id: 'hub',
    name: 'ZSoftly Hub',
    short: 'Hub',
    source: 'crm',
    dir: 'docs/guides/hub',
    product: 'hub',
    description: 'The home page and app launcher for ZSoftly business apps.',
  },
];

/** Source audiences, mapped onto the three audiences the site shows. */
export const AUDIENCE_BUCKETS = {
  users: 'users',
  requesters: 'users',
  agents: 'agents',
  change: 'agents',
  channels: 'agents',
  incident: 'agents',
  knowledge: 'agents',
  oncall: 'agents',
  reports: 'agents',
  services: 'agents',
  admin: 'admins',
  admins: 'admins',
};

/**
 * Audiences never published. admin-internal guides are for ZSoftly staff. operators guides cover
 * running the software yourself: they wait for the licence decision, so they stay out until it is
 * made. Guides under an `internal` folder are excluded whatever their audience.
 */
export const EXCLUDED_AUDIENCES = ['admin-internal', 'operators'];

/** The folder that becomes the audience's own page. Any other folder becomes a sub-group. */
const PRIMARY_FOLDERS = {
  users: ['users', 'requesters'],
  agents: ['agents'],
  admins: ['admin', 'admins'],
};

export const BUCKETS = [
  { id: 'users', label: 'Users' },
  { id: 'agents', label: 'Agents' },
  { id: 'admins', label: 'Admins' },
];

/** French sidebar labels for the labels this script adds. Product names and guide titles stay. */
export const FR_LABELS = {
  Software: 'Logiciels',
  Overview: "Vue d'ensemble",
  Users: 'Utilisateurs',
  Agents: 'Agents',
  Admins: 'Administrateurs',
  'Release Notes': 'Notes de version',
};

/**
 * File names never published, in any folder, compared case-insensitively. Acknowledgements are
 * shown in the apps only, to signed-in users.
 */
export const EXCLUDED_FILES = ['acknowledgements.md'];

const isExcludedFile = (relPath) =>
  EXCLUDED_FILES.includes(path.posix.basename(relPath).toLowerCase());

/**
 * Never published: an excluded file name, an `internal` folder, an excluded audience, or any
 * `*-internal` audience.
 */
export function isExcluded(relPath, audience) {
  return (
    isExcludedFile(relPath) ||
    relPath.split('/').includes('internal') ||
    EXCLUDED_AUDIENCES.includes(audience) ||
    /-internal$/.test(audience ?? '')
  );
}

/** Text that must not reach a public page: private addresses and internal host names. */
const FORBIDDEN = [
  {
    name: 'private IPv4 address',
    re: /\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/,
  },
  { name: 'internal host name', re: /\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:internal|local|lan)\b/i },
  // Internal ZCP names end in .zcp (siem.zcp, plt-np.yow.zcp). Public names continue after it
  // (docs.zcp.zsoftly.ca), so a label after .zcp makes the name public.
  { name: 'internal host name', re: /\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.zcp\b(?!\.[a-z0-9])/i },
  // The framework the products are built on is not product wording on public pages. "Desk" as a
  // product name, not "service desk" or "help desk".
  { name: 'framework product name', re: /\b(?:Frappe|ERPNext)\b/i },
  {
    name: 'framework product name',
    re: /(?<!\b(?:[Ss]ervice|[Hh]elp|[Ss]upport|[Ff]ront)[ -])\bDesk\b/,
  },
];

const ASIDES = {
  note: 'note',
  tip: 'tip',
  important: 'caution',
  warning: 'caution',
  caution: 'caution',
  danger: 'danger',
};

const BEGIN = (name) => `// BEGIN GENERATED ${name} (${SCRIPT}). Do not edit by hand.`;
const END = (name) => `// END GENERATED ${name}`;

// ── Frontmatter ───────────────────────────────────────────────────────────

/**
 * Parse the flat frontmatter the guides use: `key: value` and `key: [a, b]`. Anything else is an
 * error, so a new construct in a source guide is noticed rather than dropped.
 */
export function parseFrontmatter(text, file = '<input>') {
  const source = text.replace(/\r\n?/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(source);
  if (!match) throw new Error(`${file}: no frontmatter`);
  const data = {};
  // Prettier wraps long summaries and inline lists onto indented continuation lines.
  for (const line of match[1]
    .replace(
      /^(summary|help_keys):((?:\n +[^\n]+)+)/gm,
      (all, key, value) => key + ': ' + value.trim().replace(/\n +/g, ' ')
    )
    .split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const kv = /^([A-Za-z_][\w-]*):(?:\s+(.*))?$/.exec(line);
    if (!kv) throw new Error(`${file}: unsupported frontmatter line: ${line}`);
    const raw = (kv[2] ?? '').trim();
    let value;
    if (raw.startsWith('[') && raw.endsWith(']')) {
      value = raw
        .slice(1, -1)
        .split(',')
        .map((item) => unquote(item.trim()))
        .filter(Boolean);
    } else {
      value = unquote(raw);
    }
    data[kv[1]] = value;
  }
  return { data, body: source.slice(match[0].length) };
}

function unquote(value) {
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) return JSON.parse(value);
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

const yamlString = (value) => JSON.stringify(String(value));

function frontmatter(comment, fields) {
  const lines = ['---', ...comment.map((line) => `# ${line}`)];
  for (const [key, value] of fields) {
    if (value === undefined || value === null || value === '') continue;
    if (typeof value === 'object' && !Array.isArray(value)) {
      lines.push(`${key}:`);
      for (const [childKey, childValue] of Object.entries(value)) {
        lines.push(`  ${childKey}: ${childValue}`);
      }
    } else if (typeof value === 'string' && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      lines.push(`${key}: ${yamlString(value)}`);
    } else {
      lines.push(`${key}: ${value}`);
    }
  }
  lines.push('---', '');
  return lines.join('\n');
}

// ── Body transforms ───────────────────────────────────────────────────────

/** Split markdown into prose and fenced code so transforms never touch code. */
function splitFences(body) {
  const parts = [];
  const lines = body.split('\n');
  let buffer = [];
  let fence = null;
  for (const line of lines) {
    const open = /^(\s*)(`{3,}|~{3,})/.exec(line);
    if (!fence && open) {
      if (buffer.length) parts.push({ code: false, text: buffer.join('\n') });
      buffer = [line];
      fence = open[2];
      continue;
    }
    buffer.push(line);
    if (fence && new RegExp(`^\\s*${fence[0]}{${fence.length},}\\s*$`).test(line)) {
      parts.push({ code: true, text: buffer.join('\n') });
      buffer = [];
      fence = null;
    }
  }
  if (buffer.length) parts.push({ code: Boolean(fence), text: buffer.join('\n') });
  return parts;
}

/** `> **Note:** text` blockquotes become Starlight asides in the blank-line block form. */
export function convertAsides(text) {
  const lines = text.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i += 1) {
    const head = /^>\s*\*\*(Note|Tip|Important|Warning|Caution|Danger):?\*\*:?\s*(.*)$/i.exec(
      lines[i]
    );
    if (!head) {
      out.push(lines[i]);
      continue;
    }
    const content = [head[2]];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1])) {
      i += 1;
      content.push(lines[i].replace(/^>\s?/, ''));
    }
    const type = ASIDES[head[1].toLowerCase()];
    out.push(`:::${type}`, '', content.join('\n').trim(), '', ':::');
  }
  return out.join('\n');
}

/** Fictional example domains use .ca (docs/content-standards.md). */
export function canadianExamples(text) {
  return text.replace(/\bexample\.(?:com|org|net)\b/g, 'example.ca');
}

// ── Title case ────────────────────────────────────────────────────────────

/**
 * Minor words stay lower case unless first, last or after a colon (AP style: articles,
 * coordinating conjunctions and prepositions of three letters or fewer).
 */
const MINOR_WORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'but',
  'for',
  'nor',
  'or',
  'so',
  'yet',
  'as',
  'at',
  'by',
  'in',
  'of',
  'on',
  'per',
  'to',
  'via',
  'vs',
  'vs.',
]);
/** A minor word after one of these verbs is a particle ("Sign In", "Turn On") and is capitalised. */
const PHRASAL_VERBS = new Set([
  'sign',
  'signing',
  'log',
  'logging',
  'check',
  'checking',
  'turn',
  'turning',
  'opt',
  'plug',
  'switch',
  'fill',
  'hand',
  'zoom',
  'lock',
  'power',
  'carry',
  'hold',
]);

const capitalise = (word) => word.charAt(0).toUpperCase() + word.slice(1);

function titleCaseWord(word, { force, previous, previous2 }) {
  // Leading and trailing punctuation such as ( " * _ stays where it is.
  const [, lead, core, trail] = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u.exec(word);
  // Keep anything that is not a plain word: numbers, @mentions, /paths, ⌘K.
  if (!core || !/^\p{L}/u.test(core) || /[^\p{L}\p{N}'’.\-/]/u.test(core)) return word;
  if (/[@/#⌘]/u.test(lead)) return word;
  const parts = core.split(/([-/])/);
  const out = parts.map((part, index) => {
    if (part === '-' || part === '/' || !part) return part;
    // Parts the author capitalised are names, acronyms or UI labels: NorthStar, SLA, Wi-Fi, To Do.
    if (/\p{Lu}/u.test(part)) return part;
    const lower = part.toLowerCase();
    if (index === 0) {
      // The first part of a hyphenated compound is always capitalised: On-Call, Up-to-Date.
      const compound = parts.length > 1;
      // "Sign In", and "Turn It On" where a pronoun sits between the verb and its particle.
      const particle =
        MINOR_WORDS.has(lower) &&
        (PHRASAL_VERBS.has(previous) ||
          (['it', 'them', 'this'].includes(previous) && PHRASAL_VERBS.has(previous2)));
      return force || compound || particle || !MINOR_WORDS.has(lower) ? capitalise(part) : part;
    }
    return MINOR_WORDS.has(lower) ? part : capitalise(part);
  });
  return `${lead}${out.join('')}${trail}`;
}

/**
 * Title case for a heading or title written in sentence case (docs/content-standards.md). Words the
 * author already capitalised, inline code and `{#id}` markers stay as they are, so product names,
 * acronyms and UI labels survive. The source guides keep sentence case for the in-app Guides.
 */
export function titleCase(text) {
  const tokens = text.split(/(`[^`]*`|\{#[^}]*\}|\s+)/).filter((token) => token !== '');
  const words = tokens
    .map((token, index) => ({ token, index }))
    .filter(({ token }) => !/^\s+$/.test(token) && !token.startsWith('{#'));
  words.forEach((word, n) => {
    if (word.token.startsWith('`')) return;
    const before = words[n - 1];
    const force = n === 0 || n === words.length - 1 || /:$/.test(before?.token ?? '');
    const plain = (w) =>
      w && !w.token.startsWith('`') ? w.token.toLowerCase().replace(/[^\p{L}]/gu, '') : '';
    tokens[word.index] = titleCaseWord(word.token, {
      force,
      previous: plain(before),
      previous2: plain(words[n - 2]),
    });
  });
  return tokens.join('');
}

/** Body headings (## and below) in title case. */
export function titleCaseHeadings(text) {
  return text.replace(
    /^(#{2,6}[ \t]+)(.+?)[ \t]*$/gm,
    (_, hashes, heading) => hashes + titleCase(heading)
  );
}

const isRelative = (target) => !/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(target);

/**
 * Rewrite relative links and images. `resolveLink(sourceRel)` returns the site route for a guide,
 * `null` for an excluded guide, or `undefined` when nothing matches. `addImage(sourceRel)` returns
 * the public URL for an image.
 */
export function rewriteLinks(text, { from, resolveLink, addImage, warn = () => {} }) {
  const dir = path.posix.dirname(from);
  return text.replace(
    /(!?)\[((?:[^\]\\]|\\.)*)\]\(\s*<?([^)\s>]+)>?((?:\s+"[^"]*")?)\s*\)/g,
    (whole, bang, label, target, title) => {
      if (!isRelative(target)) return whole;
      const [rawPath, anchor = ''] = target.split('#');
      const resolved = path.posix.normalize(path.posix.join(dir, decodeURIComponent(rawPath)));
      if (bang) {
        return `![${label}](${addImage(resolved)}${title})`;
      }
      if (!rawPath.endsWith('.md')) {
        throw new Error(`${from}: relative link to a non-guide file: ${target}`);
      }
      const route = resolveLink(resolved);
      if (route === null) {
        warn(`${from}: link to an unpublished guide dropped, text kept: ${target}`);
        return label;
      }
      if (route === undefined) throw new Error(`${from}: broken relative link: ${target}`);
      return `[${label}](${route}${anchor ? `#${anchor}` : ''}${title})`;
    }
  );
}

export function checkForbidden(text, file) {
  for (const { name, re } of FORBIDDEN) {
    const hit = re.exec(text);
    if (hit) throw new Error(`${file}: ${name} must not be published: ${hit[0]}`);
  }
}

export function transformBody(body, context) {
  const out = splitFences(body.replace(/\r\n?/g, '\n'))
    .map((part) =>
      part.code
        ? part.text
        : (context.french ? (text) => text : titleCaseHeadings)(
            rewriteLinks(convertAsides(part.text), context)
          ).replace(/^# .*\n+/, '')
    )
    .join('\n');
  const result = canadianExamples(out).trim() + '\n';
  checkForbidden(result, context.from);
  return result;
}

// ── Collect ───────────────────────────────────────────────────────────────

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir, base = dir) {
  if (!(await exists(dir))) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full, base)));
    else files.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return files.sort();
}

const slugOf = (file) => path.posix.basename(file, '.md').replace(/^\d+-/, '');
const numberOf = (file) => Number(/^(\d+)-/.exec(path.posix.basename(file))?.[1] ?? 0);

/** Read every guide of every product. Returns products with their guides placed on the site. */
export async function collect(sourceDirs, { products = PRODUCTS, log = console.log } = {}) {
  const result = [];
  for (const product of products) {
    const sourceDir = sourceDirs[product.source];
    const root = path.join(sourceDir, product.dir);
    // Guides live in audience folders. Files at the top of a guides folder, such as its README,
    // are notes for authors and are not shown (the source repositories follow the same rule).
    const files = (await walk(root)).filter((file) => file.endsWith('.md') && file.includes('/'));
    const guides = [];
    const excluded = new Set();
    for (const rel of files) {
      // Checked before reading: an excluded file need not be a guide at all.
      if (isExcludedFile(rel)) {
        excluded.add(rel);
        continue;
      }
      const text = await readFile(path.join(root, rel), 'utf8');
      const where = `${SOURCES[product.source].repo}:${product.dir}/${rel}`;
      const { data, body } = parseFrontmatter(text, where);
      if (isExcluded(rel, data.audience)) {
        excluded.add(rel);
        continue;
      }
      if (!data.title) throw new Error(`${where}: no title`);
      data.title = titleCase(data.title);
      if (data.product && data.product !== product.product) {
        throw new Error(`${where}: product is "${data.product}", expected "${product.product}"`);
      }
      const bucket = AUDIENCE_BUCKETS[data.audience];
      if (!bucket) throw new Error(`${where}: unknown audience "${data.audience}"`);
      let french;
      if (product.id === 'northstar') {
        const file = path.join(sourceDirs.northstar, 'docs/fr-CA/guides', rel);
        french = parseFrontmatter(await readFile(file, 'utf8'), file);
        if (
          !french.data.title ||
          !french.body.trim() ||
          french.body.trim() === body.trim() ||
          french.data.audience !== data.audience ||
          french.data.product !== data.product ||
          french.data.updated !== data.updated ||
          JSON.stringify(french.data.help_keys) !== JSON.stringify(data.help_keys)
        ) {
          throw new Error(file + ': missing or stale Canadian French translation');
        }
      }
      guides.push({ rel, data, body, bucket, french, folder: path.posix.dirname(rel) });
    }
    if (!guides.length) {
      log(
        `[INFO] ${product.name}: no published guides in ${SOURCES[product.source].repo}:${product.dir}, skipped`
      );
      continue;
    }
    result.push({ ...product, guides: place(product, guides), excluded });
  }
  return result;
}

/** Decide each guide's site path: <bucket>/[<sub-folder>/]<slug>, with 00-overview as index. */
function place(product, guides) {
  const primary = {};
  for (const bucket of Object.keys(PRIMARY_FOLDERS)) {
    const folders = new Set(guides.filter((g) => g.bucket === bucket).map((g) => g.folder));
    primary[bucket] = PRIMARY_FOLDERS[bucket].find((name) => folders.has(name));
  }
  const seen = new Map();
  for (const guide of guides) {
    const sub = guide.folder === primary[guide.bucket] ? '' : guide.folder.replace(/\//g, '-');
    const slug = slugOf(guide.rel);
    const isIndex = slug === 'overview' && numberOf(guide.rel) === 0;
    guide.group = sub;
    guide.isIndex = isIndex;
    guide.order = Number.isFinite(Number(guide.data.order))
      ? Number(guide.data.order)
      : numberOf(guide.rel);
    guide.sitePath = [guide.bucket, sub, isIndex ? '' : slug].filter(Boolean).join('/');
    guide.route = `${ROUTE_ROOT}/${product.id}/${guide.sitePath}/`;
    guide.file = `${product.id}/${guide.sitePath}${isIndex ? '/index' : ''}.md`;
    if (seen.has(guide.file)) {
      throw new Error(
        `${product.id}: ${guide.rel} and ${seen.get(guide.file)} both map to ${guide.file}`
      );
    }
    seen.set(guide.file, guide.rel);
  }
  return guides.sort(
    (a, b) =>
      a.bucket.localeCompare(b.bucket) ||
      a.group.localeCompare(b.group) ||
      Number(b.isIndex) - Number(a.isIndex) ||
      a.order - b.order ||
      a.rel.localeCompare(b.rel)
  );
}

// ── Build ─────────────────────────────────────────────────────────────────

function header(product, rel) {
  return [
    `Generated by ${SCRIPT} from ${SOURCES[product.source].repo} ${product.dir}/${rel}.`,
    'Do not edit: change the source guide and run the sync. See docs/software-guides.md.',
  ];
}

const OVERVIEW_HEADER = [
  `Generated by ${SCRIPT} from the product list in that script.`,
  'Do not edit: change the script and run the sync. See docs/software-guides.md.',
];

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
  );

function bucketsOf(product) {
  return BUCKETS.filter((bucket) => product.guides.some((g) => g.bucket === bucket.id));
}

function entryRoute(product, bucket) {
  const guides = product.guides.filter((g) => g.bucket === bucket && !g.group);
  const first =
    guides.find((g) => g.isIndex) ?? guides[0] ?? product.guides.find((g) => g.bucket === bucket);
  return first.route;
}

function softwareIndex(products, icons) {
  const cards = products.map((product) => {
    const icon = icons.has(`${product.id}.svg`)
      ? [
          '    <div class="mp-brand-icon">',
          `      <img src="${ICON_ROUTE}/${product.id}.svg" alt="" width="26" height="26" aria-hidden="true">`,
          '    </div>',
        ]
      : [];
    return [
      `  <a href="${ROUTE_ROOT}/${product.id}/" class="service-card">`,
      ...icon,
      '    <div>',
      `      <p class="service-name">${escapeHtml(product.name)}</p>`,
      `      <p class="service-desc">${escapeHtml(product.description)}</p>`,
      '    </div>',
      '  </a>',
    ].join('\n');
  });
  return [
    frontmatter(OVERVIEW_HEADER, [
      ['title', 'Software'],
      ['description', 'Guides for using, supporting and administering ZSoftly business software.'],
      ['tableOfContents', false],
    ]),
    'Pick a product to read its guides. Each product has guides for users and admins. Some also',
    'have guides for support agents.',
    '',
    '<div class="service-grid">',
    '',
    cards.join('\n\n'),
    '',
    '</div>',
    '',
  ].join('\n');
}

function productIndex(product) {
  const items = bucketsOf(product).map((bucket) => {
    const index = product.guides.find((g) => g.bucket === bucket.id && !g.group && g.isIndex);
    const summary = index?.data.summary ? `: ${index.data.summary}` : '';
    return `- [${bucket.label}](${entryRoute(product, bucket.id)})${summary}`;
  });
  return [
    frontmatter(OVERVIEW_HEADER, [
      ['title', product.name],
      ['description', product.description],
    ]),
    product.description,
    '',
    '## Guides by Audience',
    '',
    ...items,
    '',
  ].join('\n');
}

/** The site route of a page file, relative to the docs collection root. */
const routeOf = (docsFile) =>
  `/${docsFile.replace(/(?:^|\/)index\.md$/, '').replace(/\.md$/, '')}/`.replace(/\/+/g, '/');

function frMarker(docsFile, title, description, order) {
  return [
    frontmatter(
      [
        `Generated by ${SCRIPT}: English-only marker for src/content/docs/${docsFile}.`,
        'Do not edit: run the sync. See docs/software-guides.md.',
      ],
      [
        ['title', title],
        ['description', description],
        ['pagefind', false],
        ['sidebar', order === undefined ? undefined : { order }],
      ]
    ),
    ':::note',
    '',
    'Ce guide est offert en anglais seulement pour le moment. This guide is available in English only for now.',
    '',
    ':::',
    '',
    `[Lire ce guide en anglais](${routeOf(docsFile)})`,
    '',
  ].join('\n');
}

function sidebarItems(product) {
  const slugOfRoute = (route) => route.replace(/^\/|\/$/g, '');
  const items = [{ label: 'Overview', slug: `software/${product.id}` }];
  for (const bucket of bucketsOf(product)) {
    const guides = product.guides.filter((g) => g.bucket === bucket.id);
    const children = [];
    for (const guide of guides.filter((g) => !g.group)) {
      children.push({
        label: guide.isIndex ? 'Overview' : guide.data.title,
        slug: slugOfRoute(guide.route),
      });
    }
    const groups = [...new Set(guides.filter((g) => g.group).map((g) => g.group))];
    for (const group of groups) {
      const members = guides.filter((g) => g.group === group);
      const index = members.find((g) => g.isIndex);
      const label =
        index?.data.title ??
        group.replace(/(^|-)(\w)/g, (_, sep, ch) => `${sep ? ' ' : ''}${ch.toUpperCase()}`);
      if (members.length === 1) {
        children.push({ label, slug: slugOfRoute(members[0].route) });
        continue;
      }
      children.push({
        label,
        collapsed: true,
        items: members.map((g) => ({
          label: g.isIndex ? 'Overview' : g.data.title,
          slug: slugOfRoute(g.route),
        })),
      });
    }
    items.push({ label: bucket.label, collapsed: true, items: children });
  }
  return { label: product.name, collapsed: true, items };
}

const jsString = (value) => `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

function toJs(value) {
  if (Array.isArray(value)) return `[${value.map(toJs).join(', ')}]`;
  if (value && typeof value === 'object') {
    return `{ ${Object.entries(value)
      .map(([key, child]) => `${key}: ${toJs(child)}`)
      .join(', ')} }`;
  }
  if (typeof value === 'string') return jsString(value);
  return String(value);
}

export function sidebarBlock(products, notes = []) {
  const items = [{ label: 'Overview', slug: 'software' }, ...products.map(sidebarItems)];
  if (notes.length) {
    items.push({
      label: 'Release Notes',
      collapsed: true,
      items: notes.map((note) => ({ label: note.label, slug: `changelog/${note.slug}` })),
    });
  }
  const software = { label: 'Software', collapsed: true, items };
  return `${toJs(software)},`;
}

/** The text between a BEGIN/END marker pair, and the text around it. */
function markerRegion(text, name) {
  const begin = text.indexOf(BEGIN(name));
  const end = text.indexOf(END(name));
  if (begin < 0 || end < 0 || end < begin) {
    throw new Error(
      `${CONFIG_FILE}: markers for "${name}" not found. Expected:\n  ${BEGIN(name)}\n  ${END(name)}`
    );
  }
  const afterBegin = text.indexOf('\n', begin) + 1;
  const endLine = text.lastIndexOf('\n', end) + 1;
  return { before: text.slice(0, afterBegin), after: text.slice(endLine) };
}

/** Keys of frSidebarLabels outside the generated block, so the block never repeats one. */
function existingFrKeys(text) {
  const start = text.indexOf('const frSidebarLabels');
  const close = text.indexOf('\n};', start);
  const region = text.slice(start, close);
  const generated = markerRegion(region + '\n', 'software-fr-labels');
  const outside = generated.before + generated.after;
  const keys = new Set();
  for (const match of outside.matchAll(
    /^\s+(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|([A-Za-z_$][\w$]*))\s*:/gm
  )) {
    keys.add((match[1] ?? match[2] ?? match[3]).replace(/\\(.)/g, '$1'));
  }
  return keys;
}

export function frLabelsBlock(configText, products = []) {
  const labels = { ...FR_LABELS };
  for (const product of products) {
    for (const guide of product.guides) {
      if (guide.french && !guide.isIndex) labels[guide.data.title] = guide.french.data.title;
    }
  }
  const taken = existingFrKeys(configText);
  return Object.entries(labels)
    .filter(([key]) => !taken.has(key))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${jsString(key)}: ${jsString(value)},`)
    .join('\n');
}

const BLOCKS = ['software-fr-labels', 'software-sidebar'];

/** The file with the inside of every generated block removed, marker lines kept. */
function outsideMarkers(text) {
  let out = text;
  for (const name of BLOCKS) {
    const { before, after } = markerRegion(out, name);
    out = before + after;
  }
  return out;
}

/** Replace both generated blocks, format, and prove nothing outside the markers changed. */
export async function spliceConfig(configText, products, format, notes = []) {
  const blocks = {
    'software-fr-labels': frLabelsBlock(configText, products),
    'software-sidebar': sidebarBlock(products, notes),
  };
  let text = configText;
  for (const name of BLOCKS) {
    const { before, after } = markerRegion(text, name);
    text = `${before}${blocks[name] ? `${blocks[name]}\n` : ''}${after}`;
  }
  const formatted = await format(text, CONFIG_FILE);
  if (outsideMarkers(formatted) !== outsideMarkers(configText)) {
    throw new Error(
      `${CONFIG_FILE}: the sync would change lines outside its markers. Run pnpm fmt, then sync again.`
    );
  }
  return formatted;
}

/**
 * Link resolver for one folder of a source repository. Keys are repository paths, so a guide can
 * link to another product's guide in the same repository.
 */
function resolverFor(source, baseDir, products) {
  const routes = new Map();
  const excluded = new Set();
  for (const product of products.filter((p) => p.source === source)) {
    for (const guide of product.guides) {
      routes.set(path.posix.join(product.dir, guide.rel), guide.route);
    }
    for (const rel of product.excluded ?? []) excluded.add(path.posix.join(product.dir, rel));
  }
  return (rel) => {
    const key = path.posix.normalize(path.posix.join(baseDir, rel));
    if (routes.has(key)) return routes.get(key);
    if (excluded.has(key) || isExcluded(key)) return null;
    return undefined;
  };
}

const semver = (version) => version.replace(/^v/, '').split('.').map(Number);
const compareVersions = (a, b) => {
  const [x, y] = [semver(a), semver(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

/**
 * Release notes in zs-crm docs/release-notes/vX.Y.Z.md. Each becomes a product-prefixed changelog
 * page, changelog/<product>-vX-Y-Z.md, titled "<Product> vX.Y.Z" (": <title>" when the note has
 * one). The product is Hub unless the note's frontmatter names another with `product:`.
 * Frontmatter is optional: title, product, date (YYYY-MM-DD) and summary are read when present.
 */
export async function collectReleaseNotes(sourceDirs, products = PRODUCTS) {
  const dir = path.join(sourceDirs.crm, RELEASE_NOTES_DIR);
  const files = (await walk(dir)).filter(
    (file) => /^v\d+\.\d+\.\d+\.md$/.test(file) && !isExcludedFile(file)
  );
  const notes = [];
  for (const file of files) {
    const where = `${SOURCES.crm.repo}:${RELEASE_NOTES_DIR}/${file}`;
    const raw = (await readFile(path.join(dir, file), 'utf8')).replace(/\r\n?/g, '\n');
    const { data, body } = raw.startsWith('---\n')
      ? parseFrontmatter(raw, where)
      : { data: {}, body: raw };
    const version = file.replace(/\.md$/, '');
    const wanted = data.product ?? 'hub';
    const product = products.find((p) => p.id === wanted || p.product === wanted);
    if (!product) throw new Error(`${where}: unknown product "${wanted}"`);
    const h1 = /^\s*#\s+(.+?)\s*$/m.exec(body.split('\n').find((line) => line.trim()) ?? '');
    const heading = h1 && !/^v?\d+\.\d+\.\d+$/.test(h1[1]) ? h1[1] : undefined;
    const subtitle = data.title ?? heading;
    const label = `${product.short} ${version}`;
    notes.push({
      file,
      version,
      product,
      label,
      title: subtitle ? `${label}: ${titleCase(subtitle)}` : label,
      summary: data.summary || `Release notes for ${product.name} ${version}.`,
      date: /^\d{4}-\d{2}-\d{2}$/.test(data.date ?? '') ? data.date : undefined,
      body,
      slug: `${product.id}-${version.replace(/\./g, '-')}`,
    });
  }
  return notes.sort(
    (a, b) => compareVersions(b.version, a.version) || a.product.id.localeCompare(b.product.id)
  );
}

/** Build every generated file in memory: Map of repo-relative path to string or Buffer. */
export async function build(
  products,
  { sourceDirs, icons = new Set(), format, warn = console.warn, notes = [] }
) {
  const files = new Map();
  const images = new Map();
  const add = (file, content) => {
    if (files.has(file)) throw new Error(`two outputs for ${file}`);
    files.set(file, content);
  };

  // docs: path relative to src/content/docs.
  const pages = [];
  pages.push({
    docs: 'software/index.md',
    text: softwareIndex(products, icons),
    title: 'Software',
  });

  for (const product of products) {
    pages.push({
      docs: `software/${product.id}/index.md`,
      text: productIndex(product),
      french:
        product.id === 'northstar'
          ? [
              frontmatter(OVERVIEW_HEADER, [['title', 'NorthStar']]),
              'Planifiez le travail de votre équipe et suivez les projets, les sprints et les versions.',
              '',
              '## Guides par public',
              '',
              ...bucketsOf(product).map(
                (bucket) =>
                  '- [' +
                  (bucket.id === 'users' ? 'Utilisateurs' : 'Administrateurs') +
                  '](/fr' +
                  entryRoute(product, bucket.id) +
                  ')'
              ),
            ].join('\n')
          : undefined,
      title: product.name,
      description: product.description,
    });
    const resolveLink = resolverFor(product.source, product.dir, products);
    for (const guide of product.guides) {
      const context = {
        from: guide.rel,
        warn,
        resolveLink,
        addImage: (rel) => {
          const source = path.join(sourceDirs[product.source], product.dir, rel);
          const target = `${IMAGE_DIR}/${product.id}/${rel}`;
          if (rel.startsWith('..'))
            throw new Error(`${guide.rel}: image outside the guides folder: ${rel}`);
          images.set(target, source);
          return `${IMAGE_ROUTE}/${product.id}/${rel}`;
        },
      };
      const updated = /^\d{4}-\d{2}-\d{2}$/.test(guide.data.updated ?? '')
        ? guide.data.updated
        : undefined;
      const renderGuide = ({ data, body }, french = false) => {
        const localized = french ? { ...product, dir: 'docs/fr-CA/guides' } : product;
        return (
          frontmatter(header(localized, guide.rel), [
            ['title', data.title],
            ['description', data.summary],
            ['sidebar', { order: guide.order }],
            ['lastUpdated', updated],
          ]) +
          transformBody(body, {
            ...context,
            french,
            resolveLink: (rel) => {
              const route = resolveLink(rel);
              return french && route?.startsWith('/software/northstar/') ? '/fr' + route : route;
            },
          })
        );
      };
      const text = renderGuide(guide);
      pages.push({
        docs: `software/${guide.file}`,
        french: guide.french && renderGuide(guide.french, true),
        text,
        title: guide.data.title,
        description: guide.data.summary,
        order: guide.order,
      });
    }
  }

  const noteResolver = resolverFor('crm', RELEASE_NOTES_DIR, products);
  for (const note of notes) {
    const body = transformBody(note.body.replace(/^\s*#\s+.*\n+/, ''), {
      from: note.file,
      warn,
      resolveLink: noteResolver,
      addImage: (rel) => {
        const source = path.join(sourceDirs.crm, RELEASE_NOTES_DIR, rel);
        const target = `${IMAGE_DIR}/release-notes/${rel}`;
        if (rel.startsWith('..')) throw new Error(`${note.file}: image outside the folder: ${rel}`);
        images.set(target, source);
        return `${IMAGE_ROUTE}/release-notes/${rel}`;
      },
    });
    const text =
      frontmatter(
        [
          `Generated by ${SCRIPT} from ${SOURCES.crm.repo} ${RELEASE_NOTES_DIR}/${note.file}.`,
          'Do not edit: change the release note and run the sync. See docs/software-guides.md.',
        ],
        [
          ['title', note.title],
          ['description', note.summary],
          ['lastUpdated', note.date],
        ]
      ) + body;
    pages.push({
      docs: `changelog/${note.slug}.md`,
      text,
      title: note.title,
      description: note.summary,
    });
  }

  for (const page of pages) {
    const en = await format(page.text, `src/content/docs/${page.docs}`);
    checkForbidden(en, page.docs);
    add(`src/content/docs/${page.docs}`, en);
    const marker = page.french ?? frMarker(page.docs, page.title, page.description, page.order);
    add(
      `src/content/docs/fr/${page.docs}`,
      await format(marker, `src/content/docs/fr/${page.docs}`)
    );
  }
  for (const [target, source] of [...images].sort(([a], [b]) => a.localeCompare(b))) {
    if (!(await exists(source))) throw new Error(`missing image ${source}`);
    add(target, await readFile(source));
  }
  return files;
}

export function makeFormatter(root = REPO_ROOT) {
  return async (text, rel) => {
    const filepath = path.join(root, rel);
    const options = (await prettier.resolveConfig(filepath)) ?? {};
    return prettier.format(text, { ...options, filepath });
  };
}

// ── Sources ───────────────────────────────────────────────────────────────

async function resolveSources(log) {
  const dirs = {};
  const temps = [];
  for (const [key, source] of Object.entries(SOURCES)) {
    const fromEnv = process.env[source.env];
    if (fromEnv) {
      dirs[key] = path.resolve(fromEnv);
      log(`[INFO] ${source.repo}: using ${source.env}`);
      continue;
    }
    const temp = await mkdtemp(path.join(os.tmpdir(), 'software-guides-'));
    temps.push(temp);
    log(`[INFO] ${source.repo}: ${source.env} not set, cloning ${source.branch} over SSH`);
    execFileSync(
      'git',
      [
        'clone',
        '--quiet',
        '--depth',
        '1',
        '--branch',
        source.branch,
        `git@github.com:${source.repo}.git`,
        temp,
      ],
      { stdio: ['ignore', 'ignore', 'inherit'] }
    );
    dirs[key] = temp;
  }
  return {
    dirs,
    cleanup: () => Promise.all(temps.map((t) => rm(t, { recursive: true, force: true }))),
  };
}

// ── Main ──────────────────────────────────────────────────────────────────

async function readIfExists(file) {
  try {
    return await readFile(file);
  } catch {
    return undefined;
  }
}

export async function run({ check = false, root = REPO_ROOT, sourceDirs, log = console.log } = {}) {
  const format = makeFormatter(root);
  const icons = new Set(await walk(path.join(root, ICON_DIR)));
  const products = await collect(sourceDirs, { log });
  const notes = await collectReleaseNotes(sourceDirs);
  const files = await build(products, {
    sourceDirs,
    icons,
    format,
    notes,
    warn: (m) => log(`[WARN] ${m}`),
  });

  const configPath = path.join(root, CONFIG_FILE);
  const configText = await readFile(configPath, 'utf8');
  const nextConfig = await spliceConfig(configText, products, format, notes);

  const existing = new Set();
  for (const dir of [EN_DIR, FR_DIR, IMAGE_DIR]) {
    for (const rel of await walk(path.join(root, dir))) existing.add(`${dir}/${rel}`);
  }
  // Release-note pages share changelog/ with hand-written pages: only <product>-vX-Y-Z.md is ours.
  const notePage = new RegExp(`^(?:${PRODUCTS.map((p) => p.id).join('|')})-v\\d+-\\d+-\\d+\\.md$`);
  for (const dir of [CHANGELOG_DIR, FR_CHANGELOG_DIR]) {
    for (const rel of await walk(path.join(root, dir))) {
      if (notePage.test(rel)) existing.add(`${dir}/${rel}`);
    }
  }

  const drift = [];
  for (const [file, content] of files) {
    const current = await readIfExists(path.join(root, file));
    if (!current) drift.push(`missing  ${file}`);
    else if (!Buffer.from(content).equals(current)) drift.push(`changed  ${file}`);
  }
  for (const file of [...existing].sort()) if (!files.has(file)) drift.push(`extra    ${file}`);
  if (nextConfig !== configText) drift.push(`changed  ${CONFIG_FILE} (generated blocks)`);

  const pages = [...files.keys()].filter((f) =>
    /^src\/content\/docs\/(?!fr\/).*\.md$/.test(f)
  ).length;
  if (check) {
    if (drift.length) {
      log(`[ERROR] ${drift.length} generated file(s) differ from the source guides:`);
      for (const line of drift) log(`  ${line}`);
      log(`[INFO] Run node ${SCRIPT} with the source checkouts and commit the result.`);
      return 1;
    }
    log(`[OK] ${pages} English pages and their French counterparts match the source guides`);
    return 0;
  }

  for (const file of [...existing].sort()) {
    if (!files.has(file)) await rm(path.join(root, file));
  }
  for (const [file, content] of files) {
    const full = path.join(root, file);
    const current = await readIfExists(full);
    if (current && Buffer.from(content).equals(current)) continue;
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, content);
  }
  if (nextConfig !== configText) await writeFile(configPath, nextConfig);
  log(`[OK] ${pages} English pages, ${files.size - pages} other files, ${drift.length} change(s)`);
  for (const product of products) log(`[INFO] ${product.name}: ${product.guides.length} guides`);
  log(`[INFO] Release notes: ${notes.length}`);
  return 0;
}

async function main() {
  const args = process.argv.slice(2);
  const unknown = args.filter((arg) => arg !== '--check');
  if (unknown.length) {
    console.error(
      `[ERROR] Unknown argument(s): ${unknown.join(' ')}. Usage: node ${SCRIPT} [--check]`
    );
    return 2;
  }
  const { dirs, cleanup } = await resolveSources(console.log);
  try {
    return await run({ check: args.includes('--check'), sourceDirs: dirs });
  } finally {
    await cleanup();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then(
    (code) => process.exit(code),
    (error) => {
      console.error(`[ERROR] ${error.message}`);
      process.exit(1);
    }
  );
}
