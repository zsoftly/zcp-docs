#!/usr/bin/env node
/**
 * Validates ZSoftly Product Documentation Versioning integrity:
 * 1. Validates `src/data/doc-versions.json` metadata and allowed support statuses
 *    (`Latest stable`, `Supported`, `Deprecated`, `Unsupported`, `Preview`), with exactly
 *    one `Latest stable` default release.
 * 2. Detects duplicate doc route IDs (e.g. `foo.md` + `foo/index.md`, or `foo.md` + `foo.mdx`).
 * 3. Verifies EN/FR translation parity across core ZCP docs (`public-cloud`, `private-cloud`,
 *    `cloud-storage`, `architecture`, `troubleshooting`, `community`), allowing only explicitly
 *    tracked legacy gaps in `doc-versions.json`.
 * 4. Verifies historical V1 snapshot integrity (`src/content/versions/v1.json`, `/v1/`, `/fr/v1/`)
 *    and confirms every archived version in `doc-versions.json` is wired into `astro.config.mjs`.
 *
 * Usage:
 *   node scripts/check-doc-versions.mjs
 */

import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const docsRoot = path.join(repoRoot, 'src/content/docs');
const metadataPath = path.join(repoRoot, 'src/data/doc-versions.json');
const astroConfigPath = path.join(repoRoot, 'astro.config.mjs');

const ALLOWED_STATUSES = new Set([
  'Latest stable',
  'Supported',
  'Deprecated',
  'Unsupported',
  'Preview',
]);

const CORE_TRANSLATED_PREFIXES = [
  'public-cloud/',
  'private-cloud/',
  'cloud-storage/',
  'architecture/',
  'troubleshooting/',
  'community',
];

async function walkDocs(dir, acc = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return acc;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walkDocs(full, acc);
    } else if (/\.(md|mdx)$/i.test(entry.name)) {
      acc.push(path.relative(docsRoot, full).replaceAll(path.sep, '/'));
    }
  }
  return acc;
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function toCanonicalRouteId(relFile) {
  const withoutExt = relFile.replace(/\.(md|mdx)$/i, '');
  const normalized = withoutExt.replace(/(?:^|\/)index$/, '');
  return normalized || 'index';
}

function isCoreTranslatedDoc(relFile) {
  if (relFile.startsWith('fr/') || relFile.startsWith('v1/')) return false;
  return CORE_TRANSLATED_PREFIXES.some(
    (prefix) =>
      relFile === `${prefix}.md` ||
      relFile === `${prefix}.mdx` ||
      relFile === `${prefix}/index.md` ||
      relFile === `${prefix}/index.mdx` ||
      relFile.startsWith(prefix)
  );
}

