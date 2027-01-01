/**
 * First-party SSE client and safe Markdown renderer for Zstra Documentation Assistant
 * (`/api/zstra/*`).
 *
 * Enforces strict citation URL allowlisting, precision secret detection, incremental
 * Server-Sent Events parsing with AbortController cancellation, and safe DOM-only
 * Markdown rendering (including real HTML tables and copyable fenced code blocks).
 */

export type ZstraLang = 'en' | 'fr';
export type ZstraVersion = 'current' | 'v1';
export type ZstraMode = 'retrieval' | 'llm';

export interface ZstraHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ZstraEndpointContext {
  operationId?: string;
  method?: string;
  path?: string;
  tag?: string;
}

export interface ZstraAskRequest {
  question: string;
  pagePath?: string;
  lang?: ZstraLang;
  version?: ZstraVersion;
  history?: ZstraHistoryTurn[];
  endpointContext?: ZstraEndpointContext;
}

export interface ZstraStartEvent {
  requestId: string;
  provider: string;
  mode?: ZstraMode;
  llmConnected?: boolean;
  lang: ZstraLang;
  version: ZstraVersion;
  endpoint?: {
    operationId: string;
    method: string;
    path: string;
    service: string;
  };
}

export interface ZstraCitation {
  id: string;
  title: string;
  url: string;
  section: string;
  excerpt: string;
}

export interface ZstraDoneEvent {
  requestId: string;
  grounded: boolean;
  usage: {
    inputTokens: number;
    outputTokens: number;
    costUsd: number;
  };
}

export interface ZstraErrorEvent {
  code: string;
  message: string;
}

export interface ZstraStatusResponse {
  name: string;
  enabled: boolean;
  mode: ZstraMode | string;
  llmConnected: boolean;
  provider: string;
  languages: ZstraLang[];
  mcpEndpoint: string;
  notice: string;
}

export interface ZstraFeedbackRequest {
  path: string;
  lang: ZstraLang;
  helpful: boolean;
  comment?: string;
}

export interface ZstraStreamCallbacks {
  onStart?: (event: ZstraStartEvent) => void;
  onCitation?: (citation: ZstraCitation) => void;
  onDelta?: (text: string) => void;
  onFollowups?: (questions: string[]) => void;
  onDone?: (event: ZstraDoneEvent) => void;
  onError?: (error: ZstraErrorEvent) => void;
}

export interface MarkdownRenderLabels {
  copyCode: string;
  copied: string;
}

const ALLOWED_CITATION_ORIGINS = new Set<string>([
  'https://docs.zcp.zsoftly.ca',
  'https://api.zcp.zsoftly.ca',
  'https://console.zcp.zsoftly.ca',
]);

/**
 * Precision secret patterns: only match actual secret values/tokens so normal
 * questions mentioning "Personal API Token", "API key", or "zcp_pat_" are never blocked.
 */
const CLIENT_SECRET_PATTERNS: RegExp[] = [
  /\bzcp_(?:pat|sat)_[A-Za-z0-9._-]{8,}/i,
  /-----BEGIN\s+(?:[A-Z0-9 ]+\s+)?PRIVATE KEY-----/i,
  /\bBearer\s+(?!(?:token|tokens|auth|authentication|header|headers|scheme|format|example|placeholder|your[_-]?token|zcp_pat_?\.\.\.)\b)(?!\$[A-Z0-9_]+\b)[A-Za-z0-9._~+/=-]{8,}/i,
  /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{6,}\b|\bgithub_pat_[A-Za-z0-9_]{12,}\b/,
  /\bsk-(?:proj-|ant-|live-|test-)?[A-Za-z0-9_-]{8,}\b/,
  /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/,
];

/**
 * Checks whether user input contains an actual secret or private key value.
 */
export function detectClientSensitiveInput(text: string): boolean {
  if (typeof text !== 'string' || text.length === 0) return false;
  return CLIENT_SECRET_PATTERNS.some((pattern) => pattern.test(text));
}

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

