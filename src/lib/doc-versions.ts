import { getCollection } from 'astro:content';
import { localePathPrefix } from '../data/site';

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

  const withoutLocale =
    prefix && currentHref.startsWith(`${prefix}/`)
      ? currentHref.slice(prefix.length)
      : currentHref === `${prefix}/`
        ? '/'
        : currentHref;

  const basePath = isV1 ? withoutLocale.replace(/^\/v1(?=\/|$)/, '') || '/' : withoutLocale;

  const candidateLatest = normalizeRoute(`${prefix}${basePath}`);
  const fallbackLatest = normalizeRoute(`${prefix}/public-cloud/getting-started/introduction/`);
  const hasLatestTwin = routes.has(candidateLatest);

  const candidateLegacy = normalizeRoute(`${prefix}/v1${basePath}`);
  const fallbackLegacy = normalizeRoute(`${prefix}/v1/public-cloud/getting-started/introduction/`);
  const hasLegacyTwin = routes.has(candidateLegacy);

  return {
    isV1,
    currentHref,
    latestHref: isV1 ? (hasLatestTwin ? candidateLatest : fallbackLatest) : currentHref,
    latestIsFallback: isV1 && !hasLatestTwin,
    legacyHref: isV1 ? currentHref : hasLegacyTwin ? candidateLegacy : fallbackLegacy,
    legacyIsFallback: !isV1 && !hasLegacyTwin,
  };
}
