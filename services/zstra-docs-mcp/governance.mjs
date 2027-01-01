/**
 * Input limits, per-IP sliding-window rate limiting, daily USD budget guard,
 * and fail-closed unmetered circuit breaker for external LLM providers.
 */

export const MAX_QUESTION_LENGTH = 2000;
export const MAX_HISTORY_TURNS = 6;
export const MAX_FEEDBACK_COMMENT_LENGTH = 500;
export const MAX_BODY_BYTES = 32768;

const ALLOWED_HTTP_METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);
const MAX_OPERATION_ID_LENGTH = 200;
const MAX_ENDPOINT_PATH_LENGTH = 256;
const MAX_ENDPOINT_TAG_LENGTH = 100;

const ONE_MINUTE_MS = 60_000;
const ONE_HOUR_MS = 3_600_000;
const MAX_TRACKED_IPS = 10_000;

/**
 * Sliding-window per-IP rate limiter enforcing both per-minute and per-hour ceilings.
 */
export class SlidingWindowRateLimiter {
  /**
   * @param {{ rpmLimit?: number, rphLimit?: number }} [options]
   */
  constructor(options = {}) {
    this.rpmLimit = normalizePositiveInt(options.rpmLimit, 15);
    this.rphLimit = normalizePositiveInt(options.rphLimit, 120);
    /** @type {Map<string, number[]>} */
    this.buckets = new Map();
  }

  /**
   * Checks and records a request for the given client key.
   *
   * @param {string} key
   * @param {number} [now]
   * @returns {{ allowed: boolean, retryAfterSeconds: number, remainingMinute: number, remainingHour: number }}
   */
  consume(key, now = Date.now()) {
    const clientKey = key || 'unknown';
    const hourCutoff = now - ONE_HOUR_MS;
    const minuteCutoff = now - ONE_MINUTE_MS;

    let timestamps = this.buckets.get(clientKey);
    if (timestamps) {
      timestamps = timestamps.filter((ts) => ts > hourCutoff);
    } else {
      if (this.buckets.size >= MAX_TRACKED_IPS) {
        this.prune(hourCutoff);
      }
      timestamps = [];
    }

    const minuteEvents = timestamps.filter((ts) => ts > minuteCutoff);
    if (minuteEvents.length >= this.rpmLimit) {
      const oldestInMinute = minuteEvents[0];
      const retryAfterMs = Math.max(1000, oldestInMinute + ONE_MINUTE_MS - now);
      this.buckets.set(clientKey, timestamps);
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
        remainingMinute: 0,
        remainingHour: Math.max(0, this.rphLimit - timestamps.length),
      };
    }

    if (timestamps.length >= this.rphLimit) {
      const oldestInHour = timestamps[0];
      const retryAfterMs = Math.max(1000, oldestInHour + ONE_HOUR_MS - now);
      this.buckets.set(clientKey, timestamps);
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
        remainingMinute: Math.max(0, this.rpmLimit - minuteEvents.length),
        remainingHour: 0,
      };
    }

    timestamps.push(now);
    this.buckets.set(clientKey, timestamps);
    return {
      allowed: true,
      retryAfterSeconds: 0,
      remainingMinute: Math.max(0, this.rpmLimit - (minuteEvents.length + 1)),
      remainingHour: Math.max(0, this.rphLimit - timestamps.length),
    };
  }

  /**
   * Removes expired entries to keep memory bounded.
   *
   * @param {number} hourCutoff
   */
  prune(hourCutoff) {
    for (const [key, timestamps] of this.buckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > hourCutoff);
      if (fresh.length === 0) {
        this.buckets.delete(key);
      } else {
        this.buckets.set(key, fresh);
      }
    }
    if (this.buckets.size >= MAX_TRACKED_IPS) {
      const firstKey = this.buckets.keys().next().value;
      if (firstKey !== undefined) this.buckets.delete(firstKey);
    }
  }
}

/**
 * Daily USD budget guard with fail-closed unmetered circuit breaker for external providers.
 */
