/**
 * Retrieval-augmented generation orchestrator for Zstra.
 *
 * Combines per-slice BM25 documentation retrieval, lightweight multi-turn follow-up context,
 * customer OpenAPI lookup, endpoint-context resolution, strict API relevance gating,
 * grounding threshold verification, canonical citation deduplication, contextual follow-up
 * suggestions, and synthesis through the configured provider.
 */

import crypto from 'node:crypto';
import { buildQueryConcepts, tokenize } from './index.mjs';
import { ProviderRequestError } from './providers.mjs';

const CANONICAL_DOCS_ORIGIN = 'https://docs.zcp.zsoftly.ca';
const MIN_DOC_SCORE = 1.0;
const MIN_DOC_MATCHED_RATIO = 0.33;
const MIN_API_SCORE = 2.0;
const MIN_API_MATCHED_RATIO = 0.45;
const MAX_CITATIONS = 5;

const API_INTENT_KEYWORDS_PATTERN =
  /\b(?:api|apis|endpoint|endpoints|rest\s+api|restful|openapi|swagger|curl|json|bearer|pat|zcp_pat|zcp_sat|sdk|sdks|mcp|webhook|webhooks|operationid|status\s+code|rate\s+limit|pagination|401|403|404|429|500|502|503|http\s+(?:header|headers|status|method|request|response)|personal\s+api\s+token|jeton\s+d['’]api|jeton\s+api|jeton\s+pat|point\s+de\s+terminaison|points\s+de\s+terminaison|requ[eê]te\s+(?:api|http))\b/i;

const API_PATH_OR_VERB_PATTERN =
  /\/v1\/|\b(?:GET|POST|PUT|PATCH|DELETE)\s+(?:\/|https?:|(?:request|call|method|endpoint|route)\b)/;

const REFERENTIAL_FOLLOWUP_PATTERN =
  /^(?:what|how)\s+about\b|^(?:and|et)\s+|^(?:same|pareil|meme|même)\b|\b(?:et\s+pour|qu['’]en\s+est-il|comment\s+(?:le|la|les|l['’]))\b|\b(?:it|them|those|these|that\s+one|there|cela|celui|celle)\b/i;

const GENERIC_API_TERMS = new Set([
  'api',
  'apis',
  'endpoint',
  'endpoints',
  'route',
  'routes',
  'rest',
  'restful',
  'openapi',
  'swagger',
  'curl',
  'json',
  'sdk',
  'sdks',
  'mcp',
  'http',
  'https',
  'get',
  'post',
  'put',
  'patch',
  'delete',
  'request',
  'requests',
  'call',
  'zcp',
  'v1',
  'cloud',
  'zsoftly',
  'list',
  'lister',
  'create',
  'creer',
  'update',
  'remove',
  'supprimer',
  'requete',
  'requetes',
  'show',
  'afficher',
  'example',
  'exemple',
]);

/**
 * Checks whether the user query explicitly asks about API operations, tokens, curl, SDKs,
 * MCP, status codes, or HTTP paths. Avoids triggering API mode on ordinary prose like
 * "get started" or "delete a database".
 *
 * @param {string} question
 * @returns {boolean}
 */
export function isApiIntentQuery(question) {
  if (typeof question !== 'string' || !question.trim()) return false;
  return API_INTENT_KEYWORDS_PATTERN.test(question) || API_PATH_OR_VERB_PATTERN.test(question);
}

/**
 * Builds an optional history-enriched retrieval query for short or referential follow-ups
 * (e.g., "What about Ottawa?", "How do I revoke it?", "Et pour Montréal ?").
 *
 * @param {string} question
 * @param {Array<{ role: 'user' | 'assistant', content: string }>} [history]
 * @returns {{ query: string, usedHistory: boolean }}
 */
export function buildContextualQuery(question, history = []) {
  const trimmed = typeof question === 'string' ? question.trim() : '';
  if (!trimmed || !Array.isArray(history) || history.length === 0) {
    return { query: trimmed, usedHistory: false };
  }

  const priorUserTurns = history
    .filter((turn) => turn && turn.role === 'user' && typeof turn.content === 'string')
    .map((turn) => turn.content.trim())
    .filter(Boolean);

  if (priorUserTurns.length === 0) {
    return { query: trimmed, usedHistory: false };
  }

  const currentConcepts = buildQueryConcepts(trimmed);
  const isShort = currentConcepts.length > 0 && currentConcepts.length <= 3;
  const isReferential = REFERENTIAL_FOLLOWUP_PATTERN.test(trimmed);

  if (!isShort && !isReferential) {
    return { query: trimmed, usedHistory: false };
  }

  const currentKeys = new Set(currentConcepts.map((c) => c.key));
  const carried = [];
  // Inspect the most recent prior user turns (up to 2) to gather up to 5 context terms
  for (let i = priorUserTurns.length - 1; i >= Math.max(0, priorUserTurns.length - 2); i -= 1) {
    const priorConcepts = buildQueryConcepts(priorUserTurns[i]);
    for (const concept of priorConcepts) {
      if (currentKeys.has(concept.key) || carried.includes(concept.primary)) continue;
      carried.push(concept.primary);
      if (carried.length >= 5) break;
    }
    if (carried.length >= 5) break;
  }

  if (carried.length === 0) {
    return { query: trimmed, usedHistory: false };
  }

  return {
    query: `${trimmed} ${carried.join(' ')}`,
    usedHistory: true,
  };
}

function apiOpMatchesQuerySubject(op, question) {
  const lowerQ = question.toLowerCase();
  if (
    lowerQ.includes(String(op.operationId || '').toLowerCase()) ||
    lowerQ.includes(String(op.path || '').toLowerCase())
  ) {
    return true;
  }

  const concepts = buildQueryConcepts(question).filter(
    (c) => !GENERIC_API_TERMS.has(c.primary) && !GENERIC_API_TERMS.has(c.key)
  );
  if (concepts.length === 0) return true;

  const opTokens = new Set(
    tokenize(
      `${op.operationId} ${op.service} ${op.path} ${op.summary} ${(op.tags || []).join(' ')}`
    )
  );

  return concepts.some((concept) => {
    if (opTokens.has(concept.primary)) return true;
    if (concept.stems.some((s) => opTokens.has(s))) return true;
    return concept.synonyms.some((syn) => opTokens.has(syn));
  });
}

/**
 * Evaluates whether retrieved documentation and API hits are strong enough to ground an answer.
 *
 * @param {Array<{ score: number, matchedRatio: number }>} docHits
 * @param {Array<{ score: number, matchedRatio: number }>} apiHits
 * @returns {boolean}
 */
export function isGroundedRetrieval(docHits, apiHits) {
  const topDoc = docHits[0];
  if (topDoc && topDoc.score >= MIN_DOC_SCORE && topDoc.matchedRatio >= MIN_DOC_MATCHED_RATIO) {
    return true;
  }
  const topApi = apiHits[0];
  if (topApi && topApi.score >= MIN_API_SCORE && topApi.matchedRatio >= MIN_API_MATCHED_RATIO) {
    return true;
  }
  return false;
}

/**
 * Resolves an optional endpointContext payload to a verified customer OpenAPI operation.
 * Staff and internal endpoints are never present in the index and can never be resolved.
 *
 * @param {import('./index.mjs').DocsKnowledgeIndex} index
 * @param {{ operationId?: string, method?: string, path?: string, tag?: string } | null | undefined} endpointContext
 */
export function resolveEndpointContext(index, endpointContext) {
  if (!endpointContext) return null;
  if (endpointContext.operationId) {
    const byId = index.getApiOperation(endpointContext.operationId);
    if (byId) return byId;
  }
  if (endpointContext.path) {
    const byPath = index.findApiOperationByMethodAndPath(
      endpointContext.method,
      endpointContext.path
    );
    if (byPath) return byPath;
  }
  return null;
}

/**
 * Canonicalizes a citation URL for deduplication (normalized origin + trailing slash + hash).
 *
 * @param {string} rawUrl
 * @returns {string}
 */
export function canonicalizeCitationUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed, CANONICAL_DOCS_ORIGIN);
    let pathname = parsed.pathname.replace(/\/{2,}/g, '/');
    if (pathname !== '/' && !pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) {
      pathname = `${pathname}/`;
    }
    const origin = parsed.origin.toLowerCase();
    const hash = parsed.hash || '';
    return `${origin}${pathname}${parsed.search}${hash}`;
  } catch {
    return trimmed;
  }
}

