#!/usr/bin/env node
/**
 * Verifies every redirect declared in `astro.config.mjs`:
 * 1. Every internal redirect target has a trailing slash (`/` or `/path/`).
 * 2. Every internal redirect target resolves to a real doc page under `src/content/docs/`
 *    (or a static Astro page under `src/pages/`).
 * 3. No redirect source collides with an existing doc page.
 * 4. No redirect chain exists (a target must not itself be another redirect source).
 * 5. No historical `/docs/<cat>/<page>` or service redirect falls back to `/` or `/fr/`
 *    (only the `/docs`, `/docs/en`, and `/docs/fr` roots may target `/` or `/fr/`).
 * 6. French redirects (`/fr/...`, `/docs/fr/...`) target `/fr/...` and English redirects stay in English.
 *
 * Usage:
 *   node scripts/check-redirects.mjs
 */

import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const configPath = path.join(repoRoot, 'astro.config.mjs');
const docsRoot = path.join(repoRoot, 'src/content/docs');
const pagesRoot = path.join(repoRoot, 'src/pages');

const ALLOWED_HOME_REDIRECT_SOURCES = new Set(['/docs', '/docs/en', '/docs/fr']);

/**
 * Extracts the top-level `redirects: { ... }` object literal from `astro.config.mjs`
 * without requiring Astro or node_modules to be loaded.
 *
 * @param {string} source
 * @returns {Record<string, string>}
 */
export function extractRedirectsFromAstroConfig(source) {
  const match = /\bredirects\s*:\s*\{/.exec(source);
  if (!match) {
    throw new Error('Could not find `redirects: { ... }` block in astro.config.mjs.');
  }
  const openBraceIndex = match.index + match[0].length - 1;
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let inLineComment = false;
  let inBlockComment = false;
  let endIndex = -1;

  for (let i = openBraceIndex; i < source.length; i += 1) {
    const ch = source[i];
    const next = source[i + 1];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i += 1;
      }
      continue;
    }
    if (inSingle) {
      if (ch === '\\') {
        i += 1;
      } else if (ch === "'") {
        inSingle = false;
      }
      continue;
    }
    if (inDouble) {
      if (ch === '\\') {
        i += 1;
      } else if (ch === '"') {
        inDouble = false;
      }
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i += 1;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i += 1;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        endIndex = i;
        break;
      }
    }
  }

  if (endIndex === -1) {
    throw new Error('Unterminated `redirects` object in astro.config.mjs.');
  }

  const block = source.slice(openBraceIndex + 1, endIndex);
  const withoutComments = block.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

  /** @type {Record<string, string>} */
  const redirects = {};
  const pairRegex =
    /(?:'([^']+)'|"([^"]+)")\s*:\s*(?:'([^']+)'|"([^"]+)"|\{\s*status\s*:\s*\d+\s*,\s*destination\s*:\s*(?:'([^']+)'|"([^"]+)")\s*,?\s*\})/g;

  let pair;
  while ((pair = pairRegex.exec(withoutComments)) !== null) {
    const key = pair[1] ?? pair[2];
    const dest = pair[3] ?? pair[4] ?? pair[5] ?? pair[6];
    if (key && dest) {
      if (Object.prototype.hasOwnProperty.call(redirects, key)) {
        throw new Error(`Duplicate redirect source in astro.config.mjs: ${key}`);
      }
      redirects[key] = dest;
    }
  }

  return redirects;
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function routeResolvesToRealPage(route) {
  const clean = route.replace(/^\/+|\/+$/g, '');
  if (!clean) {
    return (
      (await fileExists(path.join(docsRoot, 'index.mdx'))) ||
      (await fileExists(path.join(docsRoot, 'index.md')))
    );
  }
  const candidates = [
    path.join(docsRoot, `${clean}.md`),
    path.join(docsRoot, `${clean}.mdx`),
    path.join(docsRoot, clean, 'index.md'),
    path.join(docsRoot, clean, 'index.mdx'),
    path.join(pagesRoot, `${clean}.astro`),
    path.join(pagesRoot, clean, 'index.astro'),
  ];
  for (const candidate of candidates) {
    if (await fileExists(candidate)) return true;
  }
  return false;
}

async function main() {
  const source = await readFile(configPath, 'utf8');
  const redirects = extractRedirectsFromAstroConfig(source);
  const entries = Object.entries(redirects);

  if (entries.length === 0) {
    console.error('[ERROR] No redirects found in astro.config.mjs.');
    process.exit(1);
  }

  const normalizedSources = new Set(entries.map(([src]) => src.replace(/\/+$/, '') || '/'));
  const errors = [];

  for (const [from, to] of entries) {
    if (!from.startsWith('/')) {
      errors.push(`Redirect source must start with "/": ${from}`);
    }

    if (/^https?:\/\//i.test(to)) {
      continue;
    }

    if (!to.startsWith('/')) {
      errors.push(`Redirect target must start with "/" or https://: ${from} -> ${to}`);
      continue;
    }

    // Internal targets must end with a trailing slash (canonical Starlight URL form)
    const targetPath = to.split(/[?#]/, 1)[0];
    if (targetPath !== '/' && !targetPath.endsWith('/')) {
      errors.push(`Redirect target is missing a trailing slash: ${from} -> ${to}`);
    }

    // Reject falling back to homepage `/` or `/fr/` except for `/docs`, `/docs/en`, `/docs/fr` roots
    if ((targetPath === '/' || targetPath === '/fr/') && !ALLOWED_HOME_REDIRECT_SOURCES.has(from)) {
      errors.push(
        `Historical/service redirect must target its specific page, not homepage: ${from} -> ${to}`
      );
    }

    // Locale consistency
    const isFrSource =
      from === '/docs/fr' || from.startsWith('/docs/fr/') || from.startsWith('/fr/');
    const isFrTarget = targetPath === '/fr/' || targetPath.startsWith('/fr/');
    if (isFrSource && !isFrTarget) {
      errors.push(`French redirect points to an English target: ${from} -> ${to}`);
    }
    if (!isFrSource && isFrTarget) {
      errors.push(`English redirect points to a French target: ${from} -> ${to}`);
    }

    // No redirect chains
    const normalizedTarget = targetPath.replace(/\/+$/, '') || '/';
    if (normalizedSources.has(normalizedTarget)) {
      errors.push(`Redirect chain detected (${from} -> ${to} -> ${redirects[normalizedTarget]})`);
    }

    // Source must not collide with a real doc page
    if (await routeResolvesToRealPage(from)) {
      errors.push(`Redirect source collides with an existing page: ${from}`);
    }

    // Target must exist
    if (!(await routeResolvesToRealPage(targetPath))) {
      errors.push(`Redirect target does not resolve to an existing page: ${from} -> ${to}`);
    }
  }

  if (errors.length > 0) {
    console.error(`[FAIL] Redirect validation found ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[OK] Verified ${entries.length} redirects in astro.config.mjs: all targets exist, trailing slashes enforced, zero chains, zero homepage fallbacks.`
  );
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isDirectRun) {
  main().catch((error) => {
    console.error(`[ERROR] ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}
