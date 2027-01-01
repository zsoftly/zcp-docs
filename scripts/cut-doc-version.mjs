#!/usr/bin/env node
/**
 * Captures an immutable bilingual release snapshot for ZSoftly Cloud Platform documentation
 * (e.g., freezing V2 before advancing the unversioned default to V3).
 *
 * Enforces ZSoftly's Product Documentation Versioning standard:
 * - Captures release ID, Git source revision, bilingual EN+FR pages, and metadata together.
 * - Never overwrites or replaces an existing historical snapshot.
 * - Keeps shared unversioned sections (`architecture`, `changelog`, `community`, `private-cloud`,
 *   `cloud-storage`, `software`) unversioned.
 *
 * Usage:
 *   node scripts/cut-doc-version.mjs --release v2 --status Supported [--label-en "V2"] [--label-fr "V2"] [--dry-run]
 */

import { execFileSync } from 'node:child_process';
import { access, cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const docsRoot = path.join(repoRoot, 'src/content/docs');
const versionsDir = path.join(repoRoot, 'src/content/versions');
const metadataPath = path.join(repoRoot, 'src/data/doc-versions.json');

const ALLOWED_SNAPSHOT_STATUSES = new Set(['Supported', 'Deprecated', 'Unsupported', 'Preview']);

function parseArgs(argv) {
  const opts = {
    release: '',
    status: 'Supported',
    labelEn: '',
    labelFr: '',
    sourceSha: '',
    dryRun: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--release') {
      opts.release = argv[++i] ?? '';
    } else if (arg.startsWith('--release=')) {
      opts.release = arg.slice('--release='.length);
    } else if (arg === '--status') {
      opts.status = argv[++i] ?? '';
    } else if (arg.startsWith('--status=')) {
      opts.status = arg.slice('--status='.length);
    } else if (arg === '--label-en') {
      opts.labelEn = argv[++i] ?? '';
    } else if (arg === '--label-fr') {
      opts.labelFr = argv[++i] ?? '';
    } else if (arg === '--source-sha') {
      opts.sourceSha = argv[++i] ?? '';
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node scripts/cut-doc-version.mjs --release <slug> [--status Supported|Deprecated|Unsupported|Preview] [--label-en <text>] [--label-fr <text>] [--source-sha <sha>] [--dry-run]'
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return opts;
}

async function exists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function collectFiles(dir, baseDir, acc = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return acc;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectFiles(full, baseDir, acc);
    } else if (/\.(md|mdx)$/i.test(entry.name)) {
      acc.push(path.relative(baseDir, full).replaceAll(path.sep, '/'));
    }
  }
  return acc;
}

function resolveGitSha(provided) {
  if (provided) return provided.trim();
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const slug = opts.release.trim().toLowerCase();

  if (!/^v\d+(?:\.\d+)*$/.test(slug)) {
    throw new Error(
      `Invalid --release slug "${opts.release}". Expected format like "v2" or "v2.1".`
    );
  }
  if (!ALLOWED_SNAPSHOT_STATUSES.has(opts.status)) {
    throw new Error(
      `Invalid --status "${opts.status}". Allowed for archived snapshots: ${Array.from(ALLOWED_SNAPSHOT_STATUSES).join(', ')}.`
    );
  }

  const meta = JSON.parse(await readFile(metadataPath, 'utf8'));
  const existing = (meta.versions ?? []).find((v) => v.slug === slug);
  if (existing && !existing.isDefault) {
    throw new Error(
      `Historical snapshot "${slug}" already exists in src/data/doc-versions.json. Historical snapshots are immutable and must never be overwritten.`
    );
  }

  const enDest = path.join(docsRoot, slug);
  const frDest = path.join(docsRoot, 'fr', slug);
  const snapConfigPath = path.join(versionsDir, `${slug}.json`);

  for (const immutableTarget of [enDest, frDest, snapConfigPath]) {
    if (await exists(immutableTarget)) {
      throw new Error(
        `Refusing to overwrite existing snapshot artifact: ${path.relative(repoRoot, immutableTarget)}`
      );
    }
  }

  const excludedRoots = new Set([
    ...(Array.isArray(meta.sharedUnversionedSections) ? meta.sharedUnversionedSections : []),
    'fr',
    slug,
    ...(meta.versions ?? []).map((v) => v.slug).filter((s) => s && s !== 'current'),
  ]);

  const filterVersionedEntries = (relFile) => {
    const first = relFile.split('/')[0].replace(/\.(md|mdx)$/i, '');
    if (excludedRoots.has(first)) return false;
    if (/^v\d+(?:\.\d+)*$/.test(first)) return false;
    return true;
  };

  const enAll = await collectFiles(docsRoot, docsRoot);
  const frRoot = path.join(docsRoot, 'fr');
  const frAll = await collectFiles(frRoot, frRoot);

  const enSnapshotFiles = enAll.filter(filterVersionedEntries).sort();
  const frSnapshotFiles = frAll.filter(filterVersionedEntries).sort();

  const sourceRevision = resolveGitSha(opts.sourceSha);
  const labelEn = opts.labelEn || slug.toUpperCase();
  const labelFr = opts.labelFr || slug.toUpperCase();

  if (opts.dryRun) {
    console.log(`[DRY-RUN] Would capture snapshot "${slug}" (${opts.status})`);
    console.log(`  sourceRevision: ${sourceRevision}`);
    console.log(`  EN pages: ${enSnapshotFiles.length} -> src/content/docs/${slug}/`);
    console.log(`  FR pages: ${frSnapshotFiles.length} -> src/content/docs/fr/${slug}/`);
    console.log(`  Snapshot manifest: src/content/versions/${slug}.json`);
    return;
  }

  for (const rel of enSnapshotFiles) {
    const dest = path.join(enDest, rel);
    await mkdir(path.dirname(dest), { recursive: true });
    await cp(path.join(docsRoot, rel), dest);
  }
  for (const rel of frSnapshotFiles) {
    const dest = path.join(frDest, rel);
    await mkdir(path.dirname(dest), { recursive: true });
    await cp(path.join(frRoot, rel), dest);
  }

  await mkdir(versionsDir, { recursive: true });
  await writeFile(
    snapConfigPath,
    `${JSON.stringify(
      {
        release: slug,
        status: opts.status,
        sourceRevision,
        capturedAt: new Date().toISOString(),
        enPageCount: enSnapshotFiles.length,
        frPageCount: frSnapshotFiles.length,
      },
      null,
      2
    )}\n`,
    'utf8'
  );

  // Record archived version entry in doc-versions.json without replacing existing history
  meta.versions.push({
    id: `${slug}-archive`,
    slug,
    label: { en: labelEn, fr: labelFr },
    status: opts.status,
    isDefault: false,
    urlPrefix: `/${slug}`,
    homePath: `/${slug}/public-cloud/getting-started/introduction/`,
    snapshotConfig: `src/content/versions/${slug}.json`,
    sourceRevision,
  });
  await writeFile(metadataPath, `${JSON.stringify(meta, null, 2)}\n`, 'utf8');

  console.log(
    `[OK] Captured snapshot "${slug}" (${opts.status}) at ${sourceRevision}: ${enSnapshotFiles.length} EN pages, ${frSnapshotFiles.length} FR pages.`
  );
  console.log(
    `Next step: register \`{ slug: '${slug}', label: '${labelEn}' }\` in astro.config.mjs starlightVersions and run \`node scripts/check-doc-versions.mjs\`.`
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