/**
 * Merges two scored hit lists using normalized score comparison so a longer auxiliary query
 * never unfairly overrides a strong primary hit.
 *
 * @param {Array<Record<string, any>>} primaryHits
 * @param {Array<Record<string, any>>} secondaryHits
 * @param {number} [secondaryWeight]
 * @param {number} [limit]
 */
function mergeNormalizedDocHits(primaryHits, secondaryHits, secondaryWeight = 0.85, limit = 5) {
  const maxPrimary = primaryHits.reduce((m, h) => Math.max(m, Number(h.score) || 0), 0) || 1;
  const maxSecondary = secondaryHits.reduce((m, h) => Math.max(m, Number(h.score) || 0), 0) || 1;

  /** @type {Map<string, { hit: Record<string, any>, rank: number }>} */
  const merged = new Map();

  for (const hit of primaryHits) {
    const rank = (Number(hit.score) || 0) / maxPrimary;
    merged.set(hit.route, { hit, rank });
  }

  for (const hit of secondaryHits) {
    const rank = ((Number(hit.score) || 0) / maxSecondary) * secondaryWeight;
    const existing = merged.get(hit.route);
    if (!existing) {
      merged.set(hit.route, { hit, rank });
    } else if (rank > existing.rank) {
      // Preserve whichever hit had stronger grounding metrics while promoting rank
      const bestHit =
        (Number(hit.matchedRatio) || 0) > (Number(existing.hit.matchedRatio) || 0)
          ? hit
          : existing.hit;
      merged.set(hit.route, { hit: bestHit, rank });
    }
  }

  return Array.from(merged.values())
    .sort((a, b) => b.rank - a.rank)
    .slice(0, limit)
    .map((entry) => entry.hit);
}

