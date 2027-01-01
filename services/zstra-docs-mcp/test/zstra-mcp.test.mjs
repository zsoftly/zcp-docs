import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DocsKnowledgeIndex, buildExampleCurl, buildQueryConcepts, lightStem } from '../index.mjs';
import {
  buildCitations,
  buildContextualQuery,
  canonicalizeCitationUrl,
  isApiIntentQuery,
} from '../rag.mjs';
import { createProvider, validateProviderBaseUrl } from '../providers.mjs';
import { detectSensitiveInput, maskFreeText } from '../privacy.mjs';
import { DailyBudgetGuard, SlidingWindowRateLimiter } from '../governance.mjs';
import { createAppServer } from '../server.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REAL_OPENAPI_PATH = path.resolve(HERE, '../../../public/openapi/customer.openapi.json');

const FIXTURE_DOCS = [
  {
    route: '/public-cloud/compute/vms/',
    url: '/public-cloud/compute/vms/',
    lang: 'en',
    version: 'current',
    section: 'Products',
    title: 'Virtual Machines',
    description: 'Deploy and manage virtual machines on ZSoftly Cloud Platform.',
    headings: ['Deploy a VM', 'Choose a root disk size', 'SSH access'],
    chunks: [
      {
        heading: 'Deploy a VM',
        text: 'Create a virtual machine in YUL or YOW using the ZCP console, CLI, or API. Select an image, flavor, and SSH keypair before launching.',
        codeBlocks: [
          '```bash\nzcp vm create --name web-01 --region yul --flavor c2.medium --image ubuntu-24.04\n```',
        ],
      },
      {
        heading: 'Choose a root disk size',
        text: 'Root disk sizes start at 20 GB and can be expanded up to 2000 GB during provisioning.',
        codeBlocks: [],
      },
    ],
  },
  {
    route: '/public-cloud/storage/object-storage/',
    url: '/public-cloud/storage/object-storage/',
    lang: 'en',
    version: 'current',
    section: 'Products',
    title: 'Object Storage (S3)',
    description: 'S3-compatible object storage buckets and credentials on ZCP.',
    headings: ['Create a bucket', 'Configure AWS CLI'],
    chunks: [
      {
        heading: 'Configure AWS CLI',
        text: 'Use any S3-compatible client such as awscli or rclone with the ZCP object storage endpoint https://s3.yul.zcp.zsoftly.ca.',
        codeBlocks: ['```bash\naws s3 ls --endpoint-url https://s3.yul.zcp.zsoftly.ca\n```'],
      },
    ],
  },
  {
    route: '/public-cloud/api/authentication/',
    url: '/public-cloud/api/authentication/',
    lang: 'en',
    version: 'current',
    section: 'Developers',
    title: 'API Authentication',
    description: 'Authenticate requests with Personal API Tokens (PAT) using Bearer authorization.',
    headings: ['Personal API Tokens', 'Bearer header'],
    chunks: [
      {
        heading: 'Personal API Tokens',
        text: [
          'Generate a Personal API Token in the ZCP console and send it in the Authorization Bearer header against https://api.zcp.zsoftly.ca.',
          '',
          '| Mode | Credential | Access |',
          '| --- | --- | --- |',
          '| Public | None | Public catalog |',
          '| Personal API token | Bearer token | Single-account read-only |',
        ].join('\n'),
        codeBlocks: [
          '```bash\ncurl -H "Authorization: Bearer $ZCP_API_TOKEN" https://api.zcp.zsoftly.ca/v1/instances\n```',
        ],
      },
    ],
  },
  {
    route: '/fr/public-cloud/compute/vms/',
    url: '/fr/public-cloud/compute/vms/',
    lang: 'fr',
    version: 'current',
    section: 'Produits',
    title: 'Machines virtuelles',
    description: 'Déployez et gérez vos machines virtuelles sur ZSoftly Cloud Platform.',
    headings: ['Déployer une VM', 'Taille du disque racine'],
    chunks: [
      {
        heading: 'Déployer une VM',
        text: 'Créez une machine virtuelle dans les régions YUL ou YOW via la console ZCP, le CLI ou l’API. Choisissez une image et un gabarit.',
        codeBlocks: ['```bash\nzcp vm create --name web-01 --region yul --flavor c2.medium\n```'],
      },
    ],
  },
  {
    route: '/v1/legacy-cmp/instances/',
    url: '/v1/legacy-cmp/instances/',
    lang: 'en',
    version: 'v1',
    section: 'Legacy Archive',
    title: 'Legacy CMP Instances (V1)',
    description: 'Deprecated V1 cloud management portal virtual machine guide.',
    headings: ['Legacy V1 Portal'],
    chunks: [
      {
        heading: 'Legacy V1 Portal',
        text: 'Legacy V1 CMP provisioning wizard for archived customers only.',
        codeBlocks: [],
      },
    ],
  },
];

const FIXTURE_OPENAPI = {
  openapi: '3.1.0',
  info: { title: 'ZSoftly Cloud API', version: '1.0.0' },
  servers: [{ url: 'https://api.zcp.zsoftly.ca' }],
  paths: {
    '/v1/instances': {
      get: {
        operationId: 'listInstances',
        tags: ['Compute'],
        summary: 'List virtual machine instances',
        description: 'Returns all virtual machines in the selected project.',
        security: [{ PersonalApiToken: [] }],
        responses: { 200: { description: 'List of instances' } },
      },
      post: {
        operationId: 'createInstance',
        tags: ['Compute'],
        summary: 'Create a virtual machine instance',
        description:
          'Provisions a new virtual machine in YUL or YOW. Interactive Customer Session (`session`) with MFA step-up required.',
        security: [{ PersonalApiToken: [] }],
        parameters: [
          {
            name: 'accountId',
            in: 'path',
            required: true,
            description: 'Target account identifier.',
          },
          {
            name: 'region',
            in: 'query',
            required: false,
            description: 'Target region code (yul or yow).',
          },
        ],
        requestBody: { required: true },
        responses: {
          201: { description: 'Instance created' },
          403: { description: 'Not permitted' },
        },
      },
    },
    '/v1/container-apps': {
      post: {
        operationId: 'createContainerApp',
        tags: ['Containers'],
        summary: 'Deploy a container app',
        description: 'Creates a managed container app.',
        security: [{ Session: [] }],
        responses: { 201: { description: 'Container app deployed' } },
      },
    },
    '/v1/status': {
      get: {
        operationId: 'getPublicStatus',
        tags: ['Platform'],
        summary: 'Get public platform status',
        description: 'Unauthenticated health and region availability endpoint.',
        security: [],
        responses: { 200: { description: 'Platform status' } },
      },
    },
    '/v1/staff/tenants': {
      get: {
        operationId: 'staffListTenants',
        tags: ['Staff'],
        summary: 'Internal staff tenant listing',
        description: 'Privileged staff endpoint — must NEVER be exposed.',
        security: [{ StaffSession: [] }],
        responses: { 200: { description: 'Tenants' } },
      },
    },
    '/v1/internal/billing-sync': {
      post: {
        operationId: 'internalBillingSync',
        tags: ['Internal'],
        summary: 'Internal billing sync webhook',
        description: 'Internal workload endpoint — must NEVER be exposed.',
        responses: { 200: { description: 'Synced' } },
      },
    },
  },
};

