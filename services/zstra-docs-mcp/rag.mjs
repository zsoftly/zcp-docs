/**
 * Retrieval-augmented generation orchestrator for Zstra.
 *
 * Combines BM25 documentation retrieval, customer OpenAPI lookup, endpoint-context
 * resolution, strict API relevance gating, grounding threshold verification, citation
 * formatting, contextual follow-up suggestions, and synthesis through the configured provider.
 */

import crypto from 'node:crypto';
import { tokenize } from './index.mjs';
import { ProviderRequestError } from './providers.mjs';

const MIN_DOC_SCORE = 1.0;
const MIN_DOC_MATCHED_RATIO = 0.33;
const MIN_API_SCORE = 2.2;
const MIN_API_MATCHED_RATIO = 0.5;

const API_INTENT_PATTERN =
  /\b(?:api|apis|endpoint|endpoints|route|routes|rest|openapi|swagger|curl|sdk|sdks|http|https|get|post|put|patch|delete|token|tokens|pat|zcp_pat|bearer|auth|authenticate|authentication|header|headers|webhook|status\s+code|rate\s+limit|pagination|operationid|\/v1\/|jeton|jetons|point\s+de\s+terminaison|points\s+de\s+terminaison|authentifier|authentification|en-t[eê]te|requ[eê]te|requ[eê]tes)\b/i;

const GENERIC_API_TERMS = new Set([
  'api',
  'apis',
  'endpoint',
  'endpoints',
  'route',
  'routes',
  'rest',
  'openapi',
  'curl',
  'sdk',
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
  'create',
  'update',
  'requete',
  'requetes',
]);

/**
 * Checks whether the user query explicitly asks about API operations, tokens, curl, SDKs, or HTTP routes.
 *
 * @param {string} question
 * @returns {boolean}
 */
export function isApiIntentQuery(question) {
  if (typeof question !== 'string' || !question.trim()) return false;
  return API_INTENT_PATTERN.test(question);
}

function apiOpMatchesQuerySubject(op, question) {
  const lowerQ = question.toLowerCase();
  if (
    lowerQ.includes(String(op.operationId || '').toLowerCase()) ||
    lowerQ.includes(String(op.path || '').toLowerCase())
  ) {
    return true;
  }

  const subjectTokens = Array.from(
    new Set(tokenize(question).filter((t) => t.length >= 3 && !GENERIC_API_TERMS.has(t)))
  );
  if (subjectTokens.length === 0) return true;

  const opTokens = new Set(
    tokenize(
      `${op.operationId} ${op.service} ${op.path} ${op.summary} ${(op.tags || []).join(' ')}`
    )
  );
  return subjectTokens.some((token) => opTokens.has(token));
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
 * Builds deduplicated source citations from retrieved documentation and OpenAPI hits.
 *
 * @param {Array<Record<string, unknown>>} docHits
 * @param {Array<Record<string, unknown>>} apiHits
 * @param {Record<string, unknown> | null} [resolvedEndpoint]
 * @returns {Array<{ id: string, title: string, url: string, section: string, excerpt: string }>}
 */
export function buildCitations(docHits, apiHits, resolvedEndpoint = null) {
  const citations = [];
  const seenUrls = new Set();

  const pushApiCitation = (op) => {
    const url = String(op.referenceUrl || 'https://api.zcp.zsoftly.ca/v1/docs');
    if (seenUrls.has(url)) return;
    seenUrls.add(url);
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

  for (const hit of docHits.slice(0, 3)) {
    const url = String(hit.url || hit.route || '');
    if (!url || seenUrls.has(url)) continue;
    seenUrls.add(url);
    citations.push({
      id: `doc-${citations.length + 1}`,
      title: String(hit.title || url),
      url,
      section: String(hit.section || 'Documentation'),
      excerpt: String(hit.excerpt || hit.description || '').slice(0, 220),
    });
  }

  for (const op of apiHits.slice(0, 2)) {
    if (citations.length >= 3) break;
    pushApiCitation(op);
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

  // Boost documentation retrieval with endpoint tag and summary terms when endpointContext is present
  const docQueryParts = [question];
  if (resolvedEndpoint) {
    docQueryParts.push(
      resolvedEndpoint.service,
      ...(resolvedEndpoint.tags || []),
      resolvedEndpoint.summary
    );
  } else if (endpointContext?.tag) {
    docQueryParts.push(endpointContext.tag);
  }

  const primaryDocHits = index.searchDocs({
    query: question,
    lang,
    version,
    pagePath,
    limit: 5,
  });

  let docHits = primaryDocHits;
  if (resolvedEndpoint || endpointContext?.tag) {
    const contextDocHits = index.searchDocs({
      query: docQueryParts.filter(Boolean).join(' '),
      lang,
      version,
      pagePath,
      limit: 5,
    });
    const merged = new Map();
    for (const hit of primaryDocHits) {
      merged.set(hit.route, hit);
    }
    for (const hit of contextDocHits) {
      const existing = merged.get(hit.route);
      if (!existing || hit.score > existing.score) {
        merged.set(hit.route, hit);
      }
    }
    docHits = Array.from(merged.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }

  // Strict API endpoint relevance gating: only look up API operations when Scalar passed
  // an explicit endpointContext OR the question explicitly asks about API/endpoints/tokens/curl/SDK.
  const shouldLookupApi =
    version !== 'v1' && (Boolean(resolvedEndpoint) || isApiIntentQuery(question));

  const searchedApiHits = shouldLookupApi
    ? index.searchApiOperations({
        query: question,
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
      apiOpMatchesQuerySubject(op, question)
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
