import path from 'node:path';

interface VersionsConfig {
  versions: Array<{ slug: string }>;
  exclude: string[];
}

const DOCS_ROOT = 'content/docs/';

/**
 * Returns the Pagefind `version` filter values for a page: the archived version it belongs to, or
 * `current`. A page excluded from versioning is shared by every version, so it is tagged with all
 * of them and appears in each version's search.
 */
export function pagefindVersions(config: VersionsConfig, id: string, filePath: string): string[] {
  const [first, second] = id.split('/');
  const versionSegment = first === 'fr' ? second : first;
  const archived = config.versions.find((version) => version.slug === versionSegment);
  if (archived) return [archived.slug];

  const normalizedPath = filePath.replaceAll('\\', '/');
  const docsPath = normalizedPath.slice(normalizedPath.indexOf(DOCS_ROOT) + DOCS_ROOT.length);
  const isShared = config.exclude.some((pattern) => path.posix.matchesGlob(docsPath, pattern));
  return isShared ? ['current', ...config.versions.map((version) => version.slug)] : ['current'];
}
