---
title: Key Management Service (KMS)
description:
  Create regional transit encryption keys, encrypt and decrypt payloads, rotate key versions, and
  enforce key access policies on ZCP.
---

ZCP Key Management Service (KMS) provides regional transit encryption keys so your applications can
encrypt and decrypt data without handling raw cryptographic key material. Key material stays inside
the managed KMS boundary and supports versioned rotation, access policies, and scheduled deletion.

## Capabilities

- **Transit encrypt and decrypt**: send base64-encoded plaintext to encrypt and receive versioned
  ciphertext; decrypt ciphertext using any active key version.
- **Key rotation and versioning**: rotate keys manually or on a configured interval while keeping
  previous versions available to decrypt historical ciphertext.
- **Access policies and usage tracking**: define per-key access policies and inspect which ZCP
  resources reference a key before disabling or deleting it.
- **Safe deletion**: schedule key deletion with a waiting window and cancel scheduled deletion
  before expiry if the key is still needed.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                           | Notes                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)         | All 13 KMS operations (create, list, encrypt, decrypt, rotate, policy, delete) | Requires an active session at `console.zcp.zsoftly.ca` and appropriate account RBAC role.       |
| Personal API Token (`zcp_pat_*`)   | Not supported                                                                  | All `/v1/accounts/{accountId}/kms/*` routes return `403 token_not_permitted`.                   |
| Recent MFA step-up (`900s` window) | Required for sensitive key lifecycle and policy changes                        | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes. |
| CLI / Terraform                    | Not supported yet                                                              | Legacy v1 CLI and Terraform tools do not cover Core v2 KMS.                                     |

## Create and Use a Transit Key

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca`, select your account, and choose the target region
   (`YOW1` or `YUL1`).
2. Open **Security** -> **KMS** and select **Create key**.
3. Enter a name, description, and optional automatic rotation interval, then confirm.
4. Open the key to configure its **Policy**, inspect **Versions**, or review **Resource uses**.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List KMS transit keys in the selected region
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys"

# Encrypt base64-encoded plaintext
PLAINTEXT_B64=$(printf 'example-ca-payload' | base64)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d "{\"plaintext\":\"$PLAINTEXT_B64\"}" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys/$KEY_ID/encrypt"

# Decrypt ciphertext returned by the encrypt call
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d "{\"ciphertext\":\"$CIPHERTEXT\"}" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys/$KEY_ID/decrypt"

# Rotate the key to a new version
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys/$KEY_ID/rotate"
```

## Key API Endpoints

Review all 13 operations and schemas in the
[Interactive API Explorer (KMS)](https://api.zcp.zsoftly.ca/v1/docs#tag/kms).

- `GET /v1/accounts/{accountId}/kms/keys` and `POST /v1/accounts/{accountId}/kms/keys`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}`, `PATCH`, and `DELETE` (schedule deletion)
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/cancel-deletion`
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/encrypt`
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/decrypt`
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/rotate`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}/versions`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}/policy` and `PUT`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}/uses`

## Troubleshooting

- **`401 unauthorized`**: Missing or expired session token. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` read-only token. KMS is not included in the
  6 PAT read scopes and requires a Console Session JWT.
- **`403 recent_auth_required`**: Key policy updates, rotation, or deletion require a second-factor
  check within the last 15 minutes (`900s`). Re-verify MFA and retry.
- **Decrypt fails on a disabled or pending-deletion key**: Re-enable the key via `PATCH` or cancel
  scheduled deletion via `POST .../cancel-deletion` before decrypting.
- **Key cannot be deleted**: Inspect `GET .../uses` to see which resources still reference the key,
  migrate them to a replacement key, then schedule deletion again.
- **`429 Too Many Requests`**: Reduce request rate or use envelope encryption (encrypt a local data
  key with KMS instead of sending every record through the transit endpoint).

See also: [Secrets Manager](/public-cloud/security/secrets/),
[Parameter Store](/public-cloud/security/parameters/),
[API Authentication](/public-cloud/api/authentication/).