function parseSseEvents(rawText) {
  const events = [];
  for (const block of rawText.split(/\r?\n\r?\n/)) {
    if (!block.trim()) continue;
    let event = 'message';
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
    }
    if (dataLines.length > 0) {
      events.push({ event, data: JSON.parse(dataLines.join('\n')) });
    }
  }
  return events;
}

describe('BM25 retrieval, V1 isolation, and OpenAPI filtering', () => {
  const index = new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI });

  it('retrieves relevant EN docs and excludes V1 archive by default', () => {
    const hits = index.searchDocs({ query: 'deploy virtual machine vm', lang: 'en' });
    assert.ok(hits.length > 0);
    assert.equal(hits[0].route, '/public-cloud/compute/vms/');
    assert.ok(hits.every((hit) => hit.version !== 'v1'));

    const legacyDefault = index.searchDocs({ query: 'legacy cmp wizard', lang: 'en' });
    assert.equal(legacyDefault.length, 0);

    const legacyExplicit = index.searchDocs({
      query: 'legacy cmp wizard',
      lang: 'en',
      version: 'v1',
    });
    assert.equal(legacyExplicit.length, 1);
    assert.equal(legacyExplicit[0].route, '/v1/legacy-cmp/instances/');
  });

  it('retrieves French docs with accent-insensitive tokenization and supports cross-locale fallback', () => {
    const frHits = index.searchDocs({ query: 'deployer machine virtuelle yul', lang: 'fr' });
    assert.ok(frHits.length > 0);
    assert.equal(frHits[0].route, '/fr/public-cloud/compute/vms/');
    assert.equal(frHits[0].lang, 'fr');

    // Technical EN-only topic queried from FR still finds S3 guide via cross-locale fallback
    const fallbackHits = index.searchDocs({ query: 'awscli rclone s3 bucket', lang: 'fr' });
    assert.ok(fallbackHits.some((hit) => hit.route === '/public-cloud/storage/object-storage/'));
  });

  it('applies page-context boost when current page matches query terms', () => {
    const withoutContext = index.searchDocs({ query: 'zcp console', lang: 'en' });
    const withContext = index.searchDocs({
      query: 'zcp console',
      lang: 'en',
      pagePath: '/public-cloud/api/authentication/',
    });
    const authWithout = withoutContext.find((h) => h.route === '/public-cloud/api/authentication/');
    const authWith = withContext.find((h) => h.route === '/public-cloud/api/authentication/');
    assert.ok(authWithout && authWith);
    assert.ok(authWith.score > authWithout.score);
  });

  it('strictly strips /v1/staff and /v1/internal operations from search, lookup, and resource JSON', () => {
    assert.equal(index.apiOperations.length, 4);
    assert.equal(index.getApiOperation('staffListTenants'), null);
    assert.equal(index.getApiOperation('internalBillingSync'), null);

    const staffSearch = index.searchApiOperations({ query: 'staff tenants internal billing' });
    assert.equal(staffSearch.length, 0);

    const sanitizedSpec = JSON.parse(index.getSanitizedOpenApiJson());
    assert.ok(sanitizedSpec.paths['/v1/instances']);
    assert.equal(sanitizedSpec.paths['/v1/staff/tenants'], undefined);
    assert.equal(sanitizedSpec.paths['/v1/internal/billing-sync'], undefined);
  });
});

describe('Privacy, rate limiting, budget guard, and SSRF validation', () => {
  it('detects ZCP tokens, private keys, Bearer tokens, AWS keys, GitHub tokens, and sk- keys', () => {
    assert.equal(detectSensitiveInput('my token is zcp_pat_abc123456789').blocked, true);
    assert.equal(detectSensitiveInput('zcp_sat_9876543210').blocked, true);
    assert.equal(detectSensitiveInput('-----BEGIN RSA PRIVATE KEY-----\nabc').blocked, true);
    assert.equal(
      detectSensitiveInput('Authorization: Bearer eyJhbGciOiJIUzI1NiJ9abc').blocked,
      true
    );
    assert.equal(detectSensitiveInput('AKIAIOSFODNN7EXAMPLE').blocked, true);
    assert.equal(detectSensitiveInput('ghp_1234567890abcdef').blocked, true);
    assert.equal(detectSensitiveInput('sk-live-secret12345678').blocked, true);

    // Normal documentation questions about auth concepts must NOT be blocked
    assert.equal(detectSensitiveInput('How do I send a Bearer token in curl?').blocked, false);
    assert.equal(
      detectSensitiveInput('How do I authenticate with a Personal API Token or API key?').blocked,
      false
    );
    assert.equal(detectSensitiveInput('What is the zcp_pat_ prefix used for?').blocked, false);
    assert.equal(
      detectSensitiveInput('Use Authorization: Bearer $ZCP_API_TOKEN in curl').blocked,
      false
    );
    assert.equal(detectSensitiveInput('How do I deploy a virtual machine?').blocked, false);
  });

  it('masks free-text emails and IP addresses before external forwarding', () => {
    const masked = maskFreeText(
      'Reach ops@example.com from 203.0.113.42 or 2001:db8:85a3::8a2e:370:7334'
    );
    assert.ok(!masked.includes('ops@example.com'));
    assert.ok(!masked.includes('203.0.113.42'));
    assert.ok(!masked.includes('2001:db8'));
    assert.ok(masked.includes('[REDACTED_EMAIL]'));
    assert.ok(masked.includes('[REDACTED_IP]'));
  });

  it('enforces per-IP sliding-window RPM and RPH limits', () => {
    const limiter = new SlidingWindowRateLimiter({ rpmLimit: 2, rphLimit: 3 });
    const t0 = 1_700_000_000_000;
    assert.equal(limiter.consume('198.51.100.1', t0).allowed, true);
    assert.equal(limiter.consume('198.51.100.1', t0 + 1000).allowed, true);
    const blockedRpm = limiter.consume('198.51.100.1', t0 + 2000);
    assert.equal(blockedRpm.allowed, false);
    assert.ok(blockedRpm.retryAfterSeconds >= 1);

    // Next minute succeeds, then 4th request in same hour hits RPH limit
    assert.equal(limiter.consume('198.51.100.1', t0 + 61_000).allowed, true);
    const blockedRph = limiter.consume('198.51.100.1', t0 + 62_000);
    assert.equal(blockedRph.allowed, false);
  });

  it('enforces daily USD budget cap and fail-closed unmetered circuit breaker for external providers', () => {
    const guard = new DailyBudgetGuard({ dailyBudgetUsd: 0.01, maxUnmeteredBeforeTrip: 1 });
    assert.equal(guard.check('retrieval').allowed, true);
    assert.equal(guard.check('grounded').allowed, true);
    assert.equal(guard.check('openai_compatible').allowed, true);

    // Unmetered external response trips fail-closed breaker
    guard.record('openai_compatible', { inputTokens: 0, outputTokens: 0, metered: false });
    const afterTrip = guard.check('openai_compatible');
    assert.equal(afterTrip.allowed, false);
    assert.equal(afterTrip.code, 'budget_circuit_open');

    // Retrieval provider remains unaffected
    assert.equal(guard.check('retrieval').allowed, true);
  });

  it('blocks SSRF targets on public providers and allows explicit cluster-internal URLs only when enabled', () => {
    assert.equal(validateProviderBaseUrl('https://api.openai.com/v1').ok, true);
    assert.equal(validateProviderBaseUrl('http://api.openai.com/v1').ok, false);
    assert.equal(validateProviderBaseUrl('https://localhost:8000/v1').ok, false);
    assert.equal(validateProviderBaseUrl('https://127.0.0.1/v1').ok, false);
    assert.equal(validateProviderBaseUrl('https://10.0.0.5/v1').ok, false);
    assert.equal(validateProviderBaseUrl('https://169.254.169.254/latest').ok, false);
    assert.equal(validateProviderBaseUrl('https://vllm.ai.svc.cluster.local/v1').ok, false);

    // Explicit cluster-internal opt-in allows vLLM/Ollama but STILL blocks cloud metadata
    assert.equal(
      validateProviderBaseUrl('http://vllm.ai.svc.cluster.local:8000/v1', { allowInternal: true })
        .ok,
      true
    );
    assert.equal(
      validateProviderBaseUrl('http://169.254.169.254/latest', { allowInternal: true }).ok,
      false
    );
  });

  it('supports retrieval default, grounded backward-compatible alias, and rejects unsupported providers', () => {
    const defaultProvider = createProvider();
    assert.equal(defaultProvider.name, 'retrieval');
    assert.equal(defaultProvider.mode, 'retrieval');
    assert.equal(defaultProvider.llmConnected, false);

    const aliasProvider = createProvider({ provider: 'grounded' });
    assert.equal(aliasProvider.name, 'retrieval');
    assert.equal(aliasProvider.mode, 'retrieval');
    assert.equal(aliasProvider.llmConnected, false);

    assert.throws(() => createProvider({ provider: 'unknown_llm' }), /Unsupported ZSTRA_PROVIDER/);
  });
});

