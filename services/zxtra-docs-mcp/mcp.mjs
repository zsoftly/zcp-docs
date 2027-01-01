/**
 * Read-only Streamable HTTP MCP JSON-RPC 2.0 server (`protocolVersion: "2025-03-26"`).
 *
 * Completely separate from the authenticated customer API MCP. Requires no credentials,
 * ignores any Authorization header, and exposes strictly read-only documentation and
 * customer OpenAPI lookup tools and resources.
 */

import { detectSensitiveInput } from './privacy.mjs';

export const MCP_PROTOCOL_VERSION = '2025-03-26';
export const MCP_SERVER_NAME = 'zcp-docs-mcp';
export const MCP_SERVER_VERSION = '2.0.0';
export const MCP_PUBLIC_ENDPOINT = 'https://docs.zcp.zsoftly.ca/mcp';

const READ_ONLY_ANNOTATIONS = Object.freeze({
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
});

export const MCP_TOOLS = Object.freeze([
  {
    name: 'search_docs',
    description:
      'Search published ZSoftly Cloud Platform (ZCP) documentation pages in English or French. Archived V1 pages are excluded unless version="v1" is explicitly requested.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['query'],
      properties: {
        query: { type: 'string', minLength: 1, maxLength: 500, description: 'Search query' },
        lang: { type: 'string', enum: ['en', 'fr'], default: 'en' },
        version: { type: 'string', enum: ['current', 'v1'], default: 'current' },
        section: { type: 'string', maxLength: 100, description: 'Optional section filter' },
        limit: { type: 'integer', minimum: 1, maximum: 12, default: 5 },
      },
    },
  },
  {
    name: 'get_doc_page',
    description:
      'Fetch the full Markdown content and metadata of a ZCP documentation page by route path.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['path'],
      properties: {
        path: {
          type: 'string',
          minLength: 1,
          maxLength: 512,
          description: 'Documentation route path, e.g. /public-cloud/compute/vms/',
        },
        lang: { type: 'string', enum: ['en', 'fr'] },
      },
    },
  },
  {
    name: 'list_doc_sections',
    description:
      'List documentation sections and pages available for a language and documentation version.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        lang: { type: 'string', enum: ['en', 'fr'], default: 'en' },
        version: { type: 'string', enum: ['current', 'v1'], default: 'current' },
      },
    },
  },
  {
    name: 'search_api_operations',
    description:
      'Search customer-facing ZCP OpenAPI 3.1 operations by query, service tag, or authentication mode. Staff and internal endpoints are never exposed.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['query'],
      properties: {
        query: {
          type: 'string',
          minLength: 1,
          maxLength: 500,
          description: 'Search query for API endpoints or operations',
        },
        service: {
          type: 'string',
          maxLength: 100,
          description: 'Optional service tag (e.g. Compute, Networking, Storage, IAM)',
        },
        auth: {
          type: 'string',
          maxLength: 50,
          description: 'Optional auth mode filter (public, pat, session, mfa)',
        },
        limit: { type: 'integer', minimum: 1, maximum: 15, default: 5 },
      },
    },
  },
  {
    name: 'get_api_operation',
    description:
      'Get full documentation, parameters, responses, auth mode, and curl example for one customer OpenAPI operation by operationId.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['operationId'],
      properties: {
        operationId: { type: 'string', minLength: 1, maxLength: 200 },
      },
    },
  },
]);

/**
 * Returns discovery metadata for `GET /mcp`.
 *
 * @returns {Record<string, unknown>}
 */
export function getMcpDiscoveryMetadata() {
  return {
    name: MCP_SERVER_NAME,
    version: MCP_SERVER_VERSION,
    protocolVersion: MCP_PROTOCOL_VERSION,
    readOnly: true,
    authentication: 'none',
    endpoint: MCP_PUBLIC_ENDPOINT,
    tools: MCP_TOOLS.map((tool) => ({
      name: tool.name,
      description: tool.description,
      annotations: tool.annotations,
    })),
    resources: [
      {
        uri: 'zcp-docs://llms.txt',
        name: 'ZCP llms.txt index',
        mimeType: 'text/markdown',
      },
      {
        uri: 'zcp-docs://openapi.json',
        name: 'ZCP Customer OpenAPI 3.1 Specification',
        mimeType: 'application/json',
      },
      {
        uriTemplate: 'zcp-docs://page/<route>',
        name: 'ZCP Documentation Page Markdown',
        mimeType: 'text/markdown',
      },
    ],
  };
}

