---
title: Authentication
sidebar_position: 1
description:
  Understand canonical ZCP V2 hosts, public endpoints, personal API tokens (zcp_pat_*), interactive
  OIDC sessions, recent MFA step-up (900s), error shapes, pagination, and rate limits.
---

The ZSoftly Cloud API (`https://api.zcp.zsoftly.ca`) separates unauthenticated public routes,
read-only personal API tokens (`zcp_pat_*`), interactive console OIDC sessions, and recent MFA
step-up checks.

## Canonical Hosts and Legacy Aliases

| Service             | Canonical V2 Host                | Retained Legacy Alias | Notes                                                  |
| ------------------- | -------------------------------- | --------------------- | ------------------------------------------------------ |
| Customer REST API   | `https://api.zcp.zsoftly.ca`     | None (use canonical)  | All customer endpoints live under `/v1/*`              |
| Web Console         | `https://console.zcp.zsoftly.ca` | `cloud.zsoftly.ca`    | Interactive browser sign-in and write workflows        |
| Identity Provider   | `https://id.zcp.zsoftly.ca`      | `id.zsoftly.ca`       | OIDC authentication and second-factor MFA verification |
| Documentation & MCP | `https://docs.zcp.zsoftly.ca`    | None                  | Public docs and read-only Docs MCP at `/mcp`           |

## Authentication Modes

| Mode                         | Credential                                    | What It Allows                                                                                                       |
| ---------------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Public endpoints**         | None                                          | Unauthenticated reads under `/v1/public/*` (regional availability, public metadata)                                  |
| **Personal API tokens**      | `Authorization: Bearer zcp_pat_...`           | Single-account, read-only `GET` requests across 41 endpoints in 6 scopes (max 365 days)                              |
| **Interactive OIDC session** | Session JWT (`id.zcp.zsoftly.ca`)             | Full read and write console actions governed by your account RBAC role                                               |
| **Recent MFA step-up**       | Verified second factor within `900s` (15 min) | Required for sensitive actions (API tokens, DNSSEC/zone deletion, IAM, domain transfers, secret reveal, native keys) |

Staff tokens (`zcp_sat_*`) are VPN-gated operator credentials and are isolated from public customer
workflows. See [Security and Authentication Architecture](/architecture/security-and-auth/) for the
full boundary model.

## Public Endpoints

Routes under `/v1/public/*` require no credentials and can be called directly over HTTPS:

```bash
curl -sS "https://api.zcp.zsoftly.ca/v1/openapi.json"
```

## Personal API Tokens (`zcp_pat_*`)

Create personal API tokens in the Console under **My Profile** -> **API tokens**. Each token is
strictly read-only, scoped to a single account, and expires after at most **365 days**.

### Before You Start

- A ZCP account that you own or belong to. A token reads only the account selected at creation.
- A verified second sign-in factor within the last 15 minutes (`900s`).

### Create a Token

A signed-in user creates the token in the Console. A token cannot create another token.

1. Sign in at `https://console.zcp.zsoftly.ca`.
2. Open **My Profile** -> **API tokens**.
3. Under **Create a token**, enter a unique **Token name** and select one **Account**.
4. Select only the read scopes your integration needs (`account`, `billing`, `team`, `domains`,
   `dns`, `certificates`).
5. Choose an expiry up to **365 days** and select **Create token**. Complete the MFA step-up prompt
   if your last second-factor check is older than `900s`.
6. Copy and save the token in your secret store. The secret portion is shown once.

A token has the prefix `zcp_pat_`, followed by a 32-character token ID (safe to log for
identification) and the secret suffix:

```text
zcp_pat_0f3a6c2e9b8d4f1a7c5e3b2d1f0a9e8c_<43 characters>
```

### Send the Token