/**
 * Builds deduplicated source citations from retrieved documentation and OpenAPI hits.
 * Emits up to 5 citations covering both top doc hits (up to 3) and matched API operations
 * (up to 2, plus any resolved endpoint) so API citations are never dropped when 3 doc hits exist.
 *
 * @param {Array<Record<string, unknown>>} docHits
 * @param {Array<Record<string, unknown>>} apiHits
 * @param {Record<string, unknown> | null} [resolvedEndpoint]
 * @returns {Array<{ id: string, title: string, url: string, section: string, excerpt: string }>}
 */
export function buildCitations(docHits, apiHits, resolvedEndpoint = null) {
  const citations = [];
  const seenKeys = new Set();

  const pushApiCitation = (op) => {
    if (citations.length >= MAX_CITATIONS) return;
    const url = String(op.referenceUrl || 'https://api.zcp.zsoftly.ca/v1/docs');
    const key = canonicalizeCitationUrl(url);
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);
    citations.push({
      id: `api-${citations.length + 1}`,
      title: `${op.method} ${op.path} (${op.service})`,
      url,
      section: 'API Reference',
      excerpt: String(op.summary || op.description || '').slice(0, 220),
    });
  };

  if (resolvedEndpoint) {
    pushApiCitation(resolvedEndpoint);
  }

  let docCount = 0;
  for (const hit of docHits) {
    if (docCount >= 3 || citations.length >= MAX_CITATIONS) break;
    const rawUrl = String(hit.url || hit.route || '').trim();
    if (!rawUrl) continue;
    const key = canonicalizeCitationUrl(rawUrl);
    if (!key || seenKeys.has(key)) continue;
    seenKeys.add(key);
    docCount += 1;
    citations.push({
      id: `doc-${citations.length + 1}`,
      title: String(hit.title || rawUrl),
      url: rawUrl,
      section: String(hit.section || 'Documentation'),
      excerpt: String(hit.excerpt || hit.description || '').slice(0, 220),
    });
  }

  let apiCount = 0;
  for (const op of apiHits) {
    if (apiCount >= 2 || citations.length >= MAX_CITATIONS) break;
    const beforeLen = citations.length;
    pushApiCitation(op);
    if (citations.length > beforeLen) {
      apiCount += 1;
    }
  }

  return citations;
}

/**
 * Builds 2-3 contextual follow-up questions in EN or Canadian FR from retrieved hits.
 *
 * @param {{
 *   lang: 'en' | 'fr',
 *   grounded: boolean,
 *   docHits: Array<Record<string, unknown>>,
 *   apiHits: Array<Record<string, unknown>>,
 *   resolvedEndpoint?: Record<string, unknown> | null,
 * }} params
 * @returns {string[]}
 */