/**
 * Handles a single JSON-RPC 2.0 MCP request body.
 *
 * @param {unknown} payload
 * @param {import('./index.mjs').DocsKnowledgeIndex} index
 * @returns {{ status: number, body: Record<string, unknown> | null }}
 */
export function handleMcpJsonRpc(payload, index) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      status: 400,
      body: jsonRpcError(null, -32600, 'Invalid Request: body must be a JSON-RPC 2.0 object.'),
    };
  }

  const req = /** @type {Record<string, unknown>} */ (payload);
  const id = req.id !== undefined ? req.id : null;

  if (req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
    return {
      status: 400,
      body: jsonRpcError(
        id,
        -32600,
        'Invalid Request: jsonrpc "2.0" and string method are required.'
      ),
    };
  }

  const method = req.method;
  const params =
    req.params && typeof req.params === 'object' && !Array.isArray(req.params)
      ? /** @type {Record<string, unknown>} */ (req.params)
      : {};

  // Notifications have no response body (HTTP 202 Accepted in Streamable HTTP MCP)
  if (method === 'notifications/initialized' || method.startsWith('notifications/')) {
    return { status: 202, body: null };
  }

  switch (method) {
    case 'initialize':
      return {
        status: 200,
        body: jsonRpcResult(id, {
          protocolVersion: MCP_PROTOCOL_VERSION,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
          },
          serverInfo: {
            name: MCP_SERVER_NAME,
            version: MCP_SERVER_VERSION,
          },
          instructions:
            'Read-only ZSoftly Cloud Platform (ZCP) documentation and customer OpenAPI server. No authentication required.',
        }),
      };

    case 'ping':
      return { status: 200, body: jsonRpcResult(id, {}) };

    case 'tools/list':
      return { status: 200, body: jsonRpcResult(id, { tools: MCP_TOOLS }) };

    case 'tools/call':
      return handleToolsCall(id, params, index);

    case 'resources/list':
      return {
        status: 200,
        body: jsonRpcResult(id, {
          resources: listMcpResources(index),
        }),
      };

    case 'resources/templates/list':
      return {
        status: 200,
        body: jsonRpcResult(id, {
          resourceTemplates: [
            {
              uriTemplate: 'zcp-docs://page/{route}',
              name: 'ZCP Documentation Page',
              description: 'Read any published ZCP documentation page as Markdown.',
              mimeType: 'text/markdown',
            },
          ],
        }),
      };

    case 'resources/read':
      return handleResourcesRead(id, params, index);

    default:
      return {
        status: 200,
        body: jsonRpcError(
          id,
          -32601,
          `Method not found or not allowed on read-only docs MCP: ${method}`
        ),
      };
  }
}

