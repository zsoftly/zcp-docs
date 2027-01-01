/**
 * Hardened zero-dependency Node 22 HTTP server for Zstra Docs Assistant + Read-Only Docs MCP.
 *
 * Designed to run as a non-root (65532:65532), read-only rootfs sidecar bound to 127.0.0.1:8081
 * behind Caddy on docs.zcp.zsoftly.ca. Zero cookies, zero persistent anonymous user storage.
 */

import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { loadIndexFromDisk } from './index.mjs';
import { createProvider } from './providers.mjs';
import { runZstraAsk } from './rag.mjs';
import { getMcpDiscoveryMetadata, handleMcpJsonRpc } from './mcp.mjs';
import {
  detectSensitiveConversation,
  detectSensitiveInput,
  maskFreeText,
  sensitiveRefusalMessage,
} from './privacy.mjs';
import {
  DailyBudgetGuard,
  MAX_BODY_BYTES,
  SlidingWindowRateLimiter,
  extractClientIp,
  validateAskPayload,
  validateFeedbackPayload,
} from './governance.mjs';

const BASE_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

export const ALLOWED_CORS_ORIGINS = new Set([
  'https://docs.zcp.zsoftly.ca',
  'https://dev-docs.zcp.zsoftly.ca',
  'https://stg-docs.zcp.zsoftly.ca',
  'https://api.zcp.zsoftly.ca',
  'https://dev-api.zcp.zsoftly.ca',
  'https://qa-api.zcp.zsoftly.ca',
  'https://console.zcp.zsoftly.ca',
  'https://dev-console.zcp.zsoftly.ca',
  'https://qa-console.zcp.zsoftly.ca',
  'https://cloud.zcp.zsoftly.ca',
]);

/**
 * Checks whether an Origin header matches a verified ZSoftly host or local preview host.
 *
 * @param {string | undefined} rawOrigin
 * @returns {boolean}
 */
export function isAllowedCorsOrigin(rawOrigin) {
  if (typeof rawOrigin !== 'string' || !rawOrigin.trim()) return false;
  const origin = rawOrigin.trim();
  if (ALLOWED_CORS_ORIGINS.has(origin)) return true;

  let parsed;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }

  if (
    parsed.protocol === 'http:' &&
    (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost') &&
    !parsed.username &&
    !parsed.password &&
    parsed.pathname === '/' &&
    !parsed.search &&
    !parsed.hash &&
    parsed.origin === origin
  ) {
    return true;
  }

  return false;
}

/**
 * Builds strict CORS headers for `/api/zstra/*` routes.
 * Never emits `*` wildcard; omits `Access-Control-Allow-Origin` for disallowed origins.
 *
 * @param {import('node:http').IncomingMessage} req
 * @returns {Record<string, string>}
 */
