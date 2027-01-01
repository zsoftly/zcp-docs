/**
 * First-party SSE client for Zxtra Documentation Assistant (`/api/zxtra/*`).
 *
 * Enforces strict citation URL allowlisting and incremental Server-Sent Events parsing
 * with AbortController cancellation support.
 */

export type ZxtraLang = 'en' | 'fr';
export type ZxtraVersion = 'current' | 'v1';

export interface ZxtraHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ZxtraEndpointContext {
  operationId?: string;
  method?: string;
  path?: string;
  tag?: string;
}

export interface ZxtraAskRequest {
  question: string;
  pagePath?: string;
  lang?: ZxtraLang;
  version?: ZxtraVersion;
  history?: ZxtraHistoryTurn[];
  endpointContext?: ZxtraEndpointContext;
}

export interface ZxtraStartEvent {
  requestId: string;
  provider: string;
  lang: ZxtraLang;
  version: ZxtraVersion;
  endpoint?: {
    operationId: string;
    method: string;
    path: string;
    service: string;
  };
}

export interface ZxtraCitation {
  id: string;
  title: string;
  url: string;
  section: string;
  excerpt: string;
}

export interface ZxtraDoneEvent {
  requestId: string;
  grounded: boolean;
  usage: {
    inputTokens: number;
    outputTokens: number;
    costUsd: number;
  };
}

export interface ZxtraErrorEvent {
  code: string;
  message: string;
}

export interface ZxtraStatusResponse {
  name: string;
  enabled: boolean;
  mode: string;
  provider: string;
  languages: ZxtraLang[];
  mcpEndpoint: string;
  notice: string;
}

export interface ZxtraFeedbackRequest {
  path: string;
  lang: ZxtraLang;
  helpful: boolean;
  comment?: string;
}

export interface ZxtraStreamCallbacks {
  onStart?: (event: ZxtraStartEvent) => void;
  onCitation?: (citation: ZxtraCitation) => void;
  onDelta?: (text: string) => void;
  onFollowups?: (questions: string[]) => void;
  onDone?: (event: ZxtraDoneEvent) => void;
  onError?: (error: ZxtraErrorEvent) => void;
}

const ALLOWED_CITATION_ORIGINS = new Set<string>([
  'https://docs.zcp.zsoftly.ca',
  'https://api.zcp.zsoftly.ca',
  'https://console.zcp.zsoftly.ca',
]);

function hasControlOrBackslash(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f || code === 0x5c) {
      return true;
    }
  }
  return false;
}

/**
 * Validates that a citation or Markdown link URL is either a safe same-origin relative path
 * or an HTTPS URL on an allowed ZSoftly Cloud Platform host.
 */
export function safeCitationUrl(rawUrl: string): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || hasControlOrBackslash(trimmed)) return null;

  // Allow safe same-origin paths starting with a single `/` (never protocol-relative `//`)
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) return null;
    return trimmed;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') return null;
  if (!ALLOWED_CITATION_ORIGINS.has(parsed.origin)) return null;
  return parsed.href;
}

/**
 * Incremental Server-Sent Events parser supporting both `\n\n` and `\r\n\r\n` delimiters.
 */
export function createEventStreamParser(onEvent: (eventName: string, data: string) => void): {
  feed: (chunk: string) => void;
  flush: () => void;
} {
  let buffer = '';

  const dispatchBlock = (block: string) => {
    if (!block.trim()) return;
    let eventName = 'message';
    const dataLines: string[] = [];

    for (const line of block.split(/\r?\n/)) {
      if (!line || line.startsWith(':')) continue;
      const colonIdx = line.indexOf(':');
      const field = colonIdx === -1 ? line : line.slice(0, colonIdx);
      const value = colonIdx === -1 ? '' : line.slice(colonIdx + 1).replace(/^ /, '');
      if (field === 'event') eventName = value;
      else if (field === 'data') dataLines.push(value);
    }

    if (dataLines.length > 0) {
      onEvent(eventName, dataLines.join('\n'));
    }
  };

  return {
    feed(chunk: string) {
      buffer += chunk;
      while (true) {
        const crlf = buffer.indexOf('\r\n\r\n');
        const lf = buffer.indexOf('\n\n');
        if (crlf === -1 && lf === -1) break;
        if (crlf !== -1 && (lf === -1 || crlf < lf)) {
          dispatchBlock(buffer.slice(0, crlf));
          buffer = buffer.slice(crlf + 4);
        } else {
          dispatchBlock(buffer.slice(0, lf));
          buffer = buffer.slice(lf + 2);
        }
      }
    },
    flush() {
      if (buffer.trim()) {
        dispatchBlock(buffer);
      }
      buffer = '';
    },
  };
}