describe('HTTP API: healthz, status, SSE ask, feedback, and Read-Only MCP', () => {
  let server;
  let baseUrl;
  /** @type {string[]} */
  const auditLines = [];

  before(async () => {
    const index = new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI });
    const provider = createProvider({ provider: 'retrieval' });
    server = createAppServer({
      index,
      provider,
      rateLimiter: new SlidingWindowRateLimiter({ rpmLimit: 50, rphLimit: 500 }),
      auditLog: (line) => auditLines.push(line),
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const addr = server.address();
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('serves /healthz and /api/zstra/status with honest retrieval mode metadata', async () => {
    const healthRes = await fetch(`${baseUrl}/healthz`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.status, 'ok');
    assert.equal(health.docsLoaded, FIXTURE_DOCS.length);
    assert.equal(health.apiOpsLoaded, 4);
    assert.equal(health.provider, 'retrieval');
    assert.equal(health.mode, 'retrieval');
    assert.equal(health.llmConnected, false);

    const statusRes = await fetch(`${baseUrl}/api/zstra/status`);
    assert.equal(statusRes.status, 200);
    const status = await statusRes.json();
    assert.equal(status.name, 'Zstra');
    assert.equal(status.enabled, true);
    assert.equal(status.mode, 'retrieval');
    assert.equal(status.llmConnected, false);
    assert.deepEqual(status.languages, ['en', 'fr']);
    assert.equal(status.mcpEndpoint, '/mcp');
  });

  it('enforces strict CORS allowlist and 204 OPTIONS preflight on /api/zstra/*', async () => {
    // Allowed ZSoftly production API Reference origin
    const allowedPreflight = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://api.zcp.zsoftly.ca',
        'Access-Control-Request-Method': 'POST',
      },
    });
    assert.equal(allowedPreflight.status, 204);
    assert.equal(
      allowedPreflight.headers.get('access-control-allow-origin'),
      'https://api.zcp.zsoftly.ca'
    );
    assert.equal(allowedPreflight.headers.get('vary'), 'Origin');
    assert.equal(
      allowedPreflight.headers.get('access-control-allow-methods'),
      'GET, POST, OPTIONS'
    );
    assert.equal(allowedPreflight.headers.get('access-control-allow-headers'), 'Content-Type');

    // Allowed local preview origin
    const localRes = await fetch(`${baseUrl}/api/zstra/status`, {
      headers: { Origin: 'http://localhost:4321' },
    });
    assert.equal(localRes.status, 200);
    assert.equal(localRes.headers.get('access-control-allow-origin'), 'http://localhost:4321');
    assert.equal(localRes.headers.get('vary'), 'Origin');

    // Disallowed third-party origin on preflight & GET must NEVER get ACAO or * wildcard
    const blockedPreflight = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://evil.example.com',
        'Access-Control-Request-Method': 'POST',
      },
    });
    assert.equal(blockedPreflight.status, 204);
    assert.equal(blockedPreflight.headers.get('access-control-allow-origin'), null);
    assert.equal(blockedPreflight.headers.get('vary'), 'Origin');

    const spoofedLocal = await fetch(`${baseUrl}/api/zstra/status`, {
      headers: { Origin: 'http://localhost.evil.com' },
    });
    assert.equal(spoofedLocal.status, 200);
    assert.equal(spoofedLocal.headers.get('access-control-allow-origin'), null);
    assert.equal(spoofedLocal.headers.get('vary'), 'Origin');
  });

  it('streams endpoint-context-aware grounded answers via operationId and method+path', async () => {
    const res = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://api.zcp.zsoftly.ca',
      },
      body: JSON.stringify({
        question: 'How do I call this endpoint and what parameters does it require?',
        lang: 'en',
        endpointContext: {
          operationId: 'createInstance',
          method: 'POST',
          path: '/v1/instances',
          tag: 'Compute',
        },
      }),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), 'https://api.zcp.zsoftly.ca');

    const events = parseSseEvents(await res.text());
    assert.equal(events[0].event, 'start');
    assert.equal(events[0].data.mode, 'retrieval');
    assert.equal(events[0].data.llmConnected, false);
    assert.equal(events[0].data.endpoint.operationId, 'createInstance');

    const citations = events.filter((e) => e.event === 'citation');
    assert.ok(citations.length >= 2);
    assert.equal(citations[0].data.section, 'API Reference');
    assert.ok(citations[0].data.url.startsWith('https://api.zcp.zsoftly.ca/v1/docs#tag/compute/'));
    assert.ok(citations.some((c) => c.data.url === '/public-cloud/compute/vms/'));

    const deltas = events.filter((e) => e.event === 'delta');
    assert.equal(
      deltas.length,
      1,
      'retrieval mode emits a single fast delta without fake streaming'
    );
    const answer = deltas[0].data.text;
    assert.ok(answer.includes('POST /v1/instances'));
    assert.ok(answer.includes('createInstance'));
    assert.ok(answer.includes('MFA'));
    assert.ok(answer.includes('accountId'));
    assert.ok(answer.includes('curl -X POST "https://api.zcp.zsoftly.ca/v1/instances"'));

    const followups = events.find((e) => e.event === 'followups');
    assert.ok(followups && followups.data.questions.some((q) => q.includes('POST /v1/instances')));

    const done = events.find((e) => e.event === 'done');
    assert.equal(done.data.grounded, true);

    // Match by method + path in French without operationId
    const frRes = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Comment appeler cette route ?',
        lang: 'fr',
        endpointContext: { method: 'get', path: '/v1/instances' },
      }),
    });
    assert.equal(frRes.status, 200);
    const frEvents = parseSseEvents(await frRes.text());
    assert.equal(frEvents[0].data.endpoint.operationId, 'listInstances');
    const frAnswer = frEvents
      .filter((e) => e.event === 'delta')
      .map((e) => e.data.text)
      .join('');
    assert.ok(frAnswer.includes('GET /v1/instances'));
    assert.ok(frAnswer.includes('Authentification et MFA'));

    // Staff/internal endpointContext must never resolve or expose staff operations
    const staffRes = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Explain quantum orbital lasers',
        lang: 'en',
        endpointContext: {
          operationId: 'staffListTenants',
          method: 'GET',
          path: '/v1/staff/tenants',
        },
      }),
    });
    assert.equal(staffRes.status, 200);
    const staffEvents = parseSseEvents(await staffRes.text());
    assert.equal(staffEvents[0].data.endpoint, undefined);
    assert.equal(staffEvents.find((e) => e.event === 'done').data.grounded, false);

    // Invalid endpointContext returns HTTP 400
    const badCtx = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Help',
        endpointContext: { method: 'INVALID', path: 'no-leading-slash' },
      }),
    });
    assert.equal(badCtx.status, 400);
    assert.equal((await badCtx.json()).code, 'invalid_endpoint_context');
  });

  it('emits single fast delta in retrieval mode, preserves Markdown tables, and gates unrelated API endpoints', async () => {
    // 1. VM deployment question must NOT attach unrelated container-apps API endpoint
    const res = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'How do I deploy my first virtual machine on ZCP?',
        pagePath: '/public-cloud/compute/vms/',
        lang: 'en',
        version: 'current',
      }),
    });

    assert.equal(res.status, 200);
    assert.ok(res.headers.get('content-type')?.includes('text/event-stream'));
    assert.equal(res.headers.get('x-accel-buffering'), 'no');
    assert.equal(res.headers.get('set-cookie'), null);

    const events = parseSseEvents(await res.text());
    assert.equal(events[0].event, 'start');
    assert.equal(events[0].data.provider, 'retrieval');
    assert.equal(events[0].data.mode, 'retrieval');
    assert.equal(events[0].data.llmConnected, false);

    const citations = events.filter((e) => e.event === 'citation');
    assert.ok(citations.length >= 1);
    assert.equal(citations[0].data.url, '/public-cloud/compute/vms/');

    const deltas = events.filter((e) => e.event === 'delta');
    assert.equal(deltas.length, 1);
    const answer = deltas[0].data.text;
    assert.ok(answer.includes('Virtual Machines'));
    assert.ok(answer.includes('zcp vm create'));
    assert.ok(
      !answer.includes('container-apps') && !answer.includes('createContainerApp'),
      'VM deployment answer must never attach unrelated container-apps endpoints'
    );
    assert.ok(
      !answer.includes('Matching API operations'),
      'General VM question should not append API operations section'
    );

    const done = events.find((e) => e.event === 'done');
    assert.ok(done && done.data.grounded === true);

    // 2. Authentication question preserves intact Markdown table with real newlines
    const authRes = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'How do I authenticate API requests with a Personal API Token?',
        lang: 'en',
      }),
    });
    assert.equal(authRes.status, 200);
    const authEvents = parseSseEvents(await authRes.text());
    const authDeltas = authEvents.filter((e) => e.event === 'delta');
    assert.equal(authDeltas.length, 1);
    assert.match(
      authDeltas[0].data.text,
      /\| Mode \| Credential \| Access \|\n\| --- \| --- \| --- \|\n\| Public \| None \| Public catalog \|/
    );
  });

  it('returns honest grounded=false refusal for out-of-scope questions without inventing features', async () => {
    const res = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'How do I launch a quantum satellite orbital laser on Mars?',
        lang: 'en',
      }),
    });
    assert.equal(res.status, 200);
    const events = parseSseEvents(await res.text());
    const citations = events.filter((e) => e.event === 'citation');
    assert.equal(citations.length, 0);

    const answer = events
      .filter((e) => e.event === 'delta')
      .map((e) => e.data.text)
      .join('');
    assert.match(answer, /does not cover/i);

    const done = events.find((e) => e.event === 'done');
    assert.equal(done.data.grounded, false);
  });

  it('returns HTTP 422 sensitive_content before processing secrets', async () => {
    const res = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'My token zcp_pat_secret999999 fails on /v1/instances',
        lang: 'en',
      }),
    });
    assert.equal(res.status, 422);
    const body = await res.json();
    assert.equal(body.code, 'sensitive_content');
    assert.ok(!JSON.stringify(body).includes('zcp_pat_secret999999'));
  });

  it('validates /api/zstra/feedback, blocks secrets, and emits zero-PII audit log', async () => {
    const badRes = await fetch(`${baseUrl}/api/zstra/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: '/public-cloud/compute/vms/',
        lang: 'en',
        helpful: false,
        comment: 'Token zcp_pat_leak123456 failed',
      }),
    });
    assert.equal(badRes.status, 422);

    const tooLongRes = await fetch(`${baseUrl}/api/zstra/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: '/public-cloud/compute/vms/',
        lang: 'en',
        helpful: true,
        comment: 'x'.repeat(501),
      }),
    });
    assert.equal(tooLongRes.status, 400);

    const beforeCount = auditLines.length;
    const okRes = await fetch(`${baseUrl}/api/zstra/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '198.51.100.77' },
      body: JSON.stringify({
        path: '/public-cloud/compute/vms/',
        lang: 'en',
        helpful: true,
        comment: 'Very clear guide! Email me at user@example.com from 198.51.100.77',
      }),
    });
    assert.equal(okRes.status, 200);
    assert.deepEqual(await okRes.json(), { ok: true });
    assert.equal(auditLines.length, beforeCount + 1);
    const logged = JSON.parse(auditLines.at(-1));
    assert.equal(logged.event, 'zstra_feedback');
    assert.equal(logged.helpful, true);
    assert.ok(!JSON.stringify(logged).includes('user@example.com'));
    assert.ok(!JSON.stringify(logged).includes('198.51.100.77'));
  });

  it('implements full Streamable HTTP Read-Only Docs MCP flow', async () => {
    // 1. GET /mcp discovery
    const discRes = await fetch(`${baseUrl}/mcp`);
    assert.equal(discRes.status, 200);
    const disc = await discRes.json();
    assert.equal(disc.name, 'zcp-docs-mcp');
    assert.equal(disc.readOnly, true);
    assert.equal(disc.authentication, 'none');
    assert.equal(disc.endpoint, 'https://docs.zcp.zsoftly.ca/mcp');
    assert.equal(disc.tools.length, 5);

    const rpc = async (method, params = {}, id = 1) => {
      const response = await fetch(`${baseUrl}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
      });
      return {
        status: response.status,
        json: response.status === 202 ? null : await response.json(),
      };
    };

    // 2. initialize + notifications/initialized + ping
    const init = await rpc('initialize', { protocolVersion: '2025-03-26' }, 1);
    assert.equal(init.status, 200);
    assert.equal(init.json.result.protocolVersion, '2025-03-26');
    assert.equal(init.json.result.serverInfo.name, 'zcp-docs-mcp');

    const notif = await rpc('notifications/initialized', {}, 2);
    assert.equal(notif.status, 202);

    const ping = await rpc('ping', {}, 3);
    assert.deepEqual(ping.json.result, {});

    // 3. tools/list verifies all 5 tools have strictly read-only annotations
    const toolsList = await rpc('tools/list', {}, 4);
    assert.equal(toolsList.json.result.tools.length, 5);
    for (const tool of toolsList.json.result.tools) {
      assert.deepEqual(tool.annotations, {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      });
    }

    // 4. tools/call for all 5 tools
    const t1 = await rpc(
      'tools/call',
      { name: 'search_docs', arguments: { query: 'S3 bucket' } },
      5
    );
    assert.equal(
      t1.json.result.structuredContent.results[0].route,
      '/public-cloud/storage/object-storage/'
    );

    const t2 = await rpc(
      'tools/call',
      { name: 'get_doc_page', arguments: { path: '/public-cloud/compute/vms/', lang: 'en' } },
      6
    );
    assert.equal(t2.json.result.structuredContent.title, 'Virtual Machines');
    assert.ok(t2.json.result.structuredContent.markdown.includes('zcp vm create'));

    const t3 = await rpc('tools/call', { name: 'list_doc_sections', arguments: { lang: 'en' } }, 7);
    assert.ok(t3.json.result.structuredContent.sections.length >= 2);
    assert.ok(
      t3.json.result.structuredContent.sections.every((s) => s.section !== 'Legacy Archive')
    );

    const t4 = await rpc(
      'tools/call',
      {
        name: 'search_api_operations',
        arguments: { query: 'virtual machine', service: 'Compute' },
      },
      8
    );
    assert.ok(
      t4.json.result.structuredContent.operations.some((op) => op.operationId === 'listInstances')
    );

    const t5 = await rpc(
      'tools/call',
      { name: 'get_api_operation', arguments: { operationId: 'createInstance' } },
      9
    );
    assert.equal(t5.json.result.structuredContent.method, 'POST');
    assert.equal(t5.json.result.structuredContent.path, '/v1/instances');

    // 5. resources/list & resources/read
    const resList = await rpc('resources/list', {}, 10);
    assert.ok(resList.json.result.resources.some((r) => r.uri === 'zcp-docs://llms.txt'));
    assert.ok(resList.json.result.resources.some((r) => r.uri === 'zcp-docs://openapi.json'));

    const llms = await rpc('resources/read', { uri: 'zcp-docs://llms.txt' }, 11);
    assert.ok(llms.json.result.contents[0].text.includes('Virtual Machines'));

    const openapi = await rpc('resources/read', { uri: 'zcp-docs://openapi.json' }, 12);
    assert.ok(!openapi.json.result.contents[0].text.includes('/v1/staff'));
    assert.ok(!openapi.json.result.contents[0].text.includes('/v1/internal'));

    const pageRes = await rpc(
      'resources/read',
      { uri: 'zcp-docs://page/public-cloud/compute/vms' },
      13
    );
    assert.ok(pageRes.json.result.contents[0].text.includes('# Virtual Machines'));

    // 6. Read-only enforcement: unknown / mutating tool or method rejected
    const badTool = await rpc('tools/call', { name: 'delete_instance', arguments: {} }, 14);
    assert.equal(badTool.json.error.code, -32602);

    const badMethod = await rpc('resources/subscribe', {}, 15);
    assert.equal(badMethod.json.error.code, -32601);

    const delRes = await fetch(`${baseUrl}/mcp`, { method: 'DELETE' });
    assert.equal(delRes.status, 405);
  });

  it('refuses secrets in conversation history with 422 and enforces HTTP 429 rate limits', async () => {
    const historySecretRes = await fetch(`${baseUrl}/api/zstra/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'How do I deploy a VM?',
        lang: 'fr',
        history: [{ role: 'user', content: '-----BEGIN OPENSSH PRIVATE KEY-----\nabc' }],
      }),
    });
    assert.equal(historySecretRes.status, 422);
    const errJson = await historySecretRes.json();
    assert.equal(errJson.code, 'sensitive_content');
    assert.match(errJson.message, /clé privée/i);

    // Dedicated strict rate-limited server to verify HTTP 429 + Retry-After
    const limitedIndex = new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI });
    const limitedServer = createAppServer({
      index: limitedIndex,
      provider: createProvider({ provider: 'retrieval' }),
      rateLimiter: new SlidingWindowRateLimiter({ rpmLimit: 1, rphLimit: 5 }),
    });
    await new Promise((resolve) => limitedServer.listen(0, '127.0.0.1', resolve));
    const limitedPort = limitedServer.address().port;
    try {
      const first = await fetch(`http://127.0.0.1:${limitedPort}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'How do I deploy a VM?', lang: 'en' }),
      });
      assert.equal(first.status, 200);
      await first.text();

      const second = await fetch(`http://127.0.0.1:${limitedPort}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'How do I deploy a VM?', lang: 'en' }),
      });
      assert.equal(second.status, 429);
      assert.ok(Number(second.headers.get('retry-after')) >= 1);
    } finally {
      await new Promise((resolve) => limitedServer.close(resolve));
    }
  });

  it('streams through openai_compatible adapter with llmConnected=true, PII masking, untrusted-data framing, and sanitized errors', async () => {
    /** @type {Array<{ url: string, body: Record<string, unknown> }>} */
    const captured = [];
    const mockFetch = async (url, init) => {
      captured.push({ url: String(url), body: JSON.parse(String(init.body)) });
      const ssePayload = [
        'data: {"choices":[{"delta":{"content":"Use [Virtual Machines](/public-cloud/compute/vms/)."}}]}\n\n',
        'data: {"choices":[],"usage":{"prompt_tokens":120,"completion_tokens":24}}\n\n',
        'data: [DONE]\n\n',
      ].join('');
      return new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode(ssePayload));
            controller.close();
          },
        }),
        { status: 200, headers: { 'Content-Type': 'text/event-stream' } }
      );
    };

    const provider = createProvider({
      provider: 'openai_compatible',
      model: 'local-qwen',
      baseUrl: 'http://vllm.ai.svc.cluster.local:8000/v1',
      apiKey: 'secret-provider-key-xyz',
      allowInternalUrl: true,
      fetchImpl: mockFetch,
    });
    assert.equal(provider.mode, 'llm');
    assert.equal(provider.llmConnected, true);

    const budgetGuard = new DailyBudgetGuard({ dailyBudgetUsd: 1.0 });
    const mockServer = createAppServer({
      index: new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI }),
      provider,
      budgetGuard,
    });
    await new Promise((resolve) => mockServer.listen(0, '127.0.0.1', resolve));
    const port = mockServer.address().port;

    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: 'How do I deploy a VM for alice@example.com from 203.0.113.5?',
          lang: 'en',
        }),
      });
      assert.equal(res.status, 200);
      const events = parseSseEvents(await res.text());
      assert.equal(events[0].data.mode, 'llm');
      assert.equal(events[0].data.llmConnected, true);

      const answer = events
        .filter((e) => e.event === 'delta')
        .map((e) => e.data.text)
        .join('');
      assert.ok(answer.includes('Virtual Machines'));

      const done = events.find((e) => e.event === 'done');
      assert.equal(done.data.usage.inputTokens, 120);
      assert.equal(done.data.usage.outputTokens, 24);

      // Verify PII masking & untrusted-data delimiters sent to upstream provider
      assert.equal(captured.length, 1);
      const userMsg = captured[0].body.messages.at(-1).content;
      assert.ok(userMsg.includes('<zcp_documentation_context>'));
      assert.ok(userMsg.includes('<user_question>'));
      assert.ok(!userMsg.includes('alice@example.com'));
      assert.ok(!userMsg.includes('203.0.113.5'));
      assert.ok(userMsg.includes('[REDACTED_EMAIL]'));
      assert.ok(userMsg.includes('[REDACTED_IP]'));
    } finally {
      await new Promise((resolve) => mockServer.close(resolve));
    }

    // Verify failing upstream returns sanitized error without leaking API key or upstream body
    const failingProvider = createProvider({
      provider: 'openai_compatible',
      model: 'local-qwen',
      baseUrl: 'http://vllm.ai.svc.cluster.local:8000/v1',
      apiKey: 'super-secret-upstream-key',
      allowInternalUrl: true,
      fetchImpl: async () =>
        new Response('internal stack trace super-secret-upstream-key', { status: 502 }),
    });
    const failServer = createAppServer({
      index: new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI }),
      provider: failingProvider,
    });
    await new Promise((resolve) => failServer.listen(0, '127.0.0.1', resolve));
    const failPort = failServer.address().port;
    try {
      const res = await fetch(`http://127.0.0.1:${failPort}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'How do I deploy a VM?', lang: 'en' }),
      });
      assert.equal(res.status, 200);
      const raw = await res.text();
      assert.ok(!raw.includes('super-secret-upstream-key'));
      assert.ok(!raw.includes('internal stack trace'));
      const events = parseSseEvents(raw);
      const errEvent = events.find((e) => e.event === 'error');
      assert.ok(errEvent && errEvent.data.code === 'provider_error');
    } finally {
      await new Promise((resolve) => failServer.close(resolve));
    }
  });
});