export class DailyBudgetGuard {
  /**
   * @param {{
   *   dailyBudgetUsd?: number,
   *   inputCostPerMillion?: number,
   *   outputCostPerMillion?: number,
   *   maxUnmeteredBeforeTrip?: number,
   * }} [options]
   */
  constructor(options = {}) {
    this.dailyBudgetUsd = normalizeNonNegativeFloat(options.dailyBudgetUsd, 5.0);
    this.inputCostPerMillion = normalizeNonNegativeFloat(options.inputCostPerMillion, 0.5);
    this.outputCostPerMillion = normalizeNonNegativeFloat(options.outputCostPerMillion, 1.5);
    this.maxUnmeteredBeforeTrip = normalizePositiveInt(options.maxUnmeteredBeforeTrip, 1);

    this.currentDay = utcDateKey();
    this.spentUsd = 0;
    this.unmeteredCount = 0;
    this.circuitOpen = false;
  }

  /**
   * Resets counters when the UTC day rolls over.
   *
   * @param {number} [now]
   */
  rolloverIfNeeded(now = Date.now()) {
    const day = utcDateKey(now);
    if (day !== this.currentDay) {
      this.currentDay = day;
      this.spentUsd = 0;
      this.unmeteredCount = 0;
      this.circuitOpen = false;
    }
  }

  /**
   * Checks whether a request for the given provider is permitted under budget and breaker rules.
   *
   * @param {string} providerName
   * @param {number} [now]
   * @returns {{ allowed: boolean, code?: string, message?: string }}
   */
  check(providerName, now = Date.now()) {
    if (providerName === 'retrieval' || providerName === 'grounded') {
      return { allowed: true };
    }
    this.rolloverIfNeeded(now);

    if (this.circuitOpen) {
      return {
        allowed: false,
        code: 'budget_circuit_open',
        message: 'External AI provider paused because usage metering was unavailable.',
      };
    }

    if (this.dailyBudgetUsd <= 0 || this.spentUsd >= this.dailyBudgetUsd) {
      return {
        allowed: false,
        code: 'daily_budget_exceeded',
        message: 'Daily AI assistant budget cap reached. Try again tomorrow.',
      };
    }

    return { allowed: true };
  }

  /**
   * Records provider usage. If an external provider returns no token usage accounting,
   * trips the fail-closed unmetered circuit breaker.
   *
   * @param {string} providerName
   * @param {{ inputTokens?: number, outputTokens?: number, metered?: boolean }} [usage]
   * @param {number} [now]
   * @returns {{ costUsd: number, totalSpentUsd: number, circuitOpen: boolean }}
   */
  record(providerName, usage = {}, now = Date.now()) {
    if (providerName === 'retrieval' || providerName === 'grounded') {
      return { costUsd: 0, totalSpentUsd: this.spentUsd, circuitOpen: false };
    }
    this.rolloverIfNeeded(now);

    const hasTokens =
      typeof usage.inputTokens === 'number' &&
      Number.isFinite(usage.inputTokens) &&
      typeof usage.outputTokens === 'number' &&
      Number.isFinite(usage.outputTokens) &&
      (usage.inputTokens > 0 || usage.outputTokens > 0);
    const metered = usage.metered !== false && hasTokens;

    if (!metered) {
      this.unmeteredCount += 1;
      if (this.unmeteredCount >= this.maxUnmeteredBeforeTrip) {
        this.circuitOpen = true;
      }
      return { costUsd: 0, totalSpentUsd: this.spentUsd, circuitOpen: this.circuitOpen };
    }

    this.unmeteredCount = 0;
    const costUsd =
      (usage.inputTokens / 1_000_000) * this.inputCostPerMillion +
      (usage.outputTokens / 1_000_000) * this.outputCostPerMillion;
    this.spentUsd += costUsd;
    return { costUsd, totalSpentUsd: this.spentUsd, circuitOpen: this.circuitOpen };
  }
}

/**
 * Validates and normalizes an `/api/zstra/ask` request payload.
 *
 * @param {unknown} raw
 * @returns {{
 *   ok: true,
 *   value: {
 *     question: string,
 *     pagePath: string,
 *     lang: 'en' | 'fr',
 *     version: 'current' | 'v1',
 *     history: Array<{ role: 'user' | 'assistant', content: string }>,
 *     endpointContext: { operationId?: string, method?: string, path?: string, tag?: string } | null,
 *   },
 * } | { ok: false, status: number, code: string, message: string }}
 */