export function buildFollowupQuestions({
  lang,
  grounded,
  docHits,
  apiHits,
  resolvedEndpoint = null,
}) {
  const isFr = lang === 'fr';
  if (!grounded) {
    return [];
  }

  /** @type {string[]} */
  const suggestions = [];
  const seen = new Set();
  const add = (q) => {
    const clean = q.trim();
    if (!clean || seen.has(clean.toLowerCase()) || suggestions.length >= 3) return;
    seen.add(clean.toLowerCase());
    suggestions.push(clean);
  };

  if (resolvedEndpoint) {
    const opLabel = `${resolvedEndpoint.method} ${resolvedEndpoint.path}`;
    const service = String(resolvedEndpoint.service || 'ZCP');
    add(
      isFr
        ? `Quelles permissions ou exigences MFA s’appliquent à ${opLabel} ?`
        : `What permissions or MFA requirements apply to ${opLabel}?`
    );
    add(
      isFr
        ? `Quels codes d’erreur dois-je gérer avec ${opLabel} ?`
        : `What error codes and parameters apply to ${opLabel}?`
    );
    if (docHits[0]) {
      add(
        isFr
          ? `Quelles étapes couvre le guide ${docHits[0].title} ?`
          : `What steps are covered in the ${docHits[0].title} guide?`
      );
    } else {
      add(
        isFr
          ? `Quelles autres opérations ${service} existent dans l’API ?`
          : `What other ${service} endpoints are available in the API?`
      );
    }
    return suggestions.slice(0, 3);
  }

  const primaryDoc = docHits[0];
  if (primaryDoc && Array.isArray(primaryDoc.doc?.headings)) {
    for (const heading of primaryDoc.doc.headings) {
      if (heading && heading !== primaryDoc.heading && heading !== primaryDoc.title) {
        add(
          isFr
            ? `Comment fonctionne « ${heading} » dans ${primaryDoc.title} ?`
            : `How does "${heading}" work in ${primaryDoc.title}?`
        );
        if (suggestions.length >= 1) break;
      }
    }
  }

  for (const hit of docHits.slice(1, 3)) {
    add(isFr ? `Comment configurer ${hit.title} ?` : `How does ${hit.title} work on ZCP?`);
  }

  if (apiHits[0]) {
    const op = apiHits[0];
    add(
      isFr
        ? `Quelle authentification est requise pour ${op.method} ${op.path} ?`
        : `What authentication does ${op.method} ${op.path} require?`
    );
  }

  return suggestions.slice(0, 3);
}

/**
 * Executes a Zstra ask request, invoking `emit(eventName, payload)` for each SSE event.
 *
 * @param {{
 *   index: import('./index.mjs').DocsKnowledgeIndex,
 *   provider: ReturnType<import('./providers.mjs').createProvider>,
 *   budgetGuard: import('./governance.mjs').DailyBudgetGuard,
 *   request: {
 *     question: string,
 *     pagePath: string,
 *     lang: 'en' | 'fr',
 *     version: 'current' | 'v1',
 *     history: Array<{ role: 'user' | 'assistant', content: string }>,
 *     endpointContext?: { operationId?: string, method?: string, path?: string, tag?: string } | null,
 *   },
 *   emit: (event: string, data: Record<string, unknown>) => void,
 *   signal?: AbortSignal,
 * }} options
 */