function handleToolsCall(id, params, index) {
  const name = typeof params.name === 'string' ? params.name : '';
  const args =
    params.arguments && typeof params.arguments === 'object' && !Array.isArray(params.arguments)
      ? /** @type {Record<string, unknown>} */ (params.arguments)
      : {};

  // Reject secrets in any string argument before processing
  for (const val of Object.values(args)) {
    if (typeof val === 'string' && detectSensitiveInput(val).blocked) {
      return {
        status: 200,
        body: jsonRpcResult(id, {
          isError: true,
          content: [
            {
              type: 'text',
              text: 'Refused: tool arguments must not contain API tokens, passwords, or private keys.',
            },
          ],
        }),
      };
    }
  }

  switch (name) {
    case 'search_docs': {
      if (typeof args.query !== 'string' || !args.query.trim()) {
        return {
          status: 200,
          body: jsonRpcError(id, -32602, 'search_docs requires a non-empty "query".'),
        };
      }
      const hits = index
        .searchDocs({
          query: args.query,
          lang: args.lang === 'fr' ? 'fr' : 'en',
          version: args.version === 'v1' ? 'v1' : 'current',
          section: typeof args.section === 'string' ? args.section : undefined,
          limit: typeof args.limit === 'number' ? args.limit : 5,
        })
        .map(({ doc: _doc, ...rest }) => rest);

      return { status: 200, body: toolSuccess(id, { results: hits, count: hits.length }) };
    }

    case 'get_doc_page': {
      if (typeof args.path !== 'string' || !args.path.trim()) {
        return {
          status: 200,
          body: jsonRpcError(id, -32602, 'get_doc_page requires a non-empty "path".'),
        };
      }
      const lang = args.lang === 'fr' ? 'fr' : args.lang === 'en' ? 'en' : undefined;
      const page = index.getDocPage(args.path, lang);
      if (!page) {
        return {
          status: 200,
          body: jsonRpcResult(id, {
            isError: true,
            content: [{ type: 'text', text: `Documentation page not found: ${args.path}` }],
          }),
        };
      }
      const { chunks: _chunks, ...publicPage } = page;
      return { status: 200, body: toolSuccess(id, publicPage) };
    }

    case 'list_doc_sections': {
      const sections = index.listDocSections({
        lang: args.lang === 'fr' ? 'fr' : 'en',
        version: args.version === 'v1' ? 'v1' : 'current',
      });
      return { status: 200, body: toolSuccess(id, { sections, totalSections: sections.length }) };
    }

    case 'search_api_operations': {
      if (typeof args.query !== 'string' || !args.query.trim()) {
        return {
          status: 200,
          body: jsonRpcError(id, -32602, 'search_api_operations requires a non-empty "query".'),
        };
      }
      const operations = index.searchApiOperations({
        query: args.query,
        service: typeof args.service === 'string' ? args.service : undefined,
        auth: typeof args.auth === 'string' ? args.auth : undefined,
        limit: typeof args.limit === 'number' ? args.limit : 5,
      });
      return { status: 200, body: toolSuccess(id, { operations, count: operations.length }) };
    }

    case 'get_api_operation': {
      if (typeof args.operationId !== 'string' || !args.operationId.trim()) {
        return {
          status: 200,
          body: jsonRpcError(id, -32602, 'get_api_operation requires a non-empty "operationId".'),
        };
      }
      const op = index.getApiOperation(args.operationId);
      if (!op) {
        return {
          status: 200,
          body: jsonRpcResult(id, {
            isError: true,
            content: [
              { type: 'text', text: `Customer API operation not found: ${args.operationId}` },
            ],
          }),
        };
      }
      return { status: 200, body: toolSuccess(id, op) };
    }

    default:
      return {
        status: 200,
        body: jsonRpcError(id, -32602, `Unknown or unsupported read-only tool: ${name}`),
      };
  }
}

function listMcpResources(index) {
  const resources = [
    {
      uri: 'zcp-docs://llms.txt',
      name: 'ZCP llms.txt',
      description: 'Concise AI discovery index for ZSoftly Cloud Platform documentation.',
      mimeType: 'text/markdown',
    },
    {
      uri: 'zcp-docs://openapi.json',
      name: 'ZCP Customer OpenAPI 3.1',
      description: 'Sanitized customer-facing OpenAPI specification (no staff/internal routes).',
      mimeType: 'application/json',
    },
  ];

  // Include current non-V1 documentation pages as directly readable resources
  for (const doc of index.docs) {
    if (doc.version === 'v1') continue;
    const cleanRoute = doc.route.replace(/^\/+|\/+$/g, '');
    resources.push({
      uri: `zcp-docs://page/${cleanRoute}`,
      name: doc.title,
      description: doc.description || `${doc.section} (${doc.lang})`,
      mimeType: 'text/markdown',
    });
  }

  return resources;
}

function handleResourcesRead(id, params, index) {
  const uri = typeof params.uri === 'string' ? params.uri.trim() : '';
  if (!uri) {
    return {
      status: 200,
      body: jsonRpcError(id, -32602, 'resources/read requires a "uri" string.'),
    };
  }

  if (uri === 'zcp-docs://llms.txt') {
    return {
      status: 200,
      body: jsonRpcResult(id, {
        contents: [
          {
            uri,
            mimeType: 'text/markdown',
            text: index.getLlmsTxt(),
          },
        ],
      }),
    };
  }

  if (uri === 'zcp-docs://openapi.json') {
    return {
      status: 200,
      body: jsonRpcResult(id, {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: index.getSanitizedOpenApiJson(),
          },
        ],
      }),
    };
  }

  if (uri.startsWith('zcp-docs://page/')) {
    const rawRoute = uri.slice('zcp-docs://page/'.length);
    const page = index.getDocPage(`/${rawRoute}`);
    if (!page) {
      return {
        status: 200,
        body: jsonRpcError(id, -32002, `Documentation resource not found: ${uri}`),
      };
    }
    return {
      status: 200,
      body: jsonRpcResult(id, {
        contents: [
          {
            uri,
            mimeType: 'text/markdown',
            text: page.markdown,
          },
        ],
      }),
    };
  }

  return {
    status: 200,
    body: jsonRpcError(id, -32002, `Unknown resource URI: ${uri}`),
  };
}

function toolSuccess(id, data) {
  return jsonRpcResult(id, {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
  });
}

function jsonRpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: '2.0', id, error: { code, message } };
}
