---
title: Parameter Store
description:
  Organize hierarchical application configuration, encrypted secure strings, version history, and
  per-parameter access policies on ZCP.
---

ZCP Parameter Store manages hierarchical application configuration using slash-delimited paths such
as `/app/prd/api-url` or `/app/stg/feature-flags`. It supports plain strings, lists, and encrypted
**SecureString** parameters with version tracking, tagging, access policies, and soft deletion.

## Capabilities

- **Hierarchical paths**: group configuration by service and environment (`dev`, `stg`, `prd`) and
  browse by folder prefix.
- **Secure strings**: encrypt sensitive configuration values at rest while keeping non-sensitive
  settings readable as plain text.
- **Version history and non-versioned tag updates**: every value update increments the parameter
  version; updating tags with `PATCH` keeps the current version intact.
- **Access policies and recovery**: attach per-parameter access policies, soft-delete obsolete
  parameters, and restore soft-deleted parameters when needed.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                                                     | Notes                                                                                           |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)         | All 7 Parameter Store operations (list, read/reveal, create/update, tag, soft-delete, restore, versions) | Requires an active session at `console.zcp.zsoftly.ca` and appropriate account RBAC role.       |
| Personal API Token (`zcp_pat_*`)   | Not supported                                                                                            | All `/v1/accounts/{accountId}/parameters*` routes return `403 token_not_permitted`.             |
| Recent MFA step-up (`900s` window) | Required when revealing SecureString values or replacing access policies                                 | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes. |
| CLI / Terraform                    | Not supported yet                                                                                        | Legacy v1 CLI and Terraform tools do not cover Core v2 Parameter Store.                         |

## Create and Read Hierarchical Parameters

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Security** -> **Parameter Store** and select **Create parameter**.
3. Enter a hierarchical name such as `/web/prd/public-origin` with value `https://app.example.ca`.
4. Choose **String** for plain configuration or **SecureString** for encrypted values, then save.
5. Open the parameter to review **Versions**, update **Tags**, or configure its **Access policy**.

### With the Core v2 API

URL-encode leading or nested slashes in `{parameterName}` when calling parameter endpoints directly.

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List parameters and folders under a prefix
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters?prefix=/web/prd/"

# Create or update a parameter value
curl -sS -X PUT -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"type":"String","value":"https://app.example.ca"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters/%2Fweb%2Fprd%2Fpublic-origin"

# List all versions of a parameter
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters/%2Fweb%2Fprd%2Fpublic-origin/versions"

# Update tags without creating a new version
curl -sS -X PATCH -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"tags":{"env":"prd","owner":"platform"}}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters/%2Fweb%2Fprd%2Fpublic-origin"
```

## Key API Endpoints

Review all 7 operations and schemas in the
[Interactive API Explorer (Parameters)](https://api.zcp.zsoftly.ca/v1/docs#tag/parameters).

- `GET /v1/accounts/{accountId}/parameters`: list parameters and folders
- `GET /v1/accounts/{accountId}/parameters/{parameterName}`: read metadata, reveal value, or read
  policy
- `PUT /v1/accounts/{accountId}/parameters/{parameterName}`: create/update value or replace access
  policy
- `PATCH /v1/accounts/{accountId}/parameters/{parameterName}`: update tags without bumping version
- `DELETE /v1/accounts/{accountId}/parameters/{parameterName}`: soft-delete a parameter
- `POST /v1/accounts/{accountId}/parameters/{parameterName}`: restore a soft-deleted parameter
- `GET /v1/accounts/{accountId}/parameters/{parameterName}/versions`: list version history

## Troubleshooting

- **`401 unauthorized`**: Your OIDC session token is missing or expired. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` token. Parameter Store is outside the 6
  read-only PAT scopes and requires a Console Session JWT.
- **`403 recent_auth_required`**: Revealing a `SecureString` or editing a parameter policy requires
  recent MFA (within 15 minutes / `900s`). Re-verify MFA and retry.
- **`404 Not Found` on nested path names**: Confirm `/` characters inside `{parameterName}` are
  URL-encoded as `%2F` in the request URL.
- **Accidental deletion**: Call `POST /v1/accounts/{accountId}/parameters/{parameterName}` (or
  select **Restore** in the Console) before permanent retention expiry.
- **`429 Too Many Requests`**: Load configuration once at application startup or cache by prefix
  rather than fetching parameters on every inbound request.

See also: [Secrets Manager](/public-cloud/security/secrets/),
[Key Management Service (KMS)](/public-cloud/security/kms/),
[Resource Tags](/public-cloud/account/tags/).
