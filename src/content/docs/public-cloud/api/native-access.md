---
title: Native Compute API Access
description:
  Enable signed native compute API access at https://compute.zsoftly.ca/client/api, issue and revoke
  HMAC API key pairs, and rotate legacy user credentials on ZCP.
---

Native Compute API Access lets accounts provision dedicated tenant API credentials for signed
request automation directly against the ZCP native compute endpoint at
**`https://compute.zsoftly.ca/client/api`**. Use it when existing automation, orchestration tools,
or infrastructure integrations require HMAC-signed compute API key pairs alongside the Core v2 REST
API.

## Capabilities

- **Tenant provisioning**: enable native compute tenant access for an account and verify
  provisioning status.
- **API key lifecycle**: issue new native API key pairs (API key and secret key, shown once on
  creation), list active key pairs by metadata, and revoke compromised or unused keys immediately.
- **Legacy user key management**: list adopted legacy compute users on migrated accounts, rotate
  their native key pairs, or revoke legacy credentials cleanly.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                                                             | Notes                                                                                           |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)         | All 8 Native Access management operations on `https://api.zcp.zsoftly.ca/v1/accounts/{accountId}/native-access*` | Requires an active session at `console.zcp.zsoftly.ca` and account owner/admin permissions.     |
| Personal API Token (`zcp_pat_*`)   | Not supported                                                                                                    | All `/native-access*` routes return `403 token_not_permitted`.                                  |
| Recent MFA step-up (`900s` window) | Required when provisioning tenant access, issuing new key pairs, or rotating/revoking keys                       | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes. |
| Native HMAC Key Pair               | Signed compute API requests sent directly to `https://compute.zsoftly.ca/client/api`                             | Not accepted on `https://api.zcp.zsoftly.ca/v1/*`.                                              |

## Enable Native Access and Issue Credentials

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Security** -> **Access keys** -> **Native compute API**.
3. Select **Enable native access** if tenant access is not yet provisioned for the account.
4. Select **Create key pair**, complete the MFA verification prompt if requested, and store both the
   **API key** and **Secret key** in your secret store. The secret key is shown once.
5. Configure your signed client to target `https://compute.zsoftly.ca/client/api`.

### Manage Native Credentials with the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Check native compute tenant provisioning status
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access"

# Request native tenant provisioning
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access"

# List issued native API keys (metadata only)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access/keys"

# Issue a new native API key pair (requires recent MFA)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"example-ca-automation"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access/keys"

# Revoke a native API key pair
curl -sS -X DELETE -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access/keys/$KEY_PAIR_ID"
```

## Rotate Credentials Safely

1. Issue a new key pair under a new name (`POST .../native-access/keys`).
2. Update your automation secret store and verify a signed request against
   `https://compute.zsoftly.ca/client/api`.
3. Revoke the old key pair (`DELETE .../native-access/keys/{keyPairId}`). For migrated accounts with
   adopted legacy users, inspect `GET .../native-access/legacy-users` and rotate or revoke those
   keys via `.../legacy-users/{userId}/keys`.

## Key API Endpoints

Inspect all 8 operations and schemas in the
[Interactive API Explorer (Native Access)](https://api.zcp.zsoftly.ca/v1/docs#tag/native-access).

- `GET /v1/accounts/{accountId}/native-access`: read native tenant provisioning status
- `POST /v1/accounts/{accountId}/native-access`: request native tenant provisioning
- `GET /v1/accounts/{accountId}/native-access/keys`: list native API key pairs
- `POST /v1/accounts/{accountId}/native-access/keys`: issue a native API key pair
- `DELETE /v1/accounts/{accountId}/native-access/keys/{keyPairId}`: revoke a native API key pair
- `GET /v1/accounts/{accountId}/native-access/legacy-users`: list adopted legacy compute users
- `POST /v1/accounts/{accountId}/native-access/legacy-users/{userId}/keys`: rotate legacy user keys
- `DELETE /v1/accounts/{accountId}/native-access/legacy-users/{userId}/keys`: revoke legacy user
  keys

## Troubleshooting

- **`401 unauthorized` on Core v2 management routes**: Your OIDC session token is missing or
  expired. Sign in again at `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` token to `/native-access*`. Native key
  management requires a Console Session JWT.
- **`403 recent_auth_required`**: Issuing, rotating, or revoking native API keys requires a
  second-factor check within the last 15 minutes (`900s`). Re-verify MFA and retry.
- **Signature verification failure on `https://compute.zsoftly.ca/client/api`**: Confirm your client
  sorts query parameters case-insensitively before HMAC-SHA1 signing, URL-encodes values correctly,
  and uses the exact secret key captured at creation.
- **Lost secret key**: Secret keys cannot be retrieved after creation. Issue a new key pair, update
  your automation, and revoke the lost key.
- **`429 Too Many Requests`**: Reduce polling frequency and use exponential backoff.

See also: [API Authentication](/public-cloud/api/authentication/),
[API Reference](/public-cloud/api/reference/), [Compute Overview](/public-cloud/compute/).
