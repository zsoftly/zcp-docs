#!/usr/bin/env node
/* global URL, fetch */
/**
 * Synchronize and validate the ZCP Core customer OpenAPI 3.1 contract stored at
 * `public/openapi/customer.openapi.json`.
 *
 * Usage:
 *   node scripts/sync-openapi.mjs --source <path-or-url> [--strict-tags]
 *   node scripts/sync-openapi.mjs --check [--source <path-or-url>] [--strict-tags]
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const HTTP_METHODS = new Set(['get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'trace']);
const PRIMARY_SERVER_URL = 'https://api.zcp.zsoftly.ca';
const FORBIDDEN_PATH_PATTERNS = [
  /^\/v1\/staff(?:\/|$)/i,
  /^\/v1\/internal(?:\/|$)/i,
  /\/webhooks?(?:\/|$)/i,
];
const FORBIDDEN_TAG_PATTERNS = [/\bstaff\b/i, /\binternal\b/i, /\bwebhooks?\b/i];

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const targetPath = path.join(repoRoot, 'public/openapi/customer.openapi.json');

function parseArgs(argv) {
  let source = null;
  let check = false;
  let strictTags = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') {
      check = true;
    } else if (arg === '--strict-tags') {
      strictTags = true;
    } else if (arg === '--source') {
      source = argv[i + 1] ?? null;
      i += 1;
    } else if (arg.startsWith('--source=')) {
      source = arg.slice('--source='.length);
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node scripts/sync-openapi.mjs [--source <path-or-url>] [--check] [--strict-tags]'
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return { source, check, strictTags };
}

async function loadSpec(source) {
  if (/^https?:\/\//i.test(source)) {
    const url = new URL(source);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${source}: HTTP ${response.status}`);
    }
    return JSON.parse(await response.text());
  }
  const resolved = path.resolve(process.cwd(), source);
  const raw = await readFile(resolved, 'utf8');
  return JSON.parse(raw);
}

export function validateCustomerOpenApi(spec, { strictTags = false } = {}) {
  const errors = [];
  const warnings = [];

  if (!spec || typeof spec !== 'object') {
    return {
      errors: ['OpenAPI document must be a JSON object.'],
      warnings,
      stats: null,
    };
  }

  if (typeof spec.openapi !== 'string' || !/^3\.1\.\d+/.test(spec.openapi)) {
    errors.push(`Expected OpenAPI 3.1.x, received: ${String(spec.openapi)}`);
  }

  const servers = Array.isArray(spec.servers) ? spec.servers : [];
  if (servers.length === 0 || servers[0]?.url !== PRIMARY_SERVER_URL) {
    errors.push(
      `Primary server (servers[0].url) must be ${PRIMARY_SERVER_URL}, received: ${String(servers[0]?.url)}`
    );
  }

  const paths = spec.paths && typeof spec.paths === 'object' ? spec.paths : null;
  if (!paths || Object.keys(paths).length === 0) {
    errors.push('OpenAPI document contains no paths.');
    return { errors, warnings, stats: null };
  }

  let operationCount = 0;
  const tagSet = new Set();
  const untaggedOperations = [];
  const leakedPaths = [];
  const leakedTagOperations = [];
  const nonV1Paths = [];

  for (const [routePath, pathItem] of Object.entries(paths)) {
    if (!routePath.startsWith('/v1/') && routePath !== '/v1') {
      nonV1Paths.push(routePath);
    }

    if (FORBIDDEN_PATH_PATTERNS.some((pattern) => pattern.test(routePath))) {
      leakedPaths.push(routePath);
    }

    if (!pathItem || typeof pathItem !== 'object') continue;

    for (const [method, operation] of Object.entries(pathItem)) {
      if (!HTTP_METHODS.has(method.toLowerCase())) continue;
      if (!operation || typeof operation !== 'object') continue;

      operationCount += 1;
      const opTags = Array.isArray(operation.tags)
        ? operation.tags.filter((tag) => typeof tag === 'string' && tag.trim().length > 0)
        : [];

      if (opTags.length === 0 || opTags.some((tag) => tag.toLowerCase() === 'default')) {
        untaggedOperations.push(`${method.toUpperCase()} ${routePath}`);
      }

      for (const tag of opTags) {
        tagSet.add(tag);
        if (FORBIDDEN_TAG_PATTERNS.some((pattern) => pattern.test(tag))) {
          leakedTagOperations.push(`${method.toUpperCase()} ${routePath} (tag: ${tag})`);
        }
      }
    }
  }

  if (nonV1Paths.length > 0) {
    errors.push(
      `Found ${nonV1Paths.length} path(s) outside /v1: ${nonV1Paths.slice(0, 5).join(', ')}`
    );
  }

  if (leakedPaths.length > 0) {
    errors.push(
      `Forbidden staff/internal/webhook path(s) detected: ${leakedPaths.slice(0, 10).join(', ')}`
    );
  }

  if (leakedTagOperations.length > 0) {
    errors.push(
      `Forbidden staff/internal/webhook tag(s) detected: ${leakedTagOperations.slice(0, 10).join(', ')}`
    );
  }

  if (untaggedOperations.length > 0) {
    const message = `${untaggedOperations.length} operation(s) have missing or "default" tags (sample: ${untaggedOperations.slice(0, 5).join(', ')})`;
    if (strictTags) {
      errors.push(message);
    } else {
      warnings.push(message);
    }
  }

  return {
    errors,
    warnings,
    stats: {
      openapi: spec.openapi,
      version: spec.info?.version ?? 'unknown',
      title: spec.info?.title ?? 'unknown',
      paths: Object.keys(paths).length,
      operations: operationCount,
      tags: tagSet.size,
      untagged: untaggedOperations.length,
    },
  };
}

function serializeSpec(spec) {
  return `${JSON.stringify(spec, null, 2)}\n`;
}

async function main() {
  const { source, check, strictTags } = parseArgs(process.argv.slice(2));

  if (check) {
    const targetRaw = await readFile(targetPath, 'utf8');
    const targetSpec = JSON.parse(targetRaw);
    const validation = validateCustomerOpenApi(targetSpec, { strictTags });

    for (const warning of validation.warnings) {
      console.warn(`[WARN] ${warning}`);
    }
    if (validation.errors.length > 0) {
      for (const error of validation.errors) {
        console.error(`[ERROR] ${error}`);
      }
      process.exit(1);
    }

    if (source) {
      const sourceSpec = await loadSpec(source);
      const sourceValidation = validateCustomerOpenApi(sourceSpec, { strictTags });
      if (sourceValidation.errors.length > 0) {
        for (const error of sourceValidation.errors) {
          console.error(`[ERROR] Source spec: ${error}`);
        }
        process.exit(1);
      }
      if (serializeSpec(sourceSpec) !== serializeSpec(targetSpec)) {
        console.error(
          `[ERROR] OpenAPI drift detected between ${source} and public/openapi/customer.openapi.json. Run: node scripts/sync-openapi.mjs --source ${source}`
        );
        process.exit(1);
      }
    }

    console.log(
      `[OK] OpenAPI ${validation.stats.openapi} (${validation.stats.title} v${validation.stats.version}): ${validation.stats.paths} paths, ${validation.stats.operations} operations, ${validation.stats.tags} tags, ${validation.stats.untagged} untagged.`
    );
    return;
  }

  if (!source) {
    console.error('[ERROR] --source <path-or-url> is required when not running in --check mode.');
    process.exit(1);
  }

  const spec = await loadSpec(source);
  const validation = validateCustomerOpenApi(spec, { strictTags });

  for (const warning of validation.warnings) {
    console.warn(`[WARN] ${warning}`);
  }
  if (validation.errors.length > 0) {
    for (const error of validation.errors) {
      console.error(`[ERROR] ${error}`);
    }
    process.exit(1);
  }

  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, serializeSpec(spec), 'utf8');
  console.log(
    `[OK] Synced public/openapi/customer.openapi.json (OpenAPI ${validation.stats.openapi}, v${validation.stats.version}, ${validation.stats.paths} paths, ${validation.stats.operations} operations, ${validation.stats.tags} tags).`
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
