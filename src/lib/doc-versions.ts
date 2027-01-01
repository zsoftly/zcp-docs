import { getCollection } from 'astro:content';
import { localePathPrefix } from '../data/site';
import versionsMetadata from '../data/doc-versions.json';

export type DocSupportStatus =
  'Latest stable' | 'Supported' | 'Deprecated' | 'Unsupported' | 'Preview';

export const DOC_VERSION_STATUSES: readonly DocSupportStatus[] = [
  'Latest stable',
  'Supported',
  'Deprecated',
  'Unsupported',
  'Preview',
] as const;

export interface DocVersionEntry {
  id: string;
  slug: string;
  label: {
    en: string;
    fr: string;
  };
  status: DocSupportStatus;
  isDefault: boolean;
  urlPrefix: string;
  homePath: string;
  snapshotConfig?: string;
  sourceRevision?: string;
}

const SUPPORT_STATUS_LABELS: Record<DocSupportStatus, { en: string; fr: string }> = {
  'Latest stable': { en: 'Latest stable', fr: 'Dernière version stable' },
  Supported: { en: 'Supported', fr: 'Prise en charge' },
  Deprecated: { en: 'Deprecated', fr: 'Obsolète' },
  Unsupported: { en: 'Unsupported', fr: 'Non prise en charge' },
  Preview: { en: 'Preview', fr: 'Aperçu' },
};

export const DOC_VERSIONS: readonly DocVersionEntry[] =
  versionsMetadata.versions as DocVersionEntry[];

export function getDocVersionMetadata(versionId: string): DocVersionEntry | undefined {
  return DOC_VERSIONS.find((entry) => entry.id === versionId || entry.slug === versionId);
}

export function formatSupportStatus(status: DocSupportStatus, locale: string | undefined): string {
  const lang = locale === 'fr' ? 'fr' : 'en';
  return SUPPORT_STATUS_LABELS[status]?.[lang] ?? status;
}

let cachedRoutesPromise: Promise<Set<string>> | null = null;

function normalizeRoute(route: string): string {
  const trimmed = route.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

async function getDocRoutes(): Promise<Set<string>> {
  if (!cachedRoutesPromise) {
    cachedRoutesPromise = getCollection('docs').then((entries) => {
      const routes = new Set<string>();
      for (const entry of entries) {
        const slug = entry.id.replace(/(?:^|\/)index$/, '');
        routes.add(normalizeRoute(slug));
      }
      return routes;
    });
  }
  return cachedRoutesPromise;
}

export function isV1Path(pathname: string): boolean {
  return (
    pathname === '/v1' ||
    pathname.startsWith('/v1/') ||
    pathname === '/fr/v1' ||
    pathname.startsWith('/fr/v1/')
  );
}

export interface VersionSwitchTargets {
  isV1: boolean;
  activeVersion: DocVersionEntry;
  latestVersion: DocVersionEntry;
  legacyVersion: DocVersionEntry;
  currentHref: string;
  latestHref: string;
  latestIsFallback: boolean;
  legacyHref: string;
  legacyIsFallback: boolean;
}

export async function resolveVersionTargets(
  pathname: string,
  locale: string | undefined
): Promise<VersionSwitchTargets> {
  const routes = await getDocRoutes();
  const prefix = localePathPrefix(locale);
  const currentHref = normalizeRoute(pathname);
  const isV1 = isV1Path(currentHref);

  const latestVersion = DOC_VERSIONS.find((entry) => entry.isDefault) ?? DOC_VERSIONS[0]!;
  const legacyVersion =
    DOC_VERSIONS.find((entry) => entry.id === 'v1') ?? DOC_VERSIONS[1] ?? latestVersion;
  const activeVersion = isV1 ? legacyVersion : latestVersion;

  const withoutLocale =
    prefix && currentHref.startsWith(`${prefix}/`)
      ? currentHref.slice(prefix.length)
      : currentHref === `${prefix}/`
        ? '/'
        : currentHref;

  const basePath = isV1 ? withoutLocale.replace(/^\/v1(?=\/|$)/, '') || '/' : withoutLocale;

  const candidateLatest = normalizeRoute(`${prefix}${basePath}`);
  const fallbackLatest = normalizeRoute(`${prefix}${latestVersion.homePath}`);
  const hasLatestTwin = routes.has(candidateLatest);

  const candidateLegacy = normalizeRoute(`${prefix}/v1${basePath}`);
  const fallbackLegacy = normalizeRoute(`${prefix}${legacyVersion.homePath}`);
  const hasLegacyTwin = routes.has(candidateLegacy);

  return {
    isV1,
    activeVersion,
    latestVersion,
    legacyVersion,
    currentHref,
    latestHref: isV1 ? (hasLatestTwin ? candidateLatest : fallbackLatest) : currentHref,
    latestIsFallback: isV1 && !hasLatestTwin,
    legacyHref: isV1 ? currentHref : hasLegacyTwin ? candidateLegacy : fallbackLegacy,
    legacyIsFallback: !isV1 && !hasLegacyTwin,
  };
}
