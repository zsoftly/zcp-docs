/**
 * Privacy and sensitive-input guards for Zstra and the read-only Docs MCP server.
 *
 * Rejects secrets and credentials before processing or logging, and masks free-text
 * email addresses and IP addresses before forwarding text to any external LLM provider.
 */

const SENSITIVE_PATTERNS = [
  {
    code: 'zcp_token',
    pattern: /\bzcp_(?:pat|sat)_[A-Za-z0-9._-]{8,}/i,
  },
  {
    code: 'private_key',
    pattern: /-----BEGIN\s+(?:[A-Z0-9 ]+\s+)?PRIVATE KEY-----/i,
  },
  {
    code: 'bearer_token',
    pattern:
      /\bBearer\s+(?!(?:token|tokens|auth|authentication|header|headers|scheme|format|example|placeholder|your[_-]?token|zcp_pat_?\.\.\.)\b)(?!\$[A-Z0-9_]+\b)[A-Za-z0-9._~+/=-]{8,}/i,
  },
  {
    code: 'aws_access_key',
    pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/,
  },
  {
    code: 'github_token',
    pattern: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{6,}\b|\bgithub_pat_[A-Za-z0-9_]{12,}\b/,
  },
  {
    code: 'api_secret_key',
    pattern: /\bsk-(?:proj-|ant-|live-|test-)?[A-Za-z0-9_-]{8,}\b/,
  },
  {
    code: 'jwt_token',
    pattern: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/,
  },
];

const EMAIL_PATTERN = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const IPV4_PATTERN = /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g;
const IPV6_PATTERN =
  /\b(?:[0-9a-fA-F]{1,4}:){2,7}[0-9a-fA-F]{1,4}\b|\b(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{0,4}\b/g;

/**
 * Checks whether input contains credentials, private keys, or secret tokens.
 * Never returns or logs the matched secret value.
 *
 * @param {string} text
 * @returns {{ blocked: boolean, reason: string | null }}
 */
export function detectSensitiveInput(text) {
  if (typeof text !== 'string' || text.length === 0) {
    return { blocked: false, reason: null };
  }
  for (const { code, pattern } of SENSITIVE_PATTERNS) {
    if (pattern.test(text)) {
      return { blocked: true, reason: code };
    }
  }
  return { blocked: false, reason: null };
}

/**
 * Checks an array of conversation turns plus the current question for sensitive content.
 *
 * @param {string} question
 * @param {Array<{ role: string, content: string }>} [history]
 * @returns {{ blocked: boolean, reason: string | null }}
 */
export function detectSensitiveConversation(question, history = []) {
  const questionCheck = detectSensitiveInput(question);
  if (questionCheck.blocked) return questionCheck;
  if (Array.isArray(history)) {
    for (const turn of history) {
      if (turn && typeof turn.content === 'string') {
        const turnCheck = detectSensitiveInput(turn.content);
        if (turnCheck.blocked) return turnCheck;
      }
    }
  }
  return { blocked: false, reason: null };
}

/**
 * Masks free-text email addresses and IP addresses before sending text to an external LLM.
 *
 * @param {string} text
 * @returns {string}
 */
export function maskFreeText(text) {
  if (typeof text !== 'string' || text.length === 0) return '';
  return text
    .replace(EMAIL_PATTERN, '[REDACTED_EMAIL]')
    .replace(IPV4_PATTERN, '[REDACTED_IP]')
    .replace(IPV6_PATTERN, '[REDACTED_IP]');
}

/**
 * Localized refusal message when sensitive content is detected.
 *
 * @param {'en' | 'fr'} lang
 * @returns {string}
 */
export function sensitiveRefusalMessage(lang) {
  if (lang === 'fr') {
    return (
      'Votre message semble contenir un jeton API, un mot de passe ou une clé privée. ' +
      'Retirez tout secret avant de poser votre question à Zstra.'
    );
  }
  return (
    'Your message appears to contain an API token, credential, or private key. ' +
    'Remove all secrets before asking Zstra.'
  );
}