/**
 * Streams an answer from `POST /api/zxtra/ask` using typed SSE callbacks.
 */
export async function askZxtra(
  request: ZxtraAskRequest,
  callbacks: ZxtraStreamCallbacks,
  signal?: AbortSignal
): Promise<void> {
  let response: Response;
  try {
    response = await fetch('/api/zxtra/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      body: JSON.stringify(request),
      signal,
    });
  } catch (err) {
    if (signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      return;
    }
    callbacks.onError?.({
      code: 'network_error',
      message:
        request.lang === 'fr'
          ? 'Impossible de joindre Zxtra pour le moment. Réessayez dans un instant.'
          : 'Unable to reach Zxtra right now. Please try again in a moment.',
    });
    return;
  }

  if (!response.ok) {
    let code = `http_${response.status}`;
    let message =
      request.lang === 'fr'
        ? 'Zxtra n’a pas pu traiter votre demande.'
        : 'Zxtra could not process your request.';
    try {
      const errBody = (await response.json()) as Partial<ZxtraErrorEvent>;
      if (typeof errBody.code === 'string' && errBody.code) code = errBody.code;
      if (typeof errBody.message === 'string' && errBody.message) message = errBody.message;
    } catch {
      /* ignore non-JSON error body */
    }
    callbacks.onError?.({ code, message });
    return;
  }

  if (!response.body) {
    callbacks.onError?.({
      code: 'empty_stream',
      message:
        request.lang === 'fr'
          ? 'Réponse vide reçue de Zxtra.'
          : 'Empty response received from Zxtra.',
    });
    return;
  }

  const parser = createEventStreamParser((eventName, rawData) => {
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawData) as Record<string, unknown>;
    } catch {
      return;
    }

    switch (eventName) {
      case 'start':
        callbacks.onStart?.(parsed as unknown as ZxtraStartEvent);
        break;
      case 'citation': {
        const safeUrl = safeCitationUrl(String(parsed.url ?? ''));
        if (!safeUrl) return;
        callbacks.onCitation?.({
          id: String(parsed.id ?? ''),
          title: String(parsed.title ?? safeUrl),
          url: safeUrl,
          section: String(parsed.section ?? ''),
          excerpt: String(parsed.excerpt ?? ''),
        });
        break;
      }
      case 'delta':
        if (typeof parsed.text === 'string' && parsed.text.length > 0) {
          callbacks.onDelta?.(parsed.text);
        }
        break;
      case 'followups':
        if (Array.isArray(parsed.questions)) {
          const questions = parsed.questions.filter(
            (q): q is string => typeof q === 'string' && q.trim().length > 0
          );
          callbacks.onFollowups?.(questions);
        }
        break;
      case 'done':
        callbacks.onDone?.(parsed as unknown as ZxtraDoneEvent);
        break;
      case 'error':
        callbacks.onError?.({
          code: String(parsed.code ?? 'stream_error'),
          message: String(parsed.message ?? 'Stream error.'),
        });
        break;
      default:
        break;
    }
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      parser.feed(decoder.decode(value, { stream: true }));
    }
    parser.feed(decoder.decode());
    parser.flush();
  } catch (err) {
    if (signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      return;
    }
    callbacks.onError?.({
      code: 'stream_interrupted',
      message:
        request.lang === 'fr'
          ? 'La connexion avec Zxtra a été interrompue.'
          : 'The connection to Zxtra was interrupted.',
    });
  } finally {
    reader.releaseLock();
  }
}

/**
 * Submits page or assistant feedback to `POST /api/zxtra/feedback`.
 */
export async function submitZxtraFeedback(
  payload: ZxtraFeedbackRequest,
  signal?: AbortSignal
): Promise<{ ok: boolean; error?: ZxtraErrorEvent }> {
  try {
    const res = await fetch('/api/zxtra/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => ({}))) as Partial<ZxtraErrorEvent>;
    return {
      ok: false,
      error: {
        code: body.code || `http_${res.status}`,
        message: body.message || 'Unable to submit feedback.',
      },
    };
  } catch {
    return {
      ok: false,
      error: { code: 'network_error', message: 'Unable to submit feedback right now.' },
    };
  }
}

/**
 * Reads Zxtra runtime status from `GET /api/zxtra/status`.
 */
export async function fetchZxtraStatus(signal?: AbortSignal): Promise<ZxtraStatusResponse | null> {
  try {
    const res = await fetch('/api/zxtra/status', { signal });
    if (!res.ok) return null;
    return (await res.json()) as ZxtraStatusResponse;
  } catch {
    return null;
  }
}