function buildCorsHeaders(req) {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
  if (isAllowedCorsOrigin(origin)) {
    return {
      Vary: 'Origin',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
  }
  return {
    Vary: 'Origin',
  };
}

/**
 * Creates the Zstra + Read-Only Docs MCP HTTP server.
 *
 * @param {{
 *   index?: import('./index.mjs').DocsKnowledgeIndex,
 *   provider?: ReturnType<typeof createProvider>,
 *   rateLimiter?: SlidingWindowRateLimiter,
 *   mcpRateLimiter?: SlidingWindowRateLimiter,
 *   budgetGuard?: DailyBudgetGuard,
 *   auditLog?: (line: string) => void,
 * }} [options]
 */
export function createAppServer(options = {}) {
  const index = options.index || loadIndexFromDisk();
  const provider = options.provider || createProvider();
  const rateLimiter =
    options.rateLimiter ||
    new SlidingWindowRateLimiter({
      rpmLimit: Number(process.env.ZSTRA_RPM_LIMIT || 15),
      rphLimit: Number(process.env.ZSTRA_RPH_LIMIT || 120),
    });
  const mcpRateLimiter =
    options.mcpRateLimiter ||
    new SlidingWindowRateLimiter({
      rpmLimit: Number(process.env.ZSTRA_MCP_RPM_LIMIT || 60),
      rphLimit: Number(process.env.ZSTRA_MCP_RPH_LIMIT || 600),
    });
  const budgetGuard =
    options.budgetGuard ||
    new DailyBudgetGuard({
      dailyBudgetUsd: Number(process.env.ZSTRA_DAILY_BUDGET_USD ?? 5.0),
    });
  const auditLog = options.auditLog || ((line) => process.stdout.write(`${line}\n`));

  const server = http.createServer(async (req, res) => {
    const method = (req.method || 'GET').toUpperCase();
    const pathname = parsePathname(req.url || '/');
    const isZstraApi = pathname.startsWith('/api/zstra/');
    const corsHeaders = isZstraApi ? buildCorsHeaders(req) : {};

    try {
      if (isZstraApi && method === 'OPTIONS') {
        res.writeHead(204, {
          ...BASE_SECURITY_HEADERS,
          ...corsHeaders,
          'Cache-Control': 'no-store',
        });
        res.end();
        return;
      }

      if (pathname === '/healthz') {
        if (method !== 'GET' && method !== 'HEAD') {
          return sendJson(res, 405, { code: 'method_not_allowed', message: 'Use GET.' });
        }
        return sendJson(res, 200, {
          status: 'ok',
          docsLoaded: index.docs.length,
          apiOpsLoaded: index.apiOperations.length,
          provider: provider.name,
          mode: provider.mode,
          llmConnected: Boolean(provider.llmConnected),
        });
      }

      if (pathname === '/api/zstra/status') {
        if (method !== 'GET') {
          return sendJson(
            res,
            405,
            { code: 'method_not_allowed', message: 'Use GET.' },
            corsHeaders
          );
        }
        return sendJson(
          res,
          200,
          {
            name: 'Zstra',
            enabled: true,
            mode: provider.mode,
            llmConnected: Boolean(provider.llmConnected),
            provider: provider.name,
            languages: ['en', 'fr'],
            mcpEndpoint: '/mcp',
            notice: provider.llmConnected
              ? 'Answers come from verified ZCP documentation. Do not paste API tokens, passwords, or private keys.'
              : 'Grounded documentation lookup (no AI model connected). Do not paste secrets.',
          },
          corsHeaders
        );
      }

      if (pathname === '/api/zstra/feedback') {
        if (method !== 'POST') {
          return sendJson(
            res,
            405,
            { code: 'method_not_allowed', message: 'Use POST.' },
            corsHeaders
          );
        }
        const limit = rateLimiter.consume(`fb:${extractClientIp(req)}`);
        if (!limit.allowed) {
          return sendJson(
            res,
            429,
            {
              code: 'rate_limited',
              message: 'Too many requests. Please wait before trying again.',
            },
            { ...corsHeaders, 'Retry-After': String(limit.retryAfterSeconds) }
          );
        }

        const parsedBody = await readJsonBody(req);
        if (!parsedBody.ok) {
          return sendJson(
            res,
            parsedBody.status,
            {
              code: parsedBody.code,
              message: parsedBody.message,
            },
            corsHeaders
          );
        }

        const validated = validateFeedbackPayload(parsedBody.value);
        if (!validated.ok) {
          return sendJson(
            res,
            validated.status,
            {
              code: validated.code,
              message: validated.message,
            },
            corsHeaders
          );
        }

        const { path: docPath, lang, helpful, comment } = validated.value;
        const secretCheck = detectSensitiveInput(comment);
        if (secretCheck.blocked) {
          return sendJson(
            res,
            422,
            {
              code: 'sensitive_content',
              message: sensitiveRefusalMessage(lang),
            },
            corsHeaders
          );
        }

        // Emit structured JSON audit line to stdout with zero PII (no IP, no user-agent, masked comment)
        const auditRecord = {
          ts: new Date().toISOString(),
          event: 'zstra_feedback',
          path: docPath,
          lang,
          helpful,
          hasComment: comment.length > 0,
          commentLength: comment.length,
          ...(comment.length > 0 ? { comment: maskFreeText(comment) } : {}),
        };
        auditLog(JSON.stringify(auditRecord));

        return sendJson(res, 200, { ok: true }, corsHeaders);
      }

      if (pathname === '/api/zstra/ask') {
        if (method !== 'POST') {
          return sendJson(
            res,
            405,
            { code: 'method_not_allowed', message: 'Use POST.' },
            corsHeaders
          );
        }

        const limit = rateLimiter.consume(`ask:${extractClientIp(req)}`);
        if (!limit.allowed) {
          return sendJson(
            res,
            429,
            {
              code: 'rate_limited',
              message: 'Too many requests. Please wait before asking again.',
            },
            { ...corsHeaders, 'Retry-After': String(limit.retryAfterSeconds) }
          );
        }

        const parsedBody = await readJsonBody(req);
        if (!parsedBody.ok) {
          return sendJson(
            res,
            parsedBody.status,
            {
              code: parsedBody.code,
              message: parsedBody.message,
            },
            corsHeaders
          );
        }

        const validated = validateAskPayload(parsedBody.value);
        if (!validated.ok) {
          return sendJson(
            res,
            validated.status,
            {
              code: validated.code,
              message: validated.message,
            },
            corsHeaders
          );
        }

        const askRequest = validated.value;
        const sensitive = detectSensitiveConversation(askRequest.question, askRequest.history);
        const endpointSensitive = askRequest.endpointContext
          ? Object.values(askRequest.endpointContext).some(
              (val) => typeof val === 'string' && detectSensitiveInput(val).blocked
            )
          : false;
        if (sensitive.blocked || endpointSensitive) {
          return sendJson(
            res,
            422,
            {
              code: 'sensitive_content',
              message: sensitiveRefusalMessage(askRequest.lang),
            },
            corsHeaders
          );
        }

        const budgetCheck = budgetGuard.check(provider.name);
        if (!budgetCheck.allowed) {
          return sendJson(
            res,
            503,
            {
              code: budgetCheck.code || 'budget_exceeded',
              message: budgetCheck.message || 'Assistant temporarily unavailable.',
            },
            corsHeaders
          );
        }

        // Open SSE stream
        res.writeHead(200, {
          ...BASE_SECURITY_HEADERS,
          ...corsHeaders,
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
          'X-Accel-Buffering': 'no',
        });

        const controller = new AbortController();
        res.on('close', () => {
          if (!res.writableEnded) controller.abort();
        });

        const emit = (eventName, data) => {
          if (res.writableEnded || controller.signal.aborted) return;
          res.write(`event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`);
        };

        await runZstraAsk({
          index,
          provider,
          budgetGuard,
          request: askRequest,
          emit,
          signal: controller.signal,
        });

        if (!res.writableEnded) res.end();
        return;
      }

      if (pathname === '/mcp') {
        if (method === 'GET') {
          return sendJson(res, 200, getMcpDiscoveryMetadata());
        }
        if (method === 'POST') {
          const limit = mcpRateLimiter.consume(`mcp:${extractClientIp(req)}`);
          if (!limit.allowed) {
            return sendJson(
              res,
              429,
              {
                jsonrpc: '2.0',
                id: null,
                error: { code: -32029, message: 'Rate limit exceeded. Try again shortly.' },
              },
              { 'Retry-After': String(limit.retryAfterSeconds) }
            );
          }

          const parsedBody = await readJsonBody(req);
          if (!parsedBody.ok) {
            return sendJson(res, parsedBody.status, {
              jsonrpc: '2.0',
              id: null,
              error: { code: -32700, message: parsedBody.message },
            });
          }

          const result = handleMcpJsonRpc(parsedBody.value, index);
          if (result.status === 202 || result.body === null) {
            res.writeHead(202, {
              ...BASE_SECURITY_HEADERS,
              'Cache-Control': 'no-store',
            });
            res.end();
            return;
          }
          return sendJson(res, result.status, result.body);
        }
        return sendJson(res, 405, {
          code: 'method_not_allowed',
          message: 'Read-only MCP endpoint supports GET and POST only.',
        });
      }

      return sendJson(res, 404, { code: 'not_found', message: 'Endpoint not found.' }, corsHeaders);
    } catch {
      if (!res.headersSent) {
        return sendJson(
          res,
          500,
          {
            code: 'internal_error',
            message: 'An unexpected error occurred.',
          },
          corsHeaders
        );
      }
      if (!res.writableEnded) res.end();
    }
  });

  return server;
}

function parsePathname(rawUrl) {
  try {
    return new URL(rawUrl, 'http://127.0.0.1').pathname;
  } catch {
    return '/';
  }
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    ...BASE_SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

/**
 * Reads and parses a bounded JSON request body.
 *
 * @param {import('node:http').IncomingMessage} req
 * @returns {Promise<{ ok: true, value: unknown } | { ok: false, status: number, code: string, message: string }>}
 */
function readJsonBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    let bytes = 0;
    let settled = false;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        req.destroy();
        finish({
          ok: false,
          status: 413,
          code: 'payload_too_large',
          message: `Request body exceeds ${MAX_BODY_BYTES} bytes.`,
        });
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        finish({ ok: false, status: 400, code: 'empty_body', message: 'Request body is empty.' });
        return;
      }
      try {
        finish({ ok: true, value: JSON.parse(raw) });
      } catch {
        finish({ ok: false, status: 400, code: 'invalid_json', message: 'Malformed JSON body.' });
      }
    });

    req.on('error', () => {
      finish({
        ok: false,
        status: 400,
        code: 'read_error',
        message: 'Failed to read request body.',
      });
    });
  });
}

// Start server when executed directly (`node /app/server.mjs`)
const isDirectExecution =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectExecution) {
  const host = process.env.ZSTRA_HOST || process.env.HOST || '127.0.0.1';
  const port = Number(process.env.ZSTRA_PORT || process.env.PORT || 8081);
  const server = createAppServer();

  server.listen(port, host, () => {
    process.stdout.write(
      `${JSON.stringify({
        ts: new Date().toISOString(),
        event: 'zstra_server_started',
        host,
        port,
        provider: process.env.ZSTRA_PROVIDER || 'retrieval',
      })}\n`
    );
  });

  const shutdown = (signal) => {
    process.stdout.write(
      `${JSON.stringify({ ts: new Date().toISOString(), event: 'zstra_server_stopping', signal })}\n`
    );
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 5000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
