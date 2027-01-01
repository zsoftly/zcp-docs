---
title: SDKs and MCP Servers
description:
  Use the experimental ZCP Core v2 TypeScript SDK, the read-only Customer API MCP server, and the
  public ZCP Documentation MCP server.
---

ZCP provides three developer and AI-assistant integrations built directly from the published OpenAPI
3.1 customer contract (`https://api.zcp.zsoftly.ca/v1/openapi.json`) and public documentation:

1. **Experimental TypeScript SDK** (377 operations across 34 service tags)
2. **Customer Read-Only API MCP** (41 `GET` tools across the 6 personal API token scopes)
3. **Public Read-Only Documentation MCP** (`https://docs.zcp.zsoftly.ca/mcp`, 5 tools, no
   credentials required)

## Experimental TypeScript SDK (Cloudflare Forge 0.5.1)

The TypeScript SDK is generated from the customer OpenAPI 3.1 contract using **Cloudflare Forge
0.5.1** and covers all **377 customer operations across 34 service tags**.

:::note

The TypeScript SDK is currently **experimental**. It is packaged as a ZCP Core release artifact and
is **not yet published to the public npm registry**.

:::

### Requirements and Usage

- Configure both `baseUrl` (`https://api.zcp.zsoftly.ca`) and `token` (a `zcp_pat_*` token for the
  41 read-only PAT operations, or a Console Session JWT for interactive/write operations).
- Install from the Core release artifact tarball provided with your ZCP Core release rather than
  `npm install` from public npm.

```ts
import { createClient } from '@zsoftly/zcp-sdk';

const client = createClient({
  baseUrl: 'https://api.zcp.zsoftly.ca',
  token: process.env.ZCP_TOKEN!,
});

const accounts = await client.accounts.listAccounts();
console.log(accounts);
```

## Customer Read-Only API MCP

The Customer API MCP exposes **41 strictly read-only `GET` tools** mapped 1-to-1 to the 6 personal
API token (`zcp_pat_*`) read scopes:

| PAT Read Scope | What the Customer API MCP Can Read                                                 |
| -------------- | ---------------------------------------------------------------------------------- |
| `account`      | Account list (`/v1/accounts`) and account activation state                         |
| `billing`      | Billing status, invoices, payment methods, and paginated account usage             |
| `team`         | Organization members and open invitations                                          |
| `domains`      | Registered domains, contacts, name servers, locks, and domain metadata             |
| `dns`          | Public/private DNS zones, record sets, DNSSEC status, and reverse DNS (PTR)        |
| `certificates` | Managed and imported TLS certificate metadata and attachments (never private keys) |

### Explicit Limitations

- **Read-only only**: No mutations (`POST`, `PUT`, `PATCH`, `DELETE`) are exposed. Calling any
  unsupported mutation returns `403 token_not_permitted`.
- **Unsupported services in PAT / Customer API MCP**: Compute instances, Networking, Block and
  Object Storage, Managed Databases, Kubernetes, Containers, Container Registry, KMS, Secrets
  Manager, Parameter Store, Tags, Audit/Notifications/Operations, Cost Explorer/Budgets/Savings,
  Orders, Requests, Support Tickets, Publisher Portal, and Native Access are **not** accessible with
  `zcp_pat_*` tokens or the Customer API MCP. Use the Console or an interactive OIDC session for
  those services.
- Manage your tokens in the Console under **My Profile** -> **API tokens**, or inspect token
  management endpoints in the
  [Interactive API Explorer (API Tokens)](https://api.zcp.zsoftly.ca/v1/docs#tag/api-tokens).

## Public Read-Only Documentation MCP

Connect any MCP-compatible AI coding assistant or chat client directly to the public documentation
server at **`https://docs.zcp.zsoftly.ca/mcp`** (Streamable HTTP, JSON-RPC 2.0,
`protocolVersion: "2025-03-26"`).

- **Authentication**: None required. Any `Authorization` header is ignored.
- **Privacy boundary**: Operates exclusively on public documentation and the public customer OpenAPI
  3.1 contract. Never send customer tokens, secrets, or account credentials to this server.

### Available Documentation MCP Tools (5)

| Tool                    | Purpose                                                                       |
| ----------------------- | ----------------------------------------------------------------------------- |
| `search_docs`           | Search published ZCP docs in English or French (`current` V2 by default)      |
| `get_doc_page`          | Fetch full Markdown content and metadata for a route path                     |
| `list_doc_sections`     | List documentation sections and pages for a language and version              |
| `search_api_operations` | Search customer OpenAPI 3.1 operations by query, service tag, or auth mode    |
| `get_api_operation`     | Read parameters, responses, auth mode, and curl example for one `operationId` |

### Quick Test with curl

```bash
# Read MCP discovery metadata
curl -sS "https://docs.zcp.zsoftly.ca/mcp"

# Call search_docs over JSON-RPC 2.0
curl -sS -X POST "https://docs.zcp.zsoftly.ca/mcp" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_docs","arguments":{"query":"certificates","lang":"en","limit":3}}}'
```

## Troubleshooting

- **`npm ERR! 404` when installing `@zsoftly/zcp-sdk`**: The experimental TypeScript SDK is not
  published on public npm yet. Install from the Core release artifact tarball instead.
- **`401 unauthorized`**: Missing, expired, or revoked `zcp_pat_*` token. Check your environment
  variable and confirm the token has not been revoked under **My Profile** -> **API tokens**.
- **`403 token_not_permitted` in SDK or Customer API MCP**: You called a write endpoint or a service
  outside the 6 PAT read scopes (`account`, `billing`, `team`, `domains`, `dns`, `certificates`).
  Switch to a Console Session JWT or perform the action in `https://console.zcp.zsoftly.ca`.
- **`403 recent_auth_required`**: Creating or managing API tokens requires a verified second factor
  within the last 15 minutes (`900s`).
- **`429 Too Many Requests`**: Back off exponentially. On authentication failure, 20 failed PAT
  checks in one minute temporarily block your source IP.

See also: [API Authentication](/public-cloud/api/authentication/),
[API Reference](/public-cloud/api/reference/),
[Security and Authentication Architecture](/architecture/security-and-auth/).
