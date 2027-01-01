/**
 * Prebuilt documentation and OpenAPI index loader with BM25 + page-context retrieval.
 *
 * Enforces:
 * - Default exclusion of archived V1 entries unless explicitly requested.
 * - Strict exclusion of staff, internal, and administrative API endpoints.
 * - Bilingual (EN and Canadian FR) tokenization with graceful cross-locale fallback.
 */

import { readFileSync, existsSync } from 'node:fs';

const CANONICAL_DOCS_ORIGIN = 'https://docs.zcp.zsoftly.ca';
const CANONICAL_API_ORIGIN = 'https://api.zcp.zsoftly.ca';

const BLOCKED_API_PREFIXES = [
  '/v1/staff',
  '/v1/internal',
  '/v1/admin',
  '/staff',
  '/internal',
  '/admin',
];

const BLOCKED_API_TAGS = new Set(['staff', 'internal', 'admin', 'webhooks-internal']);

const STOPWORDS = new Set([
  // English
  'a',
  'an',
  'and',
  'are',
  'as',
  'at',
  'be',
  'by',
  'can',
  'do',
  'does',
  'for',
  'from',
  'how',
  'i',
  'if',
  'in',
  'into',
  'is',
  'it',
  'its',
  'me',
  'my',
  'of',
  'on',
  'or',
  'our',
  'that',
  'the',
  'their',
  'there',
  'this',
  'to',
  'us',
  'use',
  'using',
  'what',
  'when',
  'where',
  'which',
  'who',
  'why',
  'will',
  'with',
  'you',
  'your',
  // French (accent-stripped)
  'au',
  'aux',
  'avec',
  'ce',
  'ces',
  'cette',
  'comment',
  'dans',
  'de',
  'des',
  'du',
  'elle',
  'en',
  'est',
  'et',
  'il',
  'ils',
  'je',
  'la',
  'le',
  'les',
  'leur',
  'lui',
  'ma',
  'mais',
  'me',
  'mes',
  'mon',
  'ne',
  'nos',
  'notre',
  'nous',
  'on',
  'ou',
  'par',
  'pas',
  'pour',
  'que',
  'quel',
  'quelle',
  'quelles',
  'quels',
  'qui',
  'quoi',
  'sa',
  'sans',
  'se',
  'ses',
  'son',
  'sur',
  'ta',
  'te',
  'tes',
  'ton',
  'tu',
  'un',
  'une',
  'vos',
  'votre',
  'vous',
]);

const HTTP_METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'];

/**
 * Normalizes and tokenizes text for accent-insensitive BM25 search.
 * Preserves technical tokens (flags, paths, identifiers, short acronyms like s3/vm/ip/pat/k8s).
 *
 * @param {string} text
 * @returns {string[]}
 */
function lightStem(word) {
  if (word.length < 6 || !/^[a-z]+$/.test(word)) return null;
  const stem = word.replace(
    /(ications|ication|icating|icated|icates|icate|ations|ation|ating|ments|ment|ities|ity|ising|izing|ised|ized|ates|ate|ing|ies|ers|er|ed|es|s)$/,
    ''
  );
  return stem.length >= 4 && stem !== word ? stem : null;
}

export function tokenize(text) {
  if (typeof text !== 'string' || !text) return [];
  const normalized = text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  const rawTokens = normalized.match(/[a-z0-9][a-z0-9._:/-]*[a-z0-9]|[a-z0-9]{2,}/g) || [];
  const tokens = [];

  for (const raw of rawTokens) {
    if (!STOPWORDS.has(raw)) {
      tokens.push(raw);
      const stem = lightStem(raw);
      if (stem && !STOPWORDS.has(stem)) tokens.push(stem);
    }
    // Also split compound identifiers (e.g. `zcp_pat`, `/v1/instances`, `object-storage`)
    if (/[._:/-]/.test(raw)) {
      const parts = raw.split(/[._:/-]+/);
      for (const part of parts) {
        if (part.length >= 2 && !STOPWORDS.has(part)) {
          tokens.push(part);
          const stem = lightStem(part);
          if (stem && !STOPWORDS.has(stem)) tokens.push(stem);
        }
      }
    }
  }
  return tokens;
}

/**
 * Normalizes a route path to `/.../` (or `/` for root).
 *
 * @param {string} rawPath
 * @returns {string}
 */