export function validateAskPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      status: 400,
      code: 'invalid_request',
      message: 'Request body must be a JSON object.',
    };
  }

  const body = /** @type {Record<string, unknown>} */ (raw);
  if (typeof body.question !== 'string') {
    return {
      ok: false,
      status: 400,
      code: 'invalid_question',
      message: 'Field "question" must be a non-empty string.',
    };
  }

  const question = body.question.trim();
  if (question.length === 0) {
    return {
      ok: false,
      status: 400,
      code: 'empty_question',
      message: 'Field "question" cannot be empty.',
    };
  }
  if (question.length > MAX_QUESTION_LENGTH) {
    return {
      ok: false,
      status: 400,
      code: 'question_too_long',
      message: `Question exceeds the ${MAX_QUESTION_LENGTH}-character limit.`,
    };
  }

  const pagePath =
    typeof body.pagePath === 'string' && body.pagePath.length <= 512 ? body.pagePath.trim() : '';

  const lang =
    body.lang === 'fr' || (body.lang !== 'en' && pagePath.startsWith('/fr/')) ? 'fr' : 'en';

  const version =
    body.version === 'v1' ||
    (body.version !== 'current' && (pagePath.startsWith('/v1/') || pagePath.startsWith('/fr/v1/')))
      ? 'v1'
      : 'current';

  /** @type {Array<{ role: 'user' | 'assistant', content: string }>} */
  const history = [];
  if (body.history !== undefined) {
    if (!Array.isArray(body.history)) {
      return {
        ok: false,
        status: 400,
        code: 'invalid_history',
        message: 'Field "history" must be an array.',
      };
    }
    if (body.history.length > MAX_HISTORY_TURNS) {
      return {
        ok: false,
        status: 400,
        code: 'history_too_long',
        message: `Conversation history exceeds the ${MAX_HISTORY_TURNS}-turn limit.`,
      };
    }
    for (const item of body.history) {
      if (
        !item ||
        typeof item !== 'object' ||
        (item.role !== 'user' && item.role !== 'assistant') ||
        typeof item.content !== 'string'
      ) {
        return {
          ok: false,
          status: 400,
          code: 'invalid_history_turn',
          message: 'Each history turn must contain role ("user" | "assistant") and string content.',
        };
      }
      const trimmed = item.content.trim();
      if (trimmed.length > MAX_QUESTION_LENGTH) {
        return {
          ok: false,
          status: 400,
          code: 'history_turn_too_long',
          message: `History turn content exceeds the ${MAX_QUESTION_LENGTH}-character limit.`,
        };
      }
      if (trimmed.length > 0) {
        history.push({ role: item.role, content: trimmed });
      }
    }
  }

  const endpointContextResult = validateEndpointContext(body.endpointContext);
  if (!endpointContextResult.ok) {
    return endpointContextResult;
  }

  return {
    ok: true,
    value: {
      question,
      pagePath,
      lang,
      version,
      history,
      endpointContext: endpointContextResult.value,
    },
  };
}

/**
 * Validates optional endpointContext sent from the standalone API Reference explorer.
 *
 * @param {unknown} raw
 * @returns {{ ok: true, value: { operationId?: string, method?: string, path?: string, tag?: string } | null } | { ok: false, status: number, code: string, message: string }}
 */