async function main() {
  const errors = [];
  const warnings = [];

  // 1. Validate doc-versions.json metadata
  const rawMeta = await readFile(metadataPath, 'utf8');
  const meta = JSON.parse(rawMeta);
  const versions = Array.isArray(meta.versions) ? meta.versions : [];

  if (versions.length === 0) {
    errors.push('src/data/doc-versions.json defines no versions.');
  }

  const seenIds = new Set();
  const seenPrefixes = new Set();
  let defaultCount = 0;
  let latestStableCount = 0;

  for (const version of versions) {
    if (!version || typeof version !== 'object') {
      errors.push('Invalid entry in doc-versions.json versions array.');
      continue;
    }
    if (!version.id || seenIds.has(version.id)) {
      errors.push(`Missing or duplicate version id in doc-versions.json: ${String(version.id)}`);
    }
    seenIds.add(version.id);

    if (!ALLOWED_STATUSES.has(version.status)) {
      errors.push(
        `Version "${version.id}" has invalid support status "${String(version.status)}". Allowed: ${Array.from(ALLOWED_STATUSES).join(', ')}.`
      );
    }

    if (!version.label?.en || !version.label?.fr) {
      errors.push(`Version "${version.id}" must define both EN and FR labels.`);
    }

    const prefix = String(version.urlPrefix ?? '');
    if (seenPrefixes.has(prefix)) {
      errors.push(`Duplicate urlPrefix "${prefix}" in doc-versions.json.`);
    }
    seenPrefixes.add(prefix);

    if (version.isDefault) {
      defaultCount += 1;
      if (prefix !== '') {
        errors.push(`Default version "${version.id}" must keep unversioned urlPrefix "".`);
      }
    }
    if (version.status === 'Latest stable') {
      latestStableCount += 1;
    }
  }

  if (defaultCount !== 1) {
    errors.push(`Expected exactly 1 default version in doc-versions.json, found ${defaultCount}.`);
  }
  if (latestStableCount > 1) {
    errors.push(`Expected at most 1 "Latest stable" version, found ${latestStableCount}.`);
  }

  // 2. Scan all docs for duplicate route IDs
  const allDocFiles = await walkDocs(docsRoot);
  /** @type {Map<string, string[]>} */
  const routeToFiles = new Map();

  for (const relFile of allDocFiles) {
    const routeId = toCanonicalRouteId(relFile);
    const list = routeToFiles.get(routeId) ?? [];
    list.push(relFile);
    routeToFiles.set(routeId, list);
  }

  for (const [routeId, files] of routeToFiles.entries()) {
    if (files.length > 1) {
      errors.push(`Duplicate documentation route ID "${routeId}": ${files.join(', ')}`);
    }
  }

  // 3. Check EN/FR parity for core ZCP docs
  const knownGaps = new Set(
    Array.isArray(meta.knownFrTranslationGaps) ? meta.knownFrTranslationGaps : []
  );
  const frRouteIds = new Set();
  for (const relFile of allDocFiles) {
    if (relFile.startsWith('fr/') && !relFile.startsWith('fr/v1/')) {
      frRouteIds.add(toCanonicalRouteId(relFile.slice(3)));
    }
  }

  let coreEnCount = 0;
  for (const relFile of allDocFiles) {
    if (!isCoreTranslatedDoc(relFile)) continue;
    coreEnCount += 1;
    const stemWithoutExt = relFile.replace(/\.(md|mdx)$/i, '');
    const routeId = toCanonicalRouteId(relFile);
    if (!frRouteIds.has(routeId)) {
      if (knownGaps.has(stemWithoutExt) || knownGaps.has(routeId)) {
        continue;
      }
      errors.push(
        `Missing Canadian French translation for core ZCP doc: ${relFile} -> fr/${relFile}`
      );
    } else if (knownGaps.has(stemWithoutExt) || knownGaps.has(routeId)) {
      warnings.push(
        `Known FR gap "${stemWithoutExt}" now has a French translation; remove it from knownFrTranslationGaps.`
      );
    }
  }

  // 4. Verify historical archived snapshots and astro.config.mjs alignment
  const astroConfig = await readFile(astroConfigPath, 'utf8');
  for (const version of versions) {
    if (version.isDefault) continue;

    const slug = version.slug;
    if (!astroConfig.includes(`slug: '${slug}'`) && !astroConfig.includes(`slug: "${slug}"`)) {
      errors.push(
        `Archived version "${slug}" from doc-versions.json is not registered in astro.config.mjs starlightVersions.`
      );
    }

    if (version.snapshotConfig) {
      const snapConfigPath = path.join(repoRoot, version.snapshotConfig);
      if (!(await fileExists(snapConfigPath))) {
        errors.push(`Missing version snapshot config: ${version.snapshotConfig}`);
      } else {
        try {
          const parsed = JSON.parse(await readFile(snapConfigPath, 'utf8'));
          if (!parsed || typeof parsed !== 'object') {
            errors.push(`Invalid JSON in version snapshot config: ${version.snapshotConfig}`);
          }
        } catch (err) {
          errors.push(
            `Failed to parse ${version.snapshotConfig}: ${err instanceof Error ? err.message : String(err)}`
          );
        }
      }
    }

    const enArchiveFiles = allDocFiles.filter((f) => f.startsWith(`${slug}/`));
    const frArchiveFiles = allDocFiles.filter((f) => f.startsWith(`fr/${slug}/`));
    if (enArchiveFiles.length === 0) {
      errors.push(
        `Archived version "${slug}" has no English snapshot pages under src/content/docs/${slug}/.`
      );
    }
    if (frArchiveFiles.length === 0) {
      errors.push(
        `Archived version "${slug}" has no French snapshot pages under src/content/docs/fr/${slug}/.`
      );
    }
  }

  for (const warning of warnings) {
    console.warn(`[WARN] ${warning}`);
  }

  if (errors.length > 0) {
    console.error(`[FAIL] Documentation versioning validation found ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[OK] Verified ${versions.length} doc versions, ${allDocFiles.length} total files (0 duplicate IDs), ${coreEnCount} core EN/FR ZCP guides, and archived snapshot integrity.`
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