export function normalizeRoute(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath.trim()) return '/';
  let cleaned = rawPath.trim();
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      cleaned = new URL(cleaned).pathname;
    } catch {
      return '/';
    }
  }
  cleaned = cleaned.split(/[?#]/, 1)[0];
  cleaned = cleaned.replace(/\.md$/i, '');
  if (!cleaned.startsWith('/')) cleaned = `/${cleaned}`;
  cleaned = cleaned.replace(/\/{2,}/g, '/');
  if (cleaned !== '/' && !cleaned.endsWith('/')) cleaned = `${cleaned}/`;
  return cleaned;
}

/**
 * Checks whether an OpenAPI path/operation is staff or internal and must never be exposed.
 *
 * @param {string} apiPath
 * @param {Record<string, unknown>} [operation]
 * @returns {boolean}
 */
export function isRestrictedApiOperation(apiPath, operation = {}) {
  const lowerPath = String(apiPath || '').toLowerCase();
  if (
    BLOCKED_API_PREFIXES.some(
      (prefix) => lowerPath === prefix || lowerPath.startsWith(`${prefix}/`)
    )
  ) {
    return true;
  }
  if (operation['x-internal'] === true || operation['x-staff-only'] === true) {
    return true;
  }
  if (Array.isArray(operation.tags)) {
    for (const tag of operation.tags) {
      if (BLOCKED_API_TAGS.has(String(tag).toLowerCase())) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Loads the docs and OpenAPI index from disk paths.
 *
 * @param {{ indexPath?: string, openapiPath?: string, llmsTxtPath?: string }} [options]
 * @returns {DocsKnowledgeIndex}
 */
export function loadIndexFromDisk(options = {}) {
  const indexPath =
    options.indexPath || process.env.ZSTRA_INDEX_PATH || '/srv-index/zstra-index.json';
  const openapiPath =
    options.openapiPath || process.env.ZSTRA_OPENAPI_PATH || '/srv-index/customer.openapi.json';
  const llmsTxtPath =
    options.llmsTxtPath || process.env.ZSTRA_LLMS_TXT_PATH || '/srv-index/llms.txt';

  let rawDocs = [];
  if (indexPath && existsSync(indexPath)) {
    const parsed = JSON.parse(readFileSync(indexPath, 'utf8'));
    rawDocs = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.pages)
        ? parsed.pages
        : Array.isArray(parsed?.documents)
          ? parsed.documents
          : [];
  }

  let rawOpenApi = null;
  if (openapiPath && existsSync(openapiPath)) {
    rawOpenApi = JSON.parse(readFileSync(openapiPath, 'utf8'));
  }

  let llmsTxt = null;
  if (llmsTxtPath && existsSync(llmsTxtPath)) {
    llmsTxt = readFileSync(llmsTxtPath, 'utf8');
  }

  return new DocsKnowledgeIndex({ docs: rawDocs, openapi: rawOpenApi, llmsTxt });
}

/**
 * In-memory BM25 + page-context search index for ZCP documentation and OpenAPI operations.
 */
export class DocsKnowledgeIndex {
  /**
   * @param {{ docs?: unknown[], openapi?: Record<string, unknown> | null, llmsTxt?: string | null }} [data]
   */
  constructor(data = {}) {
    this.docs = normalizeDocs(Array.isArray(data.docs) ? data.docs : []);
    this.docsByRoute = new Map();
    for (const doc of this.docs) {
      this.docsByRoute.set(doc.route, doc);
    }

    const { sanitizedSpec, operations } = normalizeOpenApi(data.openapi || null);
    this.sanitizedOpenApi = sanitizedSpec;
    this.apiOperations = operations;
    this.apiOpsById = new Map();
    for (const op of this.apiOperations) {
      this.apiOpsById.set(op.operationId.toLowerCase(), op);
    }

    this.customLlmsTxt =
      typeof data.llmsTxt === 'string' && data.llmsTxt.trim() ? data.llmsTxt : null;

    this.docIndex = buildBm25Corpus(
      this.docs.map((doc) => ({
        item: doc,
        titleTokens: tokenize(`${doc.title} ${doc.route} ${doc.section}`),
        headingTokens: tokenize(doc.headings.join(' ')),
        descTokens: tokenize(doc.description),
        bodyTokens: tokenize(doc.chunks.map((c) => `${c.heading} ${c.text}`).join(' ')),
        codeTokens: tokenize(doc.chunks.flatMap((c) => c.codeBlocks).join(' ')),
      }))
    );

    this.apiIndex = buildBm25Corpus(
      this.apiOperations.map((op) => ({
        item: op,
        titleTokens: tokenize(`${op.operationId} ${op.summary} ${op.service}`),
        headingTokens: tokenize(`${op.method} ${op.path} ${op.auth}`),
        descTokens: tokenize(op.description),
        bodyTokens: tokenize(
          `${op.parameters.map((p) => `${p.name} ${p.description}`).join(' ')} ${op.tags.join(' ')}`
        ),
        codeTokens: tokenize(op.exampleCurl),
      }))
    );
  }

  /**
   * Searches documentation pages with BM25, title/heading/page-context boosting,
   * V1 archive exclusion by default, and graceful cross-locale fallback.
   *
   * @param {{
   *   query: string,
   *   lang?: 'en' | 'fr',
   *   version?: 'current' | 'v1',
   *   section?: string,
   *   pagePath?: string,
   *   limit?: number,
   * }} params
   */
  searchDocs(params) {
    const query = typeof params?.query === 'string' ? params.query.trim() : '';
    const lang = params?.lang === 'fr' ? 'fr' : 'en';
    const version = params?.version === 'v1' ? 'v1' : 'current';
    const sectionFilter =
      typeof params?.section === 'string' && params.section.trim()
        ? params.section.trim().toLowerCase()
        : null;
    const pagePath = params?.pagePath ? normalizeRoute(params.pagePath) : null;
    const limit = clampInt(params?.limit, 1, 12, 5);

    const queryTokens = expandQueryTokens(uniqueTokens(tokenize(query)), query);
    if (queryTokens.length === 0) return [];

    const scorePool = (targetLang, langMultiplier) => {
      const scored = [];
      for (const entry of this.docIndex.entries) {
        const doc = entry.item;
        // Strict V1 isolation: exclude v1 unless explicitly requested; when v1 is requested, only v1
        if (version === 'v1') {
          if (doc.version !== 'v1') continue;
        } else if (doc.version === 'v1') {
          continue;
        }

        if (doc.lang !== targetLang) continue;
        if (sectionFilter && !doc.section.toLowerCase().includes(sectionFilter)) continue;

        const base = scoreBm25Entry(entry, queryTokens, this.docIndex);
        if (base.score <= 0) continue;

        let score = base.score * langMultiplier;

        // Boost exact phrase match in title or route
        const lowerQuery = query.toLowerCase();
        if (doc.title.toLowerCase().includes(lowerQuery)) {
          score *= 1.35;
        }

        // Keep individual Marketplace app pages and specific third-party tutorials from
        // hijacking general platform questions unless the user named that app or topic.
        score *= coreDocsRankingFactor(doc, lowerQuery);

        // Contextual boost for the page or section the reader is currently viewing
        if (pagePath && base.matchedTerms > 0) {
          if (doc.route === pagePath) {
            score *= 1.28;
          } else if (sameSectionPrefix(doc.route, pagePath)) {
            score *= 1.1;
          }
        }

        const bestChunk = pickBestChunk(doc, queryTokens);
        const combinedChunk = enrichShortIntroChunk(doc, bestChunk);
        const markdownBody = buildMarkdownBody(combinedChunk.text || doc.description, 1100);
        scored.push({
          route: doc.route,
          url: doc.url,
          title: doc.title,
          section: doc.section,
          description: doc.description,
          lang: doc.lang,
          version: doc.version,
          score: Number(score.toFixed(4)),
          matchedTerms: base.matchedTerms,
          matchedRatio: Number((base.matchedTerms / queryTokens.length).toFixed(3)),
          heading: combinedChunk.heading || doc.title,
          excerpt: buildExcerpt(combinedChunk.text || doc.description, queryTokens, 240),
          markdownBody,
          codeBlocks: combinedChunk.codeBlocks.slice(0, 2),
          doc,
        });
      }
      scored.sort((a, b) => b.score - a.score);
      return scored;
    };

    const primary = scorePool(lang, 1.0);
    // Graceful cross-locale fallback when a technical query matches the other locale better
    if (primary.length < limit) {
      const otherLang = lang === 'fr' ? 'en' : 'fr';
      const fallback = scorePool(otherLang, 0.72);
      const seenRoutes = new Set(primary.map((item) => item.route));
      for (const hit of fallback) {
        // Only pull cross-locale entries with meaningful lexical match
        if (!seenRoutes.has(hit.route) && hit.matchedRatio >= 0.4) {
          primary.push(hit);
          seenRoutes.add(hit.route);
        }
        if (primary.length >= limit) break;
      }
      primary.sort((a, b) => b.score - a.score);
    }

    return primary.slice(0, limit);
  }

  /**
   * Retrieves a single documentation page by path/route.
   *
   * @param {string} rawPath
   * @param {'en' | 'fr'} [lang]
   */
  getDocPage(rawPath, lang) {
    if (typeof rawPath !== 'string' || !rawPath.trim()) return null;
    if (rawPath.includes('..') || rawPath.includes('\0')) return null;

    const normalized = normalizeRoute(rawPath);
    let doc = this.docsByRoute.get(normalized) || null;

    if (!doc && lang === 'fr' && !normalized.startsWith('/fr/')) {
      doc = this.docsByRoute.get(`/fr${normalized}`) || null;
    }
    if (!doc && lang === 'en' && normalized.startsWith('/fr/')) {
      doc = this.docsByRoute.get(normalized.slice(3) || '/') || null;
    }
    if (!doc) return null;

    return {
      route: doc.route,
      url: doc.url,
      title: doc.title,
      description: doc.description,
      section: doc.section,
      lang: doc.lang,
      version: doc.version,
      headings: doc.headings,
      markdown: renderDocMarkdown(doc),
      chunks: doc.chunks,
    };
  }

  /**
   * Lists documentation sections and their pages for a given language and version.
   * Excludes V1 unless explicitly requested.
   *
   * @param {{ lang?: 'en' | 'fr', version?: 'current' | 'v1' }} [params]
   */
  listDocSections(params = {}) {
    const lang = params?.lang === 'fr' ? 'fr' : 'en';
    const version = params?.version === 'v1' ? 'v1' : 'current';
    /** @type {Map<string, Array<{ title: string, route: string, url: string, description: string }>>} */
    const grouped = new Map();

    for (const doc of this.docs) {
      if (doc.lang !== lang) continue;
      if (version === 'v1') {
        if (doc.version !== 'v1') continue;
      } else if (doc.version === 'v1') {
        continue;
      }
      const list = grouped.get(doc.section) || [];
      list.push({
        title: doc.title,
        route: doc.route,
        url: doc.url,
        description: doc.description,
      });
      grouped.set(doc.section, list);
    }

    return Array.from(grouped.entries()).map(([section, pages]) => ({
      section,
      count: pages.length,
      pages,
    }));
  }

  /**
   * Searches customer-facing OpenAPI operations (staff/internal endpoints strictly excluded).
   *
   * @param {{ query: string, service?: string, auth?: string, limit?: number }} params
   */
  searchApiOperations(params) {
    const query = typeof params?.query === 'string' ? params.query.trim() : '';
    const serviceFilter =
      typeof params?.service === 'string' && params.service.trim()
        ? params.service.trim().toLowerCase()
        : null;
    const authFilter =
      typeof params?.auth === 'string' && params.auth.trim()
        ? params.auth.trim().toLowerCase()
        : null;
    const limit = clampInt(params?.limit, 1, 15, 5);

    const queryTokens = uniqueTokens(tokenize(query));
    if (queryTokens.length === 0 && !serviceFilter && !authFilter) {
      return this.apiOperations.slice(0, limit).map(summarizeApiOp);
    }

    const scored = [];
    for (const entry of this.apiIndex.entries) {
      const op = entry.item;
      if (serviceFilter && !op.service.toLowerCase().includes(serviceFilter)) continue;
      if (authFilter && !op.auth.toLowerCase().includes(authFilter)) continue;

      if (queryTokens.length === 0) {
        scored.push({ ...summarizeApiOp(op), score: 1, matchedRatio: 1 });
        continue;
      }

      const base = scoreBm25Entry(entry, queryTokens, this.apiIndex);
      if (base.score <= 0) continue;

      let score = base.score;
      const lowerQuery = query.toLowerCase();
      if (op.operationId.toLowerCase() === lowerQuery) score *= 2.5;
      else if (op.path.toLowerCase().includes(lowerQuery)) score *= 1.5;

      scored.push({
        ...summarizeApiOp(op),
        score: Number(score.toFixed(4)),
        matchedRatio: Number((base.matchedTerms / queryTokens.length).toFixed(3)),
      });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit);
  }

  /**
   * Retrieves a single customer-facing OpenAPI operation by operationId.
   *
   * @param {string} operationId
   */
  getApiOperation(operationId) {
    if (typeof operationId !== 'string' || !operationId.trim()) return null;
    return this.apiOpsById.get(operationId.trim().toLowerCase()) || null;
  }

  /**
   * Finds a single customer-facing OpenAPI operation by HTTP method and path.
   *
   * @param {string} [method]
   * @param {string} [apiPath]
   */
  findApiOperationByMethodAndPath(method, apiPath) {
    if (typeof apiPath !== 'string' || !apiPath.trim()) return null;
    const normalizedMethod = typeof method === 'string' ? method.trim().toUpperCase() : '';
    const targetPath = normalizeApiPath(apiPath);
    if (!targetPath) return null;

    if (normalizedMethod) {
      const exact = this.apiOperations.find(
        (op) => op.method === normalizedMethod && normalizeApiPath(op.path) === targetPath
      );
      if (exact) return exact;
    }

    if (!normalizedMethod) {
      return this.apiOperations.find((op) => normalizeApiPath(op.path) === targetPath) || null;
    }
    return null;
  }

  /**
   * Returns sanitized customer OpenAPI JSON string (never includes staff/internal paths).
   *
   * @returns {string}
   */
  getSanitizedOpenApiJson() {
    if (!this.sanitizedOpenApi) {
      return JSON.stringify(
        {
          openapi: '3.1.0',
          info: { title: 'ZSoftly Cloud Platform API', version: '1.0.0' },
          servers: [{ url: CANONICAL_API_ORIGIN }],
          paths: {},
        },
        null,
        2
      );
    }
    return JSON.stringify(this.sanitizedOpenApi, null, 2);
  }

  /**
   * Returns llms.txt content (loaded from disk or synthesized from non-V1 docs).
   *
   * @returns {string}
   */
  getLlmsTxt() {
    if (this.customLlmsTxt) return this.customLlmsTxt;
    const sections = this.listDocSections({ lang: 'en', version: 'current' });
    const lines = [
      '# ZSoftly Cloud Platform Documentation',
      '',
      '> Machine-readable documentation index for ZSoftly Cloud Platform (ZCP).',
      '',
    ];
    for (const group of sections) {
      lines.push(`## ${group.section}`, '');
      for (const page of group.pages) {
        const mdUrl = `${CANONICAL_DOCS_ORIGIN}${page.route.replace(/\/$/, '')}.md`;
        lines.push(
          `- [${page.title}](${mdUrl}): ${page.description || `Documentation for ${page.title}.`}`
        );
      }
      lines.push('');
    }
    return lines.join('\n');
  }
}

function normalizeDocs(rawDocs) {
  const normalized = [];
  for (const raw of rawDocs) {
    if (!raw || typeof raw !== 'object') continue;
    const route = normalizeRoute(raw.route || raw.path || raw.url || '/');
    const url =
      typeof raw.url === 'string' && raw.url.startsWith('/') ? normalizeRoute(raw.url) : route;
    const lang = raw.lang === 'fr' || (raw.lang !== 'en' && route.startsWith('/fr/')) ? 'fr' : 'en';
    const version =
      raw.version === 'v1' ||
      (raw.version !== 'current' && (route.startsWith('/v1/') || route.startsWith('/fr/v1/')))
        ? 'v1'
        : 'current';
    const title = typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : route;
    const description = typeof raw.description === 'string' ? raw.description.trim() : '';
    const section =
      typeof raw.section === 'string' && raw.section.trim()
        ? raw.section.trim()
        : inferSection(route);
    const headings = Array.isArray(raw.headings)
      ? raw.headings.filter((h) => typeof h === 'string' && h.trim()).map((h) => h.trim())
      : [];

    const rawChunks = Array.isArray(raw.chunks) ? raw.chunks : [];
    const chunks =
      rawChunks.length > 0
        ? rawChunks
            .filter((c) => c && typeof c === 'object')
            .map((c) => ({
              heading: typeof c.heading === 'string' ? c.heading.trim() : title,
              text: typeof c.text === 'string' ? c.text.trim() : '',
              codeBlocks: Array.isArray(c.codeBlocks)
                ? c.codeBlocks.filter((b) => typeof b === 'string' && b.trim())
                : [],
            }))
        : [
            {
              heading: title,
              text: typeof raw.text === 'string' ? raw.text.trim() : description,
              codeBlocks: [],
            },
          ];

    normalized.push({
      route,
      url,
      lang,
      version,
      section,
      title,
      description,
      headings,
      chunks,
    });
  }
  return normalized;
}

function normalizeOpenApi(spec) {
  if (!spec || typeof spec !== 'object' || !spec.paths || typeof spec.paths !== 'object') {
    return { sanitizedSpec: null, operations: [] };
  }

  const sanitizedPaths = {};
  const operations = [];

  for (const [apiPath, pathItem] of Object.entries(spec.paths)) {
    if (!pathItem || typeof pathItem !== 'object') continue;
    if (isRestrictedApiOperation(apiPath)) continue;

    const cleanPathItem = {};
    let keptAny = false;

    for (const method of HTTP_METHODS) {
      const op = pathItem[method];
      if (!op || typeof op !== 'object') continue;
      if (isRestrictedApiOperation(apiPath, op)) continue;

      cleanPathItem[method] = op;
      keptAny = true;

      const tags = Array.isArray(op.tags)
        ? op.tags.map((t) => String(t).trim()).filter(Boolean)
        : [];
      const service = tags[0] || inferApiService(apiPath);
      const operationId =
        typeof op.operationId === 'string' && op.operationId.trim()
          ? op.operationId.trim()
          : `${method}_${apiPath.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '')}`;
      const { auth, authSchemes, requiresMfa } = inferApiAuthDetails(op, spec);
      const parameters = Array.isArray(op.parameters)
        ? op.parameters
            .filter((p) => p && typeof p === 'object')
            .map((p) => ({
              name: String(p.name || ''),
              in: String(p.in || ''),
              required: Boolean(p.required),
              description: typeof p.description === 'string' ? p.description.trim() : '',
            }))
        : [];

      const responses = {};
      if (op.responses && typeof op.responses === 'object') {
        for (const [code, resp] of Object.entries(op.responses)) {
          responses[code] =
            resp && typeof resp === 'object' && typeof resp.description === 'string'
              ? resp.description
              : '';
        }
      }

      const exampleCurl = buildExampleCurl(method.toUpperCase(), apiPath, auth);

      operations.push({
        operationId,
        method: method.toUpperCase(),
        path: apiPath,
        service,
        tags,
        summary:
          typeof op.summary === 'string' ? op.summary.trim() : `${method.toUpperCase()} ${apiPath}`,
        description: typeof op.description === 'string' ? op.description.trim() : '',
        auth,
        authSchemes,
        requiresMfa,
        parameters,
        hasRequestBody: Boolean(op.requestBody),
        responses,
        referenceUrl: `${CANONICAL_API_ORIGIN}/v1/docs#tag/${slugifyTag(service)}/${method}${apiPath}`,
        exampleCurl,
      });
    }

    if (keptAny) {
      if (Array.isArray(pathItem.parameters)) {
        cleanPathItem.parameters = pathItem.parameters;
      }
      sanitizedPaths[apiPath] = cleanPathItem;
    }
  }

  const sanitizedSpec = {
    ...spec,
    paths: sanitizedPaths,
  };

  return { sanitizedSpec, operations };
}

function inferApiService(apiPath) {
  const segments = apiPath.split('/').filter(Boolean);
  const candidate = segments[0] === 'v1' ? segments[1] : segments[0];
  if (!candidate) return 'General';
  return candidate.charAt(0).toUpperCase() + candidate.slice(1);
}

function slugifyTag(tag) {
  return String(tag || 'general')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeApiPath(rawPath) {
  const cleaned = String(rawPath || '')
    .trim()
    .split(/[?#]/, 1)[0]
    .replace(/\/{2,}/g, '/');
  if (!cleaned.startsWith('/')) return '';
  return cleaned.length > 1 && cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
}

function inferApiAuthDetails(op, spec) {
  const description = typeof op.description === 'string' ? op.description : '';
  const security = Array.isArray(op.security)
    ? op.security
    : Array.isArray(spec.security)
      ? spec.security
      : null;

  const schemes = new Set();
  if (security) {
    for (const reqObj of security) {
      if (reqObj && typeof reqObj === 'object') {
        for (const name of Object.keys(reqObj)) {
          schemes.add(name);
        }
      }
    }
  }
  const authSchemes = Array.from(schemes);
  const lowerSchemes = authSchemes.map((s) => s.toLowerCase());
  const requiresMfa =
    op['x-mfa-required'] === true ||
    lowerSchemes.some((s) => s.includes('mfa')) ||
    /\bmfa\b|step-up|second factor/i.test(description);

  if (typeof op['x-auth-mode'] === 'string' && op['x-auth-mode'].trim()) {
    return { auth: op['x-auth-mode'].trim(), authSchemes, requiresMfa };
  }

  if (!security || security.length === 0 || lowerSchemes.length === 0) {
    if (/interactive customer session|\(`session`\)/i.test(description)) {
      return {
        auth: requiresMfa ? 'session+mfa' : 'session',
        authSchemes: authSchemes.length > 0 ? authSchemes : ['session'],
        requiresMfa,
      };
    }
    return { auth: 'public', authSchemes, requiresMfa };
  }

  if (lowerSchemes.some((s) => s.includes('mfa'))) {
    return { auth: 'mfa', authSchemes, requiresMfa: true };
  }
  if (lowerSchemes.some((s) => s.includes('pat') || s.includes('bearer') || s.includes('token'))) {
    return { auth: 'pat', authSchemes, requiresMfa };
  }
  if (lowerSchemes.some((s) => s.includes('session') || s.includes('cookie'))) {
    return { auth: requiresMfa ? 'session+mfa' : 'session', authSchemes, requiresMfa };
  }
  return { auth: lowerSchemes.join(','), authSchemes, requiresMfa };
}

function buildExampleCurl(method, apiPath, auth) {
  const url = `${CANONICAL_API_ORIGIN}${apiPath}`;
  const lines = [`curl -X ${method} "${url}"`];
  if (auth !== 'public') {
    lines.push('  -H "Authorization: Bearer $ZCP_API_TOKEN"');
  }
  if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
    lines.push('  -H "Content-Type: application/json"');
    lines.push("  -d '{}'");
  }
  return lines.join(' \\\n');
}

function summarizeApiOp(op) {
  return {
    operationId: op.operationId,
    method: op.method,
    path: op.path,
    service: op.service,
    tags: op.tags,
    summary: op.summary,
    description: op.description,
    auth: op.auth,
    authSchemes: op.authSchemes,
    requiresMfa: op.requiresMfa,
    parameters: op.parameters,
    hasRequestBody: op.hasRequestBody,
    responses: op.responses,
    referenceUrl: op.referenceUrl,
    exampleCurl: op.exampleCurl,
  };
}

function buildBm25Corpus(rawEntries) {
  const docFreq = new Map();
  let totalLen = 0;

  const entries = rawEntries.map((entry) => {
    const titleTf = countTerms(entry.titleTokens);
    const headingTf = countTerms(entry.headingTokens);
    const descTf = countTerms(entry.descTokens);
    const bodyTf = countTerms(entry.bodyTokens);
    const codeTf = countTerms(entry.codeTokens);

    const unique = new Set([
      ...titleTf.keys(),
      ...headingTf.keys(),
      ...descTf.keys(),
      ...bodyTf.keys(),
      ...codeTf.keys(),
    ]);
    for (const term of unique) {
      docFreq.set(term, (docFreq.get(term) || 0) + 1);
    }

    const length = Math.max(1, entry.bodyTokens.length + entry.titleTokens.length);
    totalLen += length;

    return {
      item: entry.item,
      titleTf,
      headingTf,
      descTf,
      bodyTf,
      codeTf,
      length,
    };
  });

  const avgLen = entries.length > 0 ? totalLen / entries.length : 1;
  return { entries, docFreq, avgLen, totalDocs: Math.max(1, entries.length) };
}

function scoreBm25Entry(entry, queryTokens, corpus) {
  const k1 = 1.5;
  const b = 0.75;
  const norm = 1 - b + b * (entry.length / corpus.avgLen);

  let score = 0;
  let matchedTerms = 0;

  for (const term of queryTokens) {
    const tfTitle = entry.titleTf.get(term) || 0;
    const tfHeading = entry.headingTf.get(term) || 0;
    const tfDesc = entry.descTf.get(term) || 0;
    const tfBody = entry.bodyTf.get(term) || 0;
    const tfCode = entry.codeTf.get(term) || 0;

    const weightedTf =
      tfTitle * 5.2 + tfHeading * 2.4 + tfDesc * 2.2 + tfBody * 1.0 + tfCode * 1.25;

    if (weightedTf <= 0) continue;
    matchedTerms += 1;

    const df = corpus.docFreq.get(term) || 0;
    const idf = Math.log(1 + (corpus.totalDocs - df + 0.5) / (df + 0.5));
    score += idf * ((weightedTf * (k1 + 1)) / (weightedTf + k1 * norm));
  }

  return { score, matchedTerms };
}

function pickBestChunk(doc, queryTokens) {
  let best = doc.chunks[0] || { heading: doc.title, text: doc.description, codeBlocks: [] };
  let bestScore = -1;

  for (const chunk of doc.chunks) {
    const headingTokens = new Set(tokenize(chunk.heading));
    const bodyTokens = new Set(tokenize(`${chunk.text} ${chunk.codeBlocks.join(' ')}`));
    let score = 0;
    for (const q of queryTokens) {
      if (headingTokens.has(q)) score += 1.5;
      if (bodyTokens.has(q)) score += 1;
    }
    if (chunk.codeBlocks.length > 0 && score > 0) score += 0.25;
    if (score > bestScore) {
      bestScore = score;
      best = chunk;
    }
  }
  return best;
}

/**
 * If the chosen chunk is only a brief one-sentence intro with no code block, append the
 * following substantive section chunk so the answer stays complete and actionable.
 */
function enrichShortIntroChunk(doc, chunk) {
  const text = String(chunk?.text || '').trim();
  if (text.length >= 160 || (chunk?.codeBlocks?.length || 0) > 0) return chunk;
  const idx = doc.chunks.indexOf(chunk);
  if (idx !== 0 || doc.chunks.length < 2) return chunk;
  const next = doc.chunks[1];
  if (!next || !next.text) return chunk;
  const combinedHeading = next.heading && next.heading !== doc.title ? next.heading : chunk.heading;
  return {
    heading: combinedHeading,
    text: text ? `${text}\n\n${next.text}` : next.text,
    codeBlocks: next.codeBlocks || [],
  };
}

function expandQueryTokens(tokens, rawQuery) {
  const expanded = new Set(tokens);
  const lower = String(rawQuery || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (/\bvirtual\s+machines?\b|\bmachines?\s+virtuelles?\b/.test(lower)) {
    expanded.add('vm');
    expanded.add('instance');
  }
  if (/\bpat\b|\bpersonal\s+api\s+tokens?\b|\bjetons?\s+pat\b/.test(lower)) {
    expanded.add('authentication');
    expanded.add('token');
    expanded.add('bearer');
  }
  return Array.from(expanded);
}

function coreDocsRankingFactor(doc, lowerQuery) {
  const cleanRoute = doc.route.replace(/^\/fr/, '');

  if (
    cleanRoute.startsWith('/public-cloud/marketplace/') &&
    cleanRoute !== '/public-cloud/marketplace/'
  ) {
    if (lowerQuery.includes('marketplace')) return 1.0;
    const slug = cleanRoute.split('/').filter(Boolean).pop() || '';
    const titleLower = doc.title.toLowerCase();
    if (
      (slug && (lowerQuery.includes(slug.replace(/-/g, ' ')) || lowerQuery.includes(slug))) ||
      (titleLower && lowerQuery.includes(titleLower))
    ) {
      return 1.0;
    }
    return 0.72;
  }

  if (cleanRoute.startsWith('/tutorials/') && cleanRoute !== '/tutorials/') {
    if (lowerQuery.includes('tutorial') || lowerQuery.includes('tutoriel')) return 1.0;
    const slugParts = (cleanRoute.split('/').filter(Boolean).pop() || '')
      .split('-')
      .filter(
        (p) =>
          p.length >= 4 &&
          !['deploy', 'with', 'from', 'your', 'install', 'setup', 'manage'].includes(p)
      );
    if (slugParts.some((part) => lowerQuery.includes(part))) return 1.0;
    return 0.82;
  }

  if (
    cleanRoute === '/public-cloud/getting-started/quickstart/' ||
    cleanRoute === '/public-cloud/compute/create-instance/' ||
    cleanRoute === '/public-cloud/api/authentication/' ||
    cleanRoute === '/public-cloud/storage/object-storage/s3-usage/'
  ) {
    return 1.2;
  }

  return 1.0;
}

/**
 * Splits a Markdown chunk into intact blocks (paragraphs, lists, pipe tables, blockquotes)
 * and keeps complete blocks up to `maxLength` characters without flattening table newlines
 * or chopping mid-word.
 *
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
function buildMarkdownBody(text, maxLength) {
  const normalized = String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (!normalized) return '';
  if (normalized.length <= maxLength) return normalized;

  const blocks = normalized.split(/\n\n+/);
  const kept = [];
  let total = 0;

  for (const rawBlock of blocks) {
    const block = rawBlock.trim();
    if (!block) continue;

    // Never slice a Markdown table mid-row
    const isTable = /^\|.+\|\s*\n\|\s*[-:| ]+\|/m.test(block);
    const addition = (kept.length > 0 ? 2 : 0) + block.length;

    if (total + addition <= maxLength) {
      kept.push(block);
      total += addition;
      continue;
    }

    // Always include at least the first intact block if nothing has been kept yet
    if (kept.length === 0) {
      if (isTable) {
        const rows = block.split('\n');
        // Keep header + separator + as many full rows as fit (minimum 1 data row)
        const tableLines = rows.slice(0, 2);
        let len = tableLines.join('\n').length;
        for (let r = 2; r < rows.length; r += 1) {
          if (tableLines.length > 2 && len + 1 + rows[r].length > maxLength) break;
          tableLines.push(rows[r]);
          len += 1 + rows[r].length;
        }
        kept.push(tableLines.join('\n'));
      } else {
        kept.push(trimToSentenceOrWord(block, maxLength));
      }
    }
    break;
  }

  return kept.join('\n\n').trim();
}

/**
 * Builds a clean single-paragraph plain summary for citation cards and MCP previews.
 * Prefers prose paragraphs over pipe tables and breaks cleanly at sentence/word boundaries.
 *
 * @param {string} text
 * @param {string[]} queryTokens
 * @param {number} maxLength
 * @returns {string}
 */
function buildExcerpt(text, queryTokens, maxLength) {
  const blocks = String(text || '')
    .replace(/\r\n/g, '\n')
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  // Pick the best non-table prose block first so citations never show flattened pipe strings
  const proseBlocks = blocks.filter((b) => !/^\|.+\|\s*\n\|\s*[-:| ]+\|/m.test(b));
  const candidates = proseBlocks.length > 0 ? proseBlocks : blocks;

  let chosen = candidates[0] || '';
  if (candidates.length > 1 && queryTokens.length > 0) {
    let bestHits = -1;
    for (const block of candidates) {
      const lower = block
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
      let hits = 0;
      for (const token of queryTokens) {
        if (lower.includes(token)) hits += 1;
      }
      if (hits > bestHits) {
        bestHits = hits;
        chosen = block;
      }
    }
  }

  // If only a table block exists, turn table rows into concise comma-separated text
  const plain = /^\|.+\|\s*\n\|\s*[-:| ]+\|/m.test(chosen)
    ? chosen
        .split('\n')
        .filter((line) => !/^\|\s*[-:| ]+\|$/.test(line.trim()))
        .map((line) =>
          line
            .replace(/^\||\|$/g, '')
            .split('|')
            .map((cell) => cell.trim())
            .filter(Boolean)
            .join(': ')
        )
        .join('; ')
    : chosen
        .replace(/^[-*]\s+/gm, '')
        .replace(/^\d+\.\s+/gm, '')
        .replace(/\s+/g, ' ')
        .trim();

  return trimToSentenceOrWord(plain, maxLength);
}

function trimToSentenceOrWord(text, maxLength) {
  const cleaned = String(text || '').trim();
  if (cleaned.length <= maxLength) return cleaned;

  const slice = cleaned.slice(0, maxLength);
  // Prefer ending at a complete sentence boundary
  const sentenceEnd = Math.max(
    slice.lastIndexOf('. '),
    slice.lastIndexOf('? '),
    slice.lastIndexOf('! ')
  );
  if (sentenceEnd >= Math.floor(maxLength * 0.55)) {
    return slice.slice(0, sentenceEnd + 1).trim();
  }
  // Otherwise break cleanly at the last whitespace boundary (never mid-word)
  const wordEnd = slice.lastIndexOf(' ');
  const cut = wordEnd >= Math.floor(maxLength * 0.5) ? slice.slice(0, wordEnd) : slice;
  return `${cut.replace(/[,;:\s-]+$/, '').trim()}…`;
}

function renderDocMarkdown(doc) {
  const lines = [`# ${doc.title}`, ''];
  if (doc.description) {
    lines.push(doc.description, '');
  }
  for (const chunk of doc.chunks) {
    if (chunk.heading && chunk.heading !== doc.title) {
      lines.push(`## ${chunk.heading}`, '');
    }
    if (chunk.text) {
      lines.push(chunk.text, '');
    }
    for (const block of chunk.codeBlocks) {
      lines.push(block.startsWith('```') ? block : `\`\`\`\n${block}\n\`\`\``, '');
    }
  }
  return lines.join('\n').trim();
}

function inferSection(route) {
  const clean = route.replace(/^\/fr/, '');
  if (clean.startsWith('/public-cloud/getting-started/')) return 'Getting Started';
  if (clean.startsWith('/public-cloud/api/') || clean.startsWith('/public-cloud/cli/')) {
    return 'Developers';
  }
  if (clean.startsWith('/tutorials/')) return 'Tutorials';
  if (clean.startsWith('/troubleshooting/')) return 'Troubleshooting';
  if (clean.startsWith('/changelog/')) return 'Release Notes';
  if (clean.startsWith('/architecture/')) return 'Architecture';
  return 'Products';
}

function sameSectionPrefix(routeA, routeB) {
  const partsA = routeA.replace(/^\/fr/, '').split('/').filter(Boolean);
  const partsB = routeB.replace(/^\/fr/, '').split('/').filter(Boolean);
  if (partsA.length < 2 || partsB.length < 2) return false;
  return partsA[0] === partsB[0] && partsA[1] === partsB[1];
}

function countTerms(tokens) {
  const map = new Map();
  for (const token of tokens) {
    map.set(token, (map.get(token) || 0) + 1);
  }
  return map;
}

function uniqueTokens(tokens) {
  return Array.from(new Set(tokens));
}

function clampInt(value, min, max, fallback) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}