function validateEndpointContext(raw) {
  if (raw === undefined || raw === null) {
    return { ok: true, value: null };
  }
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      status: 400,
      code: 'invalid_endpoint_context',
      message: 'Field "endpointContext" must be a JSON object.',
    };
  }

  const obj = /** @type {Record<string, unknown>} */ (raw);
  /** @type {{ operationId?: string, method?: string, path?: string, tag?: string }} */
  const normalized = {};

  if (obj.operationId !== undefined && obj.operationId !== null) {
    if (typeof obj.operationId !== 'string') {
      return {
        ok: false,
        status: 400,
        code: 'invalid_endpoint_context',
        message: 'Field "endpointContext.operationId" must be a string.',
      };
    }
    const operationId = obj.operationId.trim();
    if (operationId.length > MAX_OPERATION_ID_LENGTH) {
      return {
        ok: false,
        status: 400,
        code: 'invalid_endpoint_context',
        message: `Field "endpointContext.operationId" exceeds ${MAX_OPERATION_ID_LENGTH} characters.`,
      };
    }
    if (operationId) normalized.operationId = operationId;
  }

  if (obj.method !== undefined && obj.method !== null) {
    if (typeof obj.method !== 'string') {
      return {
        ok: false,
        status: 400,
        code: 'invalid_endpoint_context',
        message: 'Field "endpointContext.method" must be a string.',
      };
    }
    const method = obj.method.trim().toUpperCase();
    if (method) {
      if (!ALLOWED_HTTP_METHODS.has(method)) {
        return {
          ok: false,
          status: 400,
          code: 'invalid_endpoint_context',
          message: 'Field "endpointContext.method" must be a valid HTTP method.',
        };
      }
      normalized.method = method;
    }
  }

  if (obj.path !== undefined && obj.path !== null) {
    if (typeof obj.path !== 'string') {
      return {
        ok: false,
        status: 400,
        code: 'invalid_endpoint_context',
        message: 'Field "endpointContext.path" must be a string.',
      };
    }
    const apiPath = obj.path.trim();
    if (apiPath) {
      if (!apiPath.startsWith('/') || apiPath.length > MAX_ENDPOINT_PATH_LENGTH) {
        return {
          ok: false,
          status: 400,
          code: 'invalid_endpoint_context',
          message: `Field "endpointContext.path" must start with "/" and be at most ${MAX_ENDPOINT_PATH_LENGTH} characters.`,
        };
      }
      normalized.path = apiPath;
    }
  }

  if (obj.tag !== undefined && obj.tag !== null) {
    if (typeof obj.tag !== 'string') {
      return {
        ok: false,
        status: 400,
        code: 'invalid_endpoint_context',
        message: 'Field "endpointContext.tag" must be a string.',
      };
    }
    const tag = obj.tag.trim();
    if (tag.length > MAX_ENDPOINT_TAG_LENGTH) {
      return {
        ok: false,
        status: 400,
        code: 'invalid_endpoint_context',
        message: `Field "endpointContext.tag" exceeds ${MAX_ENDPOINT_TAG_LENGTH} characters.`,
      };
    }
    if (tag) normalized.tag = tag;
  }

  return {
    ok: true,
    value: Object.keys(normalized).length > 0 ? normalized : null,
  };
}

/**
 * Validates an `/api/zstra/feedback` request payload.
 *
 * @param {unknown} raw
 * @returns {{ ok: true, value: { path: string, lang: 'en' | 'fr', helpful: boolean, comment: string } } | { ok: false, status: number, code: string, message: string }}
 */
export function validateFeedbackPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      status: 400,
      code: 'invalid_request',
      message: 'Request body must be a JSON object.',
    };
  }
  const body = /** @type {Record<string, unknown>} */ (raw);
  if (
    typeof body.path !== 'string' ||
    !body.path.trim().startsWith('/') ||
    body.path.length > 512
  ) {
    return {
      ok: false,
      status: 400,
      code: 'invalid_path',
      message: 'Field "path" must be a valid documentation path starting with "/".',
    };
  }
  if (body.lang !== 'en' && body.lang !== 'fr') {
    return {
      ok: false,
      status: 400,
      code: 'invalid_lang',
      message: 'Field "lang" must be "en" or "fr".',
    };
  }
  if (typeof body.helpful !== 'boolean') {
    return {
      ok: false,
      status: 400,
      code: 'invalid_helpful',
      message: 'Field "helpful" must be a boolean.',
    };
  }
  let comment = '';
  if (body.comment !== undefined && body.comment !== null) {
    if (typeof body.comment !== 'string') {
      return {
        ok: false,
        status: 400,
        code: 'invalid_comment',
        message: 'Field "comment" must be a string.',
      };
    }
    comment = body.comment.trim();
    if (comment.length > MAX_FEEDBACK_COMMENT_LENGTH) {
      return {
        ok: false,
        status: 400,
        code: 'comment_too_long',
        message: `Field "comment" exceeds the ${MAX_FEEDBACK_COMMENT_LENGTH}-character limit.`,
      };
    }
  }
  return {
    ok: true,
    value: {
      path: body.path.trim(),
      lang: body.lang,
      helpful: body.helpful,
      comment,
    },
  };
}

/**
 * Extracts a client identifier from the HTTP request for rate limiting.
 *
 * @param {import('node:http').IncomingMessage} req
 * @returns {string}
 */
export function extractClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    const first = forwarded.split(',')[0].trim();
    if (first) return first;
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || '127.0.0.1';
}

function utcDateKey(now = Date.now()) {
  return new Date(now).toISOString().slice(0, 10);
}

function normalizePositiveInt(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function normalizeNonNegativeFloat(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}