describe('Zstra retrieval upgrades: real OpenAPI cURL, bilingual synonyms, software demotion, multi-turn, citations, and Anthropic/Gemini adapters', () => {
  const realOpenApi = JSON.parse(readFileSync(REAL_OPENAPI_PATH, 'utf8'));

  it('builds accurate example cURL across real customer.openapi.json auth modes and request bodies', () => {
    const patCurl = buildExampleCurl('GET', '/v1/accounts', 'pat', false);
    assert.ok(patCurl.includes('$ZCP_API_TOKEN'));
    assert.ok(!patCurl.includes('$ZCP_SESSION_TOKEN'));
    assert.ok(!patCurl.includes('Content-Type'));
    assert.ok(!patCurl.includes("-d '{}'"));

    const sessionNoBody = buildExampleCurl('POST', '/v1/accounts/personal', 'session', false);
    assert.ok(sessionNoBody.includes('$ZCP_SESSION_TOKEN'));
    assert.ok(!sessionNoBody.includes('$ZCP_API_TOKEN'));
    assert.match(sessionNoBody, /Console Session JWT/i);
    assert.ok(!sessionNoBody.includes('Content-Type'));
    assert.ok(!sessionNoBody.includes("-d '{}'"));

    const sessionMfaBody = buildExampleCurl(
      'PUT',
      '/v1/accounts/{accountId}/authentication-policy',
      'session+mfa',
      true
    );
    assert.ok(sessionMfaBody.includes('$ZCP_SESSION_TOKEN'));
    assert.ok(!sessionMfaBody.includes('$ZCP_API_TOKEN'));
    assert.match(sessionMfaBody, /MFA/i);
    assert.ok(sessionMfaBody.includes('Content-Type: application/json'));
    assert.ok(sessionMfaBody.includes("-d '{}'"));

    const publicBody = buildExampleCurl('POST', '/v1/public/captcha/verify', 'public', true);
    assert.ok(!publicBody.includes('Authorization:'));
    assert.ok(publicBody.includes('Content-Type: application/json'));
    assert.ok(publicBody.includes("-d '{}'"));

    const realIndex = new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: realOpenApi });
    assert.ok(realIndex.apiOperations.length > 200);

    const patOps = realIndex.apiOperations.filter((op) => op.auth === 'pat');
    const sessionOps = realIndex.apiOperations.filter((op) => op.auth === 'session');
    const sessionMfaOps = realIndex.apiOperations.filter((op) => op.auth === 'session+mfa');
    const publicOps = realIndex.apiOperations.filter((op) => op.auth === 'public');

    assert.ok(patOps.length > 0, 'real OpenAPI should have PAT operations');
    assert.ok(sessionOps.length > 0, 'real OpenAPI should have session-only operations');
    assert.ok(sessionMfaOps.length > 0, 'real OpenAPI should have session+mfa operations');
    assert.ok(publicOps.length > 0, 'real OpenAPI should have public operations');

    for (const op of patOps) {
      assert.ok(
        op.exampleCurl.includes('$ZCP_API_TOKEN'),
        `${op.operationId} should use PAT token`
      );
    }
    for (const op of sessionOps) {
      assert.ok(
        op.exampleCurl.includes('$ZCP_SESSION_TOKEN'),
        `${op.operationId} should use session token`
      );
      assert.ok(
        !op.exampleCurl.includes('$ZCP_API_TOKEN'),
        `${op.operationId} must not suggest PAT`
      );
    }
    for (const op of sessionMfaOps) {
      assert.ok(
        op.exampleCurl.includes('$ZCP_SESSION_TOKEN'),
        `${op.operationId} should use session token`
      );
      assert.match(op.exampleCurl, /MFA/i, `${op.operationId} should note MFA requirement`);
    }
    for (const op of publicOps) {
      assert.ok(
        !op.exampleCurl.includes('Authorization:'),
        `${op.operationId} must omit Authorization header`
      );
    }

    const postWithoutBody = realIndex.apiOperations.find(
      (op) => op.method === 'POST' && !op.hasRequestBody
    );
    assert.ok(postWithoutBody, 'real OpenAPI should have POST ops without requestBody');
    assert.ok(!postWithoutBody.exampleCurl.includes('Content-Type'));
    assert.ok(!postWithoutBody.exampleCurl.includes("-d '{}'"));

    const postWithBody = realIndex.apiOperations.find(
      (op) => op.method === 'POST' && op.hasRequestBody
    );
    assert.ok(postWithBody, 'real OpenAPI should have POST ops with requestBody');
    assert.ok(postWithBody.exampleCurl.includes('Content-Type: application/json'));
  });

  it('stems short English cloud plurals and Canadian French inflections without deflating matchedRatio', () => {
    assert.equal(lightStem('vms'), 'vm');
    assert.equal(lightStem('ips'), 'ip');
    assert.equal(lightStem('keys'), 'key');
    assert.equal(lightStem('tags'), 'tag');
    assert.equal(lightStem('vpcs'), 'vpc');
    assert.equal(lightStem('acls'), 'acl');
    assert.equal(lightStem('reseaux'), 'reseau');
    assert.equal(lightStem('journaux'), 'journal');
    assert.equal(lightStem('compartiments'), 'compartiment');
    assert.equal(lightStem('grappes'), 'grappe');
    assert.equal(lightStem('cles'), 'cle');
    assert.equal(lightStem('jetons'), 'jeton');
    assert.equal(lightStem('factures'), 'facture');
    assert.equal(lightStem('certificats'), 'certificat');

    // Adding stems/synonyms must keep one canonical concept per query term
    const concepts = buildQueryConcepts('deploying vms');
    assert.equal(concepts.length, 2);

    const index = new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: realOpenApi });
    const hits = index.searchDocs({ query: 'vms', lang: 'en' });
    assert.ok(hits.length > 0);
    assert.equal(hits[0].route, '/public-cloud/compute/vms/');
    assert.equal(hits[0].matchedRatio, 1);

    // French queries match English OpenAPI operations via bilingual synonym dictionary
    const frVmOps = index.searchApiOperations({ query: 'lister machines virtuelles' });
    assert.ok(
      frVmOps.some(
        (op) => op.path.includes('/instances') || op.service.toLowerCase().includes('compute')
      ),
      'French VM query should recall English Compute/Instances OpenAPI ops'
    );

    const frBucketOps = index.searchApiOperations({ query: 'compartiments stockage objet s3' });
    assert.ok(
      frBucketOps.some(
        (op) =>
          op.path.toLowerCase().includes('bucket') ||
          op.path.toLowerCase().includes('object-storage') ||
          op.service.toLowerCase().includes('object')
      ),
      'French object storage query should recall English S3/Bucket OpenAPI ops'
    );

    const frK8sOps = index.searchApiOperations({ query: 'grappe kubernetes' });
    assert.ok(
      frK8sOps.some(
        (op) =>
          op.path.toLowerCase().includes('kubernetes') ||
          op.service.toLowerCase().includes('kubernetes')
      ),
      'French Kubernetes query should recall English Kubernetes OpenAPI ops'
    );
  });

  it('demotes software/ guides for general cloud queries unless a software product is named', () => {
    const docsWithSoftware = [
      ...FIXTURE_DOCS,
      {
        route: '/software/northstar/users/projects-and-boards/',
        url: '/software/northstar/users/projects-and-boards/',
        lang: 'en',
        version: 'current',
        section: 'Products',
        title: 'Projects and Boards',
        description: 'Manage projects, permissions, and virtual machine tasks in NorthStar.',
        headings: ['Projects and Boards'],
        chunks: [
          {
            heading: 'Projects and Boards',
            text: 'Create projects, track virtual machine tasks, and manage team permissions in NorthStar boards.',
            codeBlocks: [],
          },
        ],
      },
      {
        route: '/public-cloud/projects/',
        url: '/public-cloud/projects/',
        lang: 'en',
        version: 'current',
        section: 'Products',
        title: 'Projects',
        description: 'Organize ZCP cloud resources, virtual machines, and permissions by project.',
        headings: ['Projects'],
        chunks: [
          {
            heading: 'Projects',
            text: 'Create projects to organize ZCP cloud resources and manage team permissions.',
            codeBlocks: [],
          },
        ],
      },
    ];

    const index = new DocsKnowledgeIndex({ docs: docsWithSoftware, openapi: FIXTURE_OPENAPI });
    const generalHits = index.searchDocs({ query: 'projects team permissions', lang: 'en' });
    assert.equal(generalHits[0].route, '/public-cloud/projects/');

    const northstarHits = index.searchDocs({
      query: 'northstar projects boards',
      lang: 'en',
    });
    assert.equal(northstarHits[0].route, '/software/northstar/users/projects-and-boards/');
  });

  it('tightens API intent gating so ordinary prose does not force API mode', () => {
    assert.equal(isApiIntentQuery('How do I get started on ZCP?'), false);
    assert.equal(isApiIntentQuery('How do I delete a database?'), false);
    assert.equal(isApiIntentQuery('How do I deploy a virtual machine?'), false);
    assert.equal(isApiIntentQuery('How do I call GET /v1/instances?'), true);
    assert.equal(isApiIntentQuery('Show me a curl example for buckets'), true);
    assert.equal(isApiIntentQuery('Why did I get HTTP 403 error?'), true);
    assert.equal(isApiIntentQuery('How do I use the ZCP SDK or MCP server?'), true);
    assert.equal(isApiIntentQuery('How do I authenticate with a Personal API Token?'), true);
  });

  it('blends prior turn context for short/referential follow-up questions in EN and FR', async () => {
    const docsWithRegions = [
      ...FIXTURE_DOCS,
      {
        route: '/public-cloud/getting-started/regions/',
        url: '/public-cloud/getting-started/regions/',
        lang: 'en',
        version: 'current',
        section: 'Getting Started',
        title: 'Regions',
        description: 'Canadian cloud regions in Montreal (YUL-1) and Ottawa (YOW-1).',
        headings: ['Montreal (YUL-1)', 'Ottawa (YOW-1)'],
        chunks: [
          {
            heading: 'Ottawa (YOW-1)',
            text: 'Ottawa (YOW-1) provides virtual machines, block storage, and S3 object storage in Ontario.',
            codeBlocks: [],
          },
        ],
      },
    ];

    const enFollowup = buildContextualQuery('What about Ottawa?', [
      { role: 'user', content: 'Where can I deploy virtual machines in Montreal?' },
    ]);
    assert.equal(enFollowup.usedHistory, true);
    assert.ok(enFollowup.query.includes('virtual'));

    const frFollowup = buildContextualQuery('Et pour Montréal ?', [
      { role: 'user', content: 'Comment déployer une machine virtuelle à Ottawa ?' },
    ]);
    assert.equal(frFollowup.usedHistory, true);
    assert.ok(frFollowup.query.includes('machine'));

    const standalone = buildContextualQuery(
      'How do I launch a quantum satellite orbital laser on Mars?',
      [{ role: 'user', content: 'How do I deploy a VM?' }]
    );
    assert.equal(standalone.usedHistory, false);

    // End-to-end follow-up ask over HTTP SSE ("How do I revoke it?" after PAT question)
    const revIndex = new DocsKnowledgeIndex({ docs: docsWithRegions, openapi: FIXTURE_OPENAPI });
    const revServer = createAppServer({
      index: revIndex,
      provider: createProvider({ provider: 'retrieval' }),
    });
    await new Promise((resolve) => revServer.listen(0, '127.0.0.1', resolve));
    const port = revServer.address().port;
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: 'What about Ottawa?',
          lang: 'en',
          history: [{ role: 'user', content: 'Where can I deploy virtual machines in Montreal?' }],
        }),
      });
      assert.equal(res.status, 200);
      const events = parseSseEvents(await res.text());
      const done = events.find((e) => e.event === 'done');
      assert.equal(done.data.grounded, true);
      const citations = events.filter((e) => e.event === 'citation');
      assert.ok(
        citations.some((c) => c.data.url === '/public-cloud/getting-started/regions/'),
        'Follow-up should resolve Regions doc with Ottawa context'
      );
    } finally {
      await new Promise((resolve) => revServer.close(resolve));
    }
  });

  it('canonicalizes and deduplicates citations while preserving both doc and API citations up to 5', () => {
    assert.equal(
      canonicalizeCitationUrl('/public-cloud/compute/vms'),
      canonicalizeCitationUrl('https://docs.zcp.zsoftly.ca/public-cloud/compute/vms/')
    );

    const citations = buildCitations(
      [
        {
          title: 'Doc 1',
          url: '/public-cloud/compute/vms/',
          section: 'Products',
          excerpt: 'One',
        },
        {
          // Duplicate of Doc 1 via absolute URL without trailing slash
          title: 'Doc 1 Duplicate',
          url: 'https://docs.zcp.zsoftly.ca/public-cloud/compute/vms',
          section: 'Products',
          excerpt: 'Dup',
        },
        {
          title: 'Doc 2',
          url: '/public-cloud/api/authentication/',
          section: 'Developers',
          excerpt: 'Two',
        },
        {
          title: 'Doc 3',
          url: '/public-cloud/storage/object-storage/',
          section: 'Products',
          excerpt: 'Three',
        },
      ],
      [
        {
          method: 'GET',
          path: '/v1/instances',
          service: 'Compute',
          summary: 'List instances',
          referenceUrl: 'https://api.zcp.zsoftly.ca/v1/docs#tag/compute/get/v1/instances',
        },
        {
          method: 'POST',
          path: '/v1/instances',
          service: 'Compute',
          summary: 'Create instance',
          referenceUrl: 'https://api.zcp.zsoftly.ca/v1/docs#tag/compute/post/v1/instances',
        },
      ]
    );

    assert.equal(citations.length, 5, 'Should emit 3 unique docs + 2 API operations (max 5)');
    assert.equal(citations.filter((c) => c.section === 'API Reference').length, 2);
    assert.equal(
      citations.filter((c) => c.url.includes('/public-cloud/compute/vms')).length,
      1,
      'Duplicate doc URL must be deduplicated across relative/absolute forms'
    );
  });

  it('serves V1 archive answers when version="v1" is explicitly requested via /api/zstra/ask', async () => {
    const v1Index = new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI });
    const v1Server = createAppServer({
      index: v1Index,
      provider: createProvider({ provider: 'retrieval' }),
    });
    await new Promise((resolve) => v1Server.listen(0, '127.0.0.1', resolve));
    const port = v1Server.address().port;
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: 'How does the legacy cmp wizard work?',
          lang: 'en',
          version: 'v1',
        }),
      });
      assert.equal(res.status, 200);
      const events = parseSseEvents(await res.text());
      assert.equal(events[0].data.version, 'v1');
      assert.equal(events.find((e) => e.event === 'done').data.grounded, true);
      const answer = events
        .filter((e) => e.event === 'delta')
        .map((e) => e.data.text)
        .join('');
      assert.ok(answer.includes('archived V1 documentation'));
      assert.ok(answer.includes('Legacy CMP Instances'));
    } finally {
      await new Promise((resolve) => v1Server.close(resolve));
    }
  });

  it('streams cleanly through mocked anthropic and gemini provider adapters', async () => {
    // 1. Anthropic adapter
    const anthropicRequests = [];
    const anthropicProvider = createProvider({
      provider: 'anthropic',
      model: 'claude-3-5-haiku-latest',
      baseUrl: 'http://anthropic-mock.local:8080',
      apiKey: 'mock-anthropic-key',
      allowInternalUrl: true,
      fetchImpl: async (url, init) => {
        anthropicRequests.push({
          url: String(url),
          headers: init.headers,
          body: JSON.parse(String(init.body)),
        });
        const sse = [
          'event: message_start\ndata: {"type":"message_start","message":{"usage":{"input_tokens":85}}}\n\n',
          'event: content_block_delta\ndata: {"type":"content_block_delta","delta":{"type":"text_delta","text":"Deploy VMs via "}}\n\n',
          'event: content_block_delta\ndata: {"type":"content_block_delta","delta":{"type":"text_delta","text":"[Virtual Machines](/public-cloud/compute/vms/)."}}\n\n',
          'event: message_delta\ndata: {"type":"message_delta","usage":{"output_tokens":19}}\n\n',
        ].join('');
        return new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode(sse));
              controller.close();
            },
          }),
          { status: 200, headers: { 'Content-Type': 'text/event-stream' } }
        );
      },
    });
    assert.equal(anthropicProvider.name, 'anthropic');
    assert.equal(anthropicProvider.mode, 'llm');
    assert.equal(anthropicProvider.llmConnected, true);

    const anthropicServer = createAppServer({
      index: new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI }),
      provider: anthropicProvider,
    });
    await new Promise((resolve) => anthropicServer.listen(0, '127.0.0.1', resolve));
    try {
      const port = anthropicServer.address().port;
      const res = await fetch(`http://127.0.0.1:${port}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'How do I deploy a virtual machine?', lang: 'en' }),
      });
      assert.equal(res.status, 200);
      const events = parseSseEvents(await res.text());
      assert.equal(events[0].data.provider, 'anthropic');
      const answer = events
        .filter((e) => e.event === 'delta')
        .map((e) => e.data.text)
        .join('');
      assert.equal(answer, 'Deploy VMs via [Virtual Machines](/public-cloud/compute/vms/).');
      const done = events.find((e) => e.event === 'done');
      assert.equal(done.data.usage.inputTokens, 85);
      assert.equal(done.data.usage.outputTokens, 19);
      assert.equal(anthropicRequests[0].url, 'http://anthropic-mock.local:8080/v1/messages');
      assert.equal(anthropicRequests[0].headers['x-api-key'], 'mock-anthropic-key');
    } finally {
      await new Promise((resolve) => anthropicServer.close(resolve));
    }

    // 2. Gemini adapter
    const geminiRequests = [];
    const geminiProvider = createProvider({
      provider: 'gemini',
      model: 'gemini-2.5-flash',
      baseUrl: 'http://gemini-mock.local:8080',
      apiKey: 'mock-gemini-key',
      allowInternalUrl: true,
      fetchImpl: async (url, init) => {
        geminiRequests.push({
          url: String(url),
          headers: init.headers,
          body: JSON.parse(String(init.body)),
        });
        const sse = [
          'data: {"candidates":[{"content":{"parts":[{"text":"Use [Object Storage](/public-cloud/storage/object-storage/) "}]}}]}\n\n',
          'data: {"candidates":[{"content":{"parts":[{"text":"with S3 endpoints."}]}}],"usageMetadata":{"promptTokenCount":92,"candidatesTokenCount":14}}\n\n',
        ].join('');
        return new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode(sse));
              controller.close();
            },
          }),
          { status: 200, headers: { 'Content-Type': 'text/event-stream' } }
        );
      },
    });
    assert.equal(geminiProvider.name, 'gemini');
    assert.equal(geminiProvider.mode, 'llm');
    assert.equal(geminiProvider.llmConnected, true);

    const geminiServer = createAppServer({
      index: new DocsKnowledgeIndex({ docs: FIXTURE_DOCS, openapi: FIXTURE_OPENAPI }),
      provider: geminiProvider,
    });
    await new Promise((resolve) => geminiServer.listen(0, '127.0.0.1', resolve));
    try {
      const port = geminiServer.address().port;
      const res = await fetch(`http://127.0.0.1:${port}/api/zstra/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'How do I configure S3 object storage?', lang: 'en' }),
      });
      assert.equal(res.status, 200);
      const events = parseSseEvents(await res.text());
      assert.equal(events[0].data.provider, 'gemini');
      const answer = events
        .filter((e) => e.event === 'delta')
        .map((e) => e.data.text)
        .join('');
      assert.equal(
        answer,
        'Use [Object Storage](/public-cloud/storage/object-storage/) with S3 endpoints.'
      );
      const done = events.find((e) => e.event === 'done');
      assert.equal(done.data.usage.inputTokens, 92);
      assert.equal(done.data.usage.outputTokens, 14);
      assert.equal(
        geminiRequests[0].url,
        'http://gemini-mock.local:8080/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse'
      );
      assert.equal(geminiRequests[0].headers['x-goog-api-key'], 'mock-gemini-key');
    } finally {
      await new Promise((resolve) => geminiServer.close(resolve));
    }
  });
});