function appendInlineNodes(parent: HTMLElement, text: string): void {
  const tokenPattern =
    /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*(?!\s)[^*]+(?<!\s)\*|<br\s*\/?>)/gi;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > cursor) {
      parent.appendChild(document.createTextNode(text.slice(cursor, match.index)));
    }
    const token = match[0];
    if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const safeUrl = safeCitationUrl(linkMatch[2]);
        if (safeUrl) {
          const a = document.createElement('a');
          a.href = safeUrl;
          a.textContent = linkMatch[1];
          if (safeUrl.startsWith('https://')) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          parent.appendChild(a);
        } else {
          parent.appendChild(document.createTextNode(linkMatch[1]));
        }
      }
    } else if (token.startsWith('`')) {
      const code = document.createElement('code');
      code.className = 'zstra-inline-code';
      code.textContent = token.slice(1, -1);
      parent.appendChild(code);
    } else if (token.startsWith('**')) {
      const strong = document.createElement('strong');
      strong.textContent = token.slice(2, -2);
      parent.appendChild(strong);
    } else if (token.startsWith('*')) {
      const em = document.createElement('em');
      em.textContent = token.slice(1, -1);
      parent.appendChild(em);
    } else if (/^<br\s*\/?>$/i.test(token)) {
      parent.appendChild(document.createElement('br'));
    }
    cursor = match.index + token.length;
  }

  if (cursor < text.length) {
    parent.appendChild(document.createTextNode(text.slice(cursor)));
  }
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.trim()));
}

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) trimmed = trimmed.slice(0, -1);

  const cells: string[] = [];
  let current = '';
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '\\' && trimmed[i + 1] === '|') {
      current += '|';
      i += 1;
      continue;
    }
    if (ch === '|') {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

/**
 * Renders Markdown safely into `container` using DOM nodes only (zero innerHTML).
 * Supports headings, paragraphs, bold/italic, inline code, links, fenced code blocks
 * with copy buttons, real HTML tables inside scrollable wrappers, lists, and blockquotes.
 */
export function renderSafeMarkdown(
  container: HTMLElement,
  markdown: string,
  labels: MarkdownRenderLabels
): void {
  container.replaceChildren();
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    const fenceMatch = /^```([a-zA-Z0-9_+-]*)\s*$/.exec(line.trim());
    if (fenceMatch) {
      const codeLang = fenceMatch[1] || 'text';
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence if present

      const codeText = codeLines.join('\n');
      const wrap = document.createElement('div');
      wrap.className = 'zstra-code';

      const bar = document.createElement('div');
      bar.className = 'zstra-code__bar';

      const langTag = document.createElement('span');
      langTag.className = 'zstra-code__lang';
      langTag.textContent = codeLang;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'zstra-code__copy';
      copyBtn.textContent = labels.copyCode;
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(codeText).then(
          () => {
            copyBtn.textContent = labels.copied;
            setTimeout(() => {
              copyBtn.textContent = labels.copyCode;
            }, 1600);
          },
          () => {
            /* clipboard blocked */
          }
        );
      });

      bar.append(langTag, copyBtn);
      const pre = document.createElement('pre');
      const codeEl = document.createElement('code');
      codeEl.textContent = codeText;
      pre.appendChild(codeEl);
      wrap.append(bar, pre);
      container.appendChild(wrap);
      continue;
    }

    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Markdown pipe table (header row + separator row + 0..N body rows)
    if (line.includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      const headerCells = splitTableRow(line);
      i += 2; // skip header and separator

      const tableWrap = document.createElement('div');
      tableWrap.className = 'zstra-table-wrap';
      const table = document.createElement('table');
      table.className = 'zstra-md-table';

      const thead = document.createElement('thead');
      const headRow = document.createElement('tr');
      for (const cellText of headerCells) {
        const th = document.createElement('th');
        appendInlineNodes(th, cellText);
        headRow.appendChild(th);
      }
      thead.appendChild(headRow);
      table.appendChild(thead);

      const tbody = document.createElement('tbody');
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        const bodyCells = splitTableRow(lines[i]);
        const tr = document.createElement('tr');
        for (let c = 0; c < headerCells.length; c += 1) {
          const td = document.createElement('td');
          appendInlineNodes(td, bodyCells[c] ?? '');
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
        i += 1;
      }
      table.appendChild(tbody);
      tableWrap.appendChild(table);
      container.appendChild(tableWrap);
      continue;
    }

    // Heading
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(line.trim());
    if (headingMatch) {
      const level = headingMatch[1].length <= 3 ? 'h3' : 'h4';
      const h = document.createElement(level);
      h.className = level === 'h3' ? 'zstra-md-h3' : 'zstra-md-h4';
      appendInlineNodes(h, headingMatch[2].trim());
      container.appendChild(h);
      i += 1;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      const bq = document.createElement('blockquote');
      bq.className = 'zstra-md-quote';
      appendInlineNodes(bq, quoteLines.join(' '));
      container.appendChild(bq);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line.trim())) {
      const ul = document.createElement('ul');
      ul.className = 'zstra-md-list';
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        const li = document.createElement('li');
        appendInlineNodes(li, lines[i].trim().replace(/^[-*]\s+/, ''));
        ul.appendChild(li);
        i += 1;
      }
      container.appendChild(ul);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line.trim())) {
      const ol = document.createElement('ol');
      ol.className = 'zstra-md-list';
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const li = document.createElement('li');
        appendInlineNodes(li, lines[i].trim().replace(/^\d+\.\s+/, ''));
        ol.appendChild(li);
        i += 1;
      }
      container.appendChild(ol);
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,4}|[-*]|\d+\.|>)\s+/.test(lines[i].trim()) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    const p = document.createElement('p');
    p.className = 'zstra-md-p';
    appendInlineNodes(p, paraLines.join(' '));
    container.appendChild(p);
  }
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
 * Streams or fetches an answer from `POST /api/zstra/ask` using typed SSE callbacks.
 */
export async function askZstra(
  request: ZstraAskRequest,
  callbacks: ZstraStreamCallbacks,
  signal?: AbortSignal
): Promise<void> {
  if (detectClientSensitiveInput(request.question)) {
    callbacks.onError?.({
      code: 'sensitive_content',
      message:
        request.lang === 'fr'
          ? 'Votre message semble contenir un jeton API, un mot de passe ou une clé privée. Retirez tout secret avant de poser votre question à Zstra.'
          : 'Your message appears to contain an API token, credential, or private key. Remove all secrets before asking Zstra.',
    });
    return;
  }

  let response: Response;
  try {
    response = await fetch('/api/zstra/ask', {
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
          ? 'Impossible de joindre Zstra pour le moment. Réessayez dans un instant.'
          : 'Unable to reach Zstra right now. Please try again in a moment.',
    });
    return;
  }

  if (!response.ok) {
    let code = `http_${response.status}`;
    let message =
      request.lang === 'fr'
        ? 'Zstra n’a pas pu traiter votre demande.'
        : 'Zstra could not process your request.';
    try {
      const errBody = (await response.json()) as Partial<ZstraErrorEvent>;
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
          ? 'Réponse vide reçue de Zstra.'
          : 'Empty response received from Zstra.',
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
        callbacks.onStart?.(parsed as unknown as ZstraStartEvent);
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
        callbacks.onDone?.(parsed as unknown as ZstraDoneEvent);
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
          ? 'La connexion avec Zstra a été interrompue.'
          : 'The connection to Zstra was interrupted.',
    });
  } finally {
    reader.releaseLock();
  }
}

/**
 * Submits page or assistant feedback to `POST /api/zstra/feedback`.
 */
export async function submitZstraFeedback(
  payload: ZstraFeedbackRequest,
  signal?: AbortSignal
): Promise<{ ok: boolean; error?: ZstraErrorEvent }> {
  try {
    const res = await fetch('/api/zstra/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => ({}))) as Partial<ZstraErrorEvent>;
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
 * Reads Zstra runtime status from `GET /api/zstra/status`.
 */
export async function fetchZstraStatus(signal?: AbortSignal): Promise<ZstraStatusResponse | null> {
  try {
    const res = await fetch('/api/zstra/status', { signal });
    if (!res.ok) return null;
    return (await res.json()) as ZstraStatusResponse;
  } catch {
    return null;
  }
}
