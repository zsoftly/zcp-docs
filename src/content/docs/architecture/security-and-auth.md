---
title: Security and Authentication Architecture
description:
  Identity boundaries across Keycloak OIDC sessions, personal API tokens (zcp_pat_*), VPN-gated
  staff tokens (zcp_sat_*), MFA step-up, and public API isolation.
---

ZCP separates public metadata, customer read-only automation, interactive browser sessions, and
internal staff operations into distinct authentication boundaries.

## Identity Provider

Interactive sign-in uses **Keycloak** OpenID Connect (OIDC) at `id.zcp.zsoftly.ca`.

- All interactive console sessions authenticate against Keycloak and carry scoped OIDC bearer
  tokens.
- Single-session multi-factor authentication (MFA) protects account access, and sensitive actions
  require step-up verification within the last 15 minutes.

## Authentication Boundaries

| Credential Class                    | Prefix / Mechanism | Access Scope                                                              |
| ----------------------------------- | ------------------ | ------------------------------------------------------------------------- |
| Public endpoints                    | None               | Public catalog and metadata under `/v1/public/*`                          |
| Personal API tokens                 | `zcp_pat_*`        | Single-account, read-only `GET` access on approved customer routes        |
| Interactive OIDC sessions           | Keycloak OIDC      | Full console read/write access governed by account RBAC role and policies |
| Scoped staff tokens (operator only) | `zcp_sat_*`        | Strictly VPN-gated internal staff workflows, isolated from customer APIs  |

### Personal API Tokens (`zcp_pat_*`)

- Created only by a signed-in user in **My Profile → API tokens** after verifying a recent second
  factor (within 15 minutes).
- Bound to one account with explicit read permissions (account and activation, billing and usage,
  members and invitations, domains, DNS and reverse DNS, certificates).
- Strictly read-only (`GET` only). Write methods and unapproved routes return `403` with code
  `token_not_permitted`.
- Maximum lifetime of 365 days; revocable at any time and invalidated automatically if the token
  owner leaves the account or is disabled.
- Rate-limited on authentication failure: 20 failed checks within one minute temporarily block the
  source IP address.

### Single-Session MFA and Step-Up Boundaries

Sensitive operations require a verified second factor within the last 15 minutes, even inside an
active console session:

- Creating personal API tokens
- Deleting a DNS zone or changing DNSSEC state
- Inviting, suspending, or removing organization members and editing IAM policies
- Changing domain contacts, name servers, transfer lock, WHOIS privacy, or requesting transfer
  authorization codes

### Staff Token Isolation (`zcp_sat_*`) and Zero Public Exposure

Operator automation uses scoped staff tokens (`zcp_sat_*`) that are strictly VPN-gated and never
accepted on public customer APIs without internal network controls.

- Public documentation, the published customer OpenAPI 3.1 contract
  (`https://api.zcp.zsoftly.ca/v1/openapi.json`), generated customer SDKs, and customer MCP servers
  exclude all `/v1/staff/*`, `/v1/internal/*`, webhook, and privileged workload routes.
- Build-time checks in `zcp-docs` verify that no staff, internal, or webhook paths or tags enter the
  published customer API reference.

## Documentation and Zstra Privacy Boundary

The documentation portal (`docs.zcp.zsoftly.ca`), its search index, **Ask Zstra**, and the read-only
documentation MCP server (`https://docs.zcp.zsoftly.ca/mcp`) operate solely on public documentation.
They never require or accept customer API tokens, OIDC session tokens, or account credentials.

## Related Documentation

- [API Authentication](/public-cloud/api/authentication/): create, send, and revoke `zcp_pat_*`
  tokens.
- [IAM Overview](/public-cloud/iam/overview/): accounts, roles, managed policies, and audit trails.
- [Account Security](/public-cloud/iam/security/): configure MFA and review session settings.