export async function runZstraAsk({ index, provider, budgetGuard, request, emit, signal }) {
  const requestId = `zstra_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`;
  const { question, pagePath, lang, version, history, endpointContext = null } = request;

  const resolvedEndpoint = version === 'v1' ? null : resolveEndpointContext(index, endpointContext);

  emit('start', {
    requestId,
    provider: provider.name,
    mode: provider.mode,
    llmConnected: Boolean(provider.llmConnected),
    lang,
    version,
    ...(resolvedEndpoint
      ? {
          endpoint: {
            operationId: resolvedEndpoint.operationId,
            method: resolvedEndpoint.method,
            path: resolvedEndpoint.path,
            service: resolvedEndpoint.service,
          },
        }
      : {}),
  });

  // Blend prior turn context when the user asks a short/referential follow-up question
  const contextual = buildContextualQuery(question, history);
  const effectiveQuestion = contextual.usedHistory ? contextual.query : question;

  const primaryDocHits = index.searchDocs({
    query: question,
    lang,
    version,
    pagePath,
    limit: 5,
  });

  let docHits = primaryDocHits;
  if (contextual.usedHistory) {
    const historyDocHits = index.searchDocs({
      query: effectiveQuestion,
      lang,
      version,
      pagePath,
      limit: 5,
    });
    // When the standalone follow-up had weak/no hits, promote history-contextualized hits
    const primaryStrong =
      primaryDocHits[0] &&
      primaryDocHits[0].score >= MIN_DOC_SCORE &&
      primaryDocHits[0].matchedRatio >= 0.5;
    docHits = primaryStrong
      ? mergeNormalizedDocHits(primaryDocHits, historyDocHits, 0.9, 5)
      : mergeNormalizedDocHits(historyDocHits, primaryDocHits, 0.85, 5);
  }

  // Boost documentation retrieval with endpoint tag and summary terms when endpointContext is present
  if (resolvedEndpoint || endpointContext?.tag) {
    const docQueryParts = [effectiveQuestion];
    if (resolvedEndpoint) {
      docQueryParts.push(
        resolvedEndpoint.service,
        ...(resolvedEndpoint.tags || []),
        resolvedEndpoint.summary
      );
    } else if (endpointContext?.tag) {
      docQueryParts.push(endpointContext.tag);
    }

    const contextDocHits = index.searchDocs({
      query: docQueryParts.filter(Boolean).join(' '),
      lang,
      version,
      pagePath,
      limit: 5,
    });
    docHits = mergeNormalizedDocHits(docHits, contextDocHits, 0.85, 5);
  }

  // Strict API endpoint relevance gating: only look up API operations when Scalar passed
  // an explicit endpointContext OR the question (or contextual follow-up) explicitly signals API intent.
  const shouldLookupApi =
    version !== 'v1' &&
    (Boolean(resolvedEndpoint) ||
      isApiIntentQuery(question) ||
      (contextual.usedHistory && isApiIntentQuery(effectiveQuestion)));

  const searchedApiHits = shouldLookupApi
    ? index.searchApiOperations({
        query: effectiveQuestion,
        service: endpointContext?.tag && !resolvedEndpoint ? endpointContext.tag : undefined,
        limit: 3,
      })
    : [];

  const apiHits = [];
  if (resolvedEndpoint) {
    apiHits.push({
      ...resolvedEndpoint,
      score: 100,
      matchedRatio: 1,
      exactMatch: true,
    });
  }
  for (const op of searchedApiHits) {
    if (resolvedEndpoint && op.operationId === resolvedEndpoint.operationId) continue;
    if (
      op.score >= MIN_API_SCORE &&
      op.matchedRatio >= MIN_API_MATCHED_RATIO &&
      apiOpMatchesQuerySubject(op, effectiveQuestion)
    ) {
      apiHits.push(op);
    }
  }

  const grounded = Boolean(resolvedEndpoint) || isGroundedRetrieval(docHits, apiHits);
  const relevantDocHits = grounded
    ? docHits.filter((hit) =>
        resolvedEndpoint
          ? hit.score >= MIN_DOC_SCORE * 0.5 && hit.matchedRatio >= 0.15
          : hit.score >= MIN_DOC_SCORE * 0.65 && hit.matchedRatio >= 0.25
      )
    : [];
  const relevantApiHits = grounded ? apiHits.slice(0, 3) : [];

  const citations = grounded
    ? buildCitations(relevantDocHits, relevantApiHits, resolvedEndpoint)
    : [];
  for (const citation of citations) {
    emit('citation', citation);
  }

  let usage = { inputTokens: 0, outputTokens: 0, metered: true };

  try {
    for await (const chunk of provider.streamAnswer(
      {
        question,
        lang,
        version,
        pagePath,
        grounded,
        docHits: relevantDocHits,
        apiHits: relevantApiHits,
        resolvedEndpoint,
        history,
      },
      signal
    )) {
      if (signal?.aborted) return;
      if (chunk.type === 'delta' && chunk.text) {
        emit('delta', { text: chunk.text });
      } else if (chunk.type === 'usage' && chunk.usage) {
        usage = chunk.usage;
      }
    }
  } catch (err) {
    if (signal?.aborted) return;
    const code = err instanceof ProviderRequestError ? err.code : 'provider_error';
    const message =
      err instanceof ProviderRequestError
        ? err.message
        : lang === 'fr'
          ? 'Le fournisseur IA a rencontré une erreur. Réessayez plus tard.'
          : 'The AI provider encountered an error. Please try again later.';
    emit('error', { code, message });
    return;
  }

  const accounting = budgetGuard.record(provider.name, usage);

  const followups = buildFollowupQuestions({
    lang,
    grounded,
    docHits: relevantDocHits,
    apiHits: relevantApiHits,
    resolvedEndpoint,
  });
  emit('followups', { questions: followups });

  emit('done', {
    requestId,
    grounded,
    usage: {
      inputTokens: usage.inputTokens || 0,
      outputTokens: usage.outputTokens || 0,
      costUsd: Number(accounting.costUsd.toFixed(6)),
    },
  });
}