Set `ZCP_API` to `https://api.zcp.zsoftly.ca` without a trailing slash and pass the token in the
`Authorization` header:

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" "$ZCP_API/v1/accounts"
```

### Exact 6 PAT Read Scopes (41 `GET` Endpoints)

A `zcp_pat_*` token can only send `GET` requests to the 41 approved read-only endpoints across these
6 scopes (`{id}` is an account ID from `GET /v1/accounts`):

| Scope          | Console Label           | Covered Read-Only `GET` Routes                                                                                                                   |
| -------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `account`      | Account and activation  | `/v1/accounts`, `/v1/accounts/{id}/activation`                                                                                                   |
| `billing`      | Billing and usage       | `/v1/accounts/{id}/billing/status`, `/v1/accounts/{id}/billing/invoices`, `/v1/accounts/{id}/billing/payment-methods`, `/v1/accounts/{id}/usage` |
| `team`         | Members and invitations | `/v1/accounts/{id}/members`, `/v1/accounts/{id}/invitations`                                                                                     |
| `domains`      | Domains                 | `/v1/accounts/{id}/domains` and nested read routes                                                                                               |
| `dns`          | DNS and reverse DNS     | `/v1/accounts/{id}/dns`, `/v1/accounts/{id}/reverse-dns` and nested read routes                                                                  |
| `certificates` | Certificates            | `/v1/accounts/{id}/certificates` and nested read routes (metadata and attachments only, never private keys)                                      |

Each route also enforces your RBAC role in the account. For example, reading billing and usage
requires `owner` or `billing_admin`, and reading organization members requires an authorized role.
If your role does not allow the read, the API returns `404`.

### What a PAT Cannot Do

A `zcp_pat_*` token cannot create, modify, or delete any resource. Any non-`GET` method and any
route outside the 6 scopes above (including Compute, Networking, Storage, Managed Databases,
Kubernetes, Containers, Registry, KMS, Secrets, Parameter Store, Tags, Audit, Cost Explorer,
Budgets, Orders, Requests, Support, Publisher, Native Access, and `/v1/me/*`) returns `403` with
code `token_not_permitted`.

## Interactive Sessions and Recent MFA (`900s`)

Write operations and non-PAT services require an interactive OIDC session JWT issued through
`https://id.zcp.zsoftly.ca` for `https://console.zcp.zsoftly.ca`.

Sensitive operations enforce a **900-second (15-minute)** recent MFA window. If your second-factor
verification is older than `900s`, the API returns HTTP `403` with code `recent_auth_required`, and
the Console prompts you to verify your second factor again.

## Error Response Shapes

Check the HTTP status code first, then parse the JSON body. Core v2 endpoints return either a
structured **`CodedApiError`** (with a stable machine-readable `code`) or a flat error object:

```json
// CodedApiError (parse `code` programmatically; message wording may evolve)
{
  "error": "Token is not permitted for this route",
  "code": "token_not_permitted"
}
```

```json
// Flat error shape
{
  "error": "unauthorized"
}
```

Common error codes:

- `400`: Invalid query parameter or JSON payload.
- `401` (`{"error": "unauthorized"}`): Missing, invalid, expired, or revoked credential.
- `403` (`code: "token_not_permitted"`): Route or HTTP method is not permitted for a `zcp_pat_*`
  token.
- `403` (`code: "recent_auth_required"`): Second-factor MFA verification is older than `900s`.
- `404`: Resource or account does not exist, or your account role does not allow access.
- `429`: Rate limit exceeded (see below).
- `502` / `503`: Upstream dependency temporarily unavailable; retry with exponential backoff.

## Pagination Patterns

List endpoints use one of three pagination patterns depending on the subsystem (check each route in
the [Interactive API Explorer](https://api.zcp.zsoftly.ca/v1/docs)):

- **Cursor pagination (`cursor` / `limit`)**: Used by high-volume feeds such as `/usage`. Pass
  `nextCursor` from the previous response as `cursor` until `nextCursor` is `null`.
- **Page pagination (`page` / `pageSize`)**: Used by standard resource tables and catalogues. Follow
  `nextPage` or increment `page` until all items are read.
- **After-token pagination (`after`)**: Used by chronological event and log streams such as audit
  and container logs. Pass the returned continuation token in `after` to fetch subsequent entries.

## Rate Limits (`429`)

Rate limits are enforced **per subsystem** (authentication checks, usage/audit exports, DNS/domain
queries, and write endpoints each maintain dedicated windows) and return HTTP
`429 Too Many Requests` when exceeded.

- **Failed PAT authentication lock**: If **20 token checks fail within one minute**, your source IP
  address is blocked until one minute after the first failure. Fix the token before retrying.
- **Subsystem `429` handling**: Respect any `Retry-After` header and back off exponentially with
  jitter.

## Revoke or Replace a Token

- **Revoke**: Open **My Profile** -> **API tokens**, select **Revoke token**, and confirm.
  Revocation is immediate and irreversible.
- **Rotate**: Create a new token under a new name, update your secret store, verify traffic, then
  revoke the old token.
- **Owner disabled or removed**: Tokens stop working automatically if their owner is disabled or
  removed from the account.

See also: [API Quickstart](/public-cloud/api/quickstart/),
[API Reference](/public-cloud/api/reference/),
[SDKs and MCP Servers](/public-cloud/api/sdks-and-mcp/).
