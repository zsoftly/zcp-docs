---
title: Secrets Manager
description:
  Store encrypted secrets, manage secret versions, reveal values with audit trails, configure member
  and workload grants, and schedule rotation on ZCP.
---

ZCP Secrets Manager stores sensitive credentials such as database passwords, API keys, and signing
tokens encrypted at rest. Every read, reveal, grant update, and rotation is recorded in your
account's [audit log](/public-cloud/account/activity-and-limits/).

## Capabilities

- **Provided or generated secrets**: store an existing credential or let ZCP generate a random
  secret value.
- **Immutable versions and controlled reveal**: add new secret versions without overwriting history,
  and reveal a specific version only through the dedicated reveal endpoint.
- **Access grants**: grant read or management access to specific organization members and workloads
  per secret.
- **Rotation and safe deletion**: rotate generated secrets on demand, configure automatic rotation
  or rotation reminders, schedule deletion with a recovery window, and cancel deletion before
  removal.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                                        | Notes                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Console Session JWT (OIDC)         | All 13 Secrets Manager operations (create, versions, reveal, access grants, rotate, delete) | Requires an active session at `console.zcp.zsoftly.ca` and explicit RBAC or secret grant access. |
| Personal API Token (`zcp_pat_*`)   | Not supported                                                                               | All `/v1/accounts/{accountId}/secrets/*` routes return `403 token_not_permitted`.                |
| Recent MFA step-up (`900s` window) | Required for revealing secret values, modifying access grants, and deletion actions         | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes.  |
| CLI / Terraform                    | Not supported yet                                                                           | Legacy v1 CLI and Terraform tools do not cover Core v2 Secrets Manager.                          |

## Store, Version, and Reveal a Secret

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Security** -> **Secrets** and select **Create secret**.
3. Enter a name (for example, `prd-api-webhook-key`), optional description, tags, and expiry date.
4. Provide the initial secret value or choose **Generate secret**.
5. Open the secret to inspect **Versions**, configure **Access grants** for team members or
   workloads, or set up **Rotation**.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List secret metadata (values are never returned in list responses)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets"

# Add a new version to an existing secret
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"value":"rotated-secret-for-example-ca"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets/$SECRET_ID/versions"

# Reveal a specific version (requires recent MFA)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets/$SECRET_ID/versions/2/value"

# Rotate a generated secret to a fresh random value
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets/$SECRET_ID/rotate"
```

## Key API Endpoints

Explore all 13 operations and schemas in the
[Interactive API Explorer (Secrets)](https://api.zcp.zsoftly.ca/v1/docs#tag/secrets).

- `GET /v1/accounts/{accountId}/secrets` and `POST /v1/accounts/{accountId}/secrets`
- `GET /v1/accounts/{accountId}/secrets/{secretId}`, `PATCH`, and `DELETE` (schedule deletion)
- `POST /v1/accounts/{accountId}/secrets/{secretId}/cancel-deletion`
- `GET /v1/accounts/{accountId}/secrets/{secretId}/versions` and `POST`
- `GET /v1/accounts/{accountId}/secrets/{secretId}/versions/{version}/value` (reveal decrypted
  value)
- `GET /v1/accounts/{accountId}/secrets/{secretId}/access` and `PUT` (member and workload grants)
- `POST /v1/accounts/{accountId}/secrets/{secretId}/rotate`
- `PUT /v1/accounts/{accountId}/secrets/{secretId}/rotation`

## Troubleshooting

- **`401 unauthorized`**: Missing or expired OIDC session token. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` token. Secrets Manager routes require a
  Console Session JWT and are never exposed to read-only PATs.
- **`403 recent_auth_required`**: Revealing a secret value or changing access grants requires a
  second-factor check within the last 15 minutes (`900s`). Re-authenticate with MFA and retry.
- **`404 Not Found` for an existing secret**: Confirm you hold an explicit member grant on the
  secret or an owner/admin role in the account.
- **Rotation call fails on a provided secret**: `POST .../rotate` rotates generated secrets. For
  externally managed credentials, push a new version with `POST .../versions`.
- **`429 Too Many Requests`**: Cache non-sensitive configuration in
  [Parameter Store](/public-cloud/security/parameters/) and avoid revealing secrets on every
  request.

See also: [Key Management Service (KMS)](/public-cloud/security/kms/),
[Parameter Store](/public-cloud/security/parameters/),
[Account Activity and Limits](/public-cloud/account/activity-and-limits/).
