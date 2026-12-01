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
 *   src/content/docs/fr/software/**  one English-only marker page per English page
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
    source: 'northstar',
    dir: 'docs/guides',
    product: 'northstar',
    description:
      'Plan and track team work: boards, issues, sprints, releases, roadmaps and reports.',
  },
  {
    id: 'northstar-itsm',
    name: 'NorthStar ITSM',
    source: 'northstar',
    dir: 'itsm/docs/guides',
    product: 'itsm',
    description:
      'Run a service desk: requests, incidents, problems, changes, on-call and a knowledge base.',
  },
  {
    id: 'chat',
    name: 'ZSoftly Chat',
    source: 'crm',
    dir: 'docs/guides/chat',
    product: 'chat',
    description: 'Talk with your team in channels, direct messages, huddles and meetings.',
  },
  {
    id: 'workspace',
    name: 'ZSoftly Workspace',
    source: 'crm',
    dir: 'workspace/docs/guides',
    product: 'workspace',
    description:
      'Drive, Docs, Mail, Calendar and Meet, with one inbox and one search across your apps.',
  },
  {
    id: 'crm',
    name: 'ZSoftly CRM',
    source: 'crm',
    dir: 'docs/guides/crm',
    product: 'crm',
    description: 'Track leads and deals through to a win.',
  },
  {
    id: 'hub',
    name: 'ZSoftly Hub',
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
  operators: 'admins',
};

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
};

/** Never published. */
export function isInternal(relPath, audience) {
  return (
    relPath.split('/').includes('internal') ||
    audience === 'admin-internal' ||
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
  for (const line of match[1].split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const kv = /^([A-Za-z_][\w-]*):(?:\s+(.*))?$/.exec(line);
    if (!kv) throw new Error(`${file}: unsupported frontmatter line: ${line}`);
    const raw = (kv[2] ?? '').trim();
    let value = raw;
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
        : rewriteLinks(convertAsides(part.text), context).replace(/^# .*\n+/, '')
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
    const files = (await walk(root)).filter((file) => file.endsWith('.md'));
    const guides = [];
    for (const rel of files) {
      const text = await readFile(path.join(root, rel), 'utf8');
      const where = `${SOURCES[product.source].repo}:${product.dir}/${rel}`;
      const { data, body } = parseFrontmatter(text, where);
      if (isInternal(rel, data.audience)) continue;
      if (!data.title) throw new Error(`${where}: no title`);
      if (data.product && data.product !== product.product) {
        throw new Error(`${where}: product is "${data.product}", expected "${product.product}"`);
      }
      const bucket = AUDIENCE_BUCKETS[data.audience];
      if (!bucket) throw new Error(`${where}: unknown audience "${data.audience}"`);
      guides.push({ rel, data, body, bucket, folder: path.posix.dirname(rel) });
    }
    if (!guides.length) {
      log(
        `[INFO] ${product.name}: no published guides in ${SOURCES[product.source].repo}:${product.dir}, skipped`
      );
      continue;
    }
    result.push({ ...product, guides: place(product, guides) });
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

function frMarker(enFile, title, description, order) {
  const route = `${ROUTE_ROOT}/${enFile.replace(/(?:^|\/)index\.md$/, '').replace(/\.md$/, '')}`;
  const href = `${route.replace(/\/$/, '')}/`;
  return [
    frontmatter(
      [
        `Generated by ${SCRIPT}: English-only marker for ${EN_DIR}/${enFile}.`,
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
    `[Lire ce guide en anglais](${href})`,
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

export function sidebarBlock(products) {
  const software = {
    label: 'Software',
    collapsed: true,
    items: [{ label: 'Overview', slug: 'software' }, ...products.map(sidebarItems)],
  };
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

export function frLabelsBlock(configText) {
  const taken = existingFrKeys(configText);
  return Object.entries(FR_LABELS)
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
export async function spliceConfig(configText, products, format) {
  const blocks = {
    'software-fr-labels': frLabelsBlock(configText),
    'software-sidebar': sidebarBlock(products),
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

/** Build every generated file in memory: Map of repo-relative path to string or Buffer. */
export async function build(
  products,
  { sourceDirs, icons = new Set(), format, warn = console.warn }
) {
  const files = new Map();
  const images = new Map();
  const add = (file, content) => {
    if (files.has(file)) throw new Error(`two outputs for ${file}`);
    files.set(file, content);
  };

  const enPages = [];
  enPages.push({ file: 'index.md', text: softwareIndex(products, icons), title: 'Software' });

  for (const product of products) {
    const bySource = new Map(product.guides.map((g) => [g.rel, g.route]));
    enPages.push({
      file: `${product.id}/index.md`,
      text: productIndex(product),
      title: product.name,
      description: product.description,
    });
    for (const guide of product.guides) {
      const body = transformBody(guide.body, {
        from: guide.rel,
        warn,
        resolveLink: (rel) => {
          if (bySource.has(rel)) return bySource.get(rel);
          if (isInternal(rel)) return null;
          return undefined;
        },
        addImage: (rel) => {
          const source = path.join(sourceDirs[product.source], product.dir, rel);
          const target = `${IMAGE_DIR}/${product.id}/${rel}`;
          if (rel.startsWith('..'))
            throw new Error(`${guide.rel}: image outside the guides folder: ${rel}`);
          images.set(target, source);
          return `${IMAGE_ROUTE}/${product.id}/${rel}`;
        },
      });
      const updated = /^\d{4}-\d{2}-\d{2}$/.test(guide.data.updated ?? '')
        ? guide.data.updated
        : undefined;
      const text =
        frontmatter(header(product, guide.rel), [
          ['title', guide.data.title],
          ['description', guide.data.summary],
          ['sidebar', { order: guide.order }],
          ['lastUpdated', updated],
        ]) + body;
      enPages.push({
        file: guide.file,
        text,
        title: guide.data.title,
        description: guide.data.summary,
        order: guide.order,
      });
    }
  }

  for (const page of enPages) {
    add(`${EN_DIR}/${page.file}`, await format(page.text, `${EN_DIR}/${page.file}`));
    const marker = frMarker(page.file, page.title, page.description, page.order);
    add(`${FR_DIR}/${page.file}`, await format(marker, `${FR_DIR}/${page.file}`));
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

/** Release notes are not synced yet. Fail loudly once they appear, instead of skipping them. */
async function checkReleaseNotes(sourceDirs) {
  const dir = path.join(sourceDirs.crm, 'docs/release-notes');
  const notes = (await walk(dir)).filter((file) =>
    /^v\d+\.\d+\.\d+\.md$/.test(path.posix.basename(file))
  );
  if (notes.length) {
    throw new Error(
      `${SOURCES.crm.repo} has ${notes.length} release note(s) in docs/release-notes. Add product-prefixed changelog entries to this script before syncing.`
    );
  }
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
  await checkReleaseNotes(sourceDirs);
  const files = await build(products, {
    sourceDirs,
    icons,
    format,
    warn: (m) => log(`[WARN] ${m}`),
  });

  const configPath = path.join(root, CONFIG_FILE);
  const configText = await readFile(configPath, 'utf8');
  const nextConfig = await spliceConfig(configText, products, format);

  const existing = new Set();
  for (const dir of [EN_DIR, FR_DIR, IMAGE_DIR]) {
    for (const rel of await walk(path.join(root, dir))) existing.add(`${dir}/${rel}`);
  }

  const drift = [];
  for (const [file, content] of files) {
    const current = await readIfExists(path.join(root, file));
    if (!current) drift.push(`missing  ${file}`);
    else if (!Buffer.from(content).equals(current)) drift.push(`changed  ${file}`);
  }
  for (const file of [...existing].sort()) if (!files.has(file)) drift.push(`extra    ${file}`);
  if (nextConfig !== configText) drift.push(`changed  ${CONFIG_FILE} (generated blocks)`);

  const pages = [...files.keys()].filter((f) => f.startsWith(`${EN_DIR}/`)).length;
  if (check) {
    if (drift.length) {
      log(`[ERROR] ${drift.length} generated file(s) differ from the source guides:`);
      for (const line of drift) log(`  ${line}`);
      log(`[INFO] Run node ${SCRIPT} with the source checkouts and commit the result.`);
      return 1;
    }
    log(`[OK] ${pages} English pages and their French markers match the source guides`);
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
