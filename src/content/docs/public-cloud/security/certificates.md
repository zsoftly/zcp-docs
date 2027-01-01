---
title: Certificates
description:
  Request managed ACME TLS certificates, import external PEM bundles, validate DNS, and attach
  certificates to services on ZCP.
---

ZCP Certificate Manager issues managed ACME TLS certificates, stores imported PEM certificates, and
tracks attachments to load balancers and web services. Private keys are stored encrypted and are
never returned by read endpoints.

## Capabilities

- **Managed ACME certificates**: request automated TLS certificates for domains such as `example.ca`
  and `*.example.ca` with DNS validation and automatic renewal.
- **Imported certificates**: upload external PEM certificate chains and private keys, and reimport
  renewed bundles in place without breaking attachments.
- **Attachments and deletion protection**: attach certificates to target resources, inspect active
  attachments before removal, and enable deletion protection on critical certificates.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                                                                                      | Notes                                                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Personal API Token (`zcp_pat_*`)   | Read-only `GET` endpoints when granted the `certificates` scope (`/certificates`, `/certificates/configuration`, `/{id}`, `/attachments`) | Never returns private keys. All write operations (`POST`, `PATCH`, `DELETE`) return `403 token_not_permitted`. |
| Console Session JWT (OIDC)         | All read and write operations (request, import, reimport, retry, attach, detach, update, delete)                                          | Requires appropriate account RBAC role at `console.zcp.zsoftly.ca`.                                            |
| Recent MFA step-up (`900s` window) | Sensitive certificate mutations when prompted                                                                                             | Returns `403 recent_auth_required` if the last second-factor check is older than 15 minutes.                   |
| CLI / Terraform                    | Not supported yet                                                                                                                         | Legacy v1 CLI and Terraform tools do not cover Core v2 Certificates.                                           |

## Request or Import a Certificate

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Security** -> **Certificates**.
3. Select **Request managed certificate** to issue an ACME certificate, or **Import certificate** to
   upload an external PEM bundle and private key.
4. For managed certificates, publish the displayed DNS validation record in your DNS zone (for
   example, `_acme-challenge.example.ca`). If the zone is hosted in
   [ZCP DNS](/public-cloud/dns/overview/), create the TXT record directly in the same account.
5. Once status reaches **Issued**, open the certificate and add service attachments under
   **Attachments**.

### Read Certificates with a Personal API Token

Create a `zcp_pat_*` token with the **Certificates** (`certificates`) read scope under **My
Profile** -> **API tokens**.

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List all certificates in the account (metadata only, no private keys)
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates"

# Check Certificate Manager limits and capabilities
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/configuration"

# List attachments for one certificate
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/$CERT_ID/attachments"
```

### Manage Certificates with a Session JWT

```bash
# Request a managed ACME certificate
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"example-ca-tls","domains":["example.ca","www.example.ca"]}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/requests"

# Retry a failed managed issuance after fixing DNS validation
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/$CERT_ID/retry"

# Reimport a renewed PEM bundle in place
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"certificatePem":"...","privateKeyPem":"..."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/$CERT_ID/reimport"
```

## Key API Endpoints

See all 12 endpoints and schemas in the
[Interactive API Explorer (Certificates)](https://api.zcp.zsoftly.ca/v1/docs#tag/certificates).

- `GET /v1/accounts/{accountId}/certificates` (PAT `certificates` scope supported)
- `GET /v1/accounts/{accountId}/certificates/configuration` (PAT `certificates` scope supported)
- `GET /v1/accounts/{accountId}/certificates/{certificateId}` (PAT `certificates` scope supported)
- `GET /v1/accounts/{accountId}/certificates/{certificateId}/attachments` (PAT `certificates` scope
  supported)
- `POST /v1/accounts/{accountId}/certificates/requests`
- `POST /v1/accounts/{accountId}/certificates/imports`
- `POST /v1/accounts/{accountId}/certificates/{certificateId}/reimport`
- `POST /v1/accounts/{accountId}/certificates/{certificateId}/retry`
- `PATCH /v1/accounts/{accountId}/certificates/{certificateId}`
- `DELETE /v1/accounts/{accountId}/certificates/{certificateId}`
- `POST /v1/accounts/{accountId}/certificates/{certificateId}/attachments`
- `DELETE /v1/accounts/{accountId}/certificates/{certificateId}/attachments/{attachmentId}`

## Troubleshooting

- **`401 unauthorized`**: Missing, expired, or revoked token or session. Verify the
  `Authorization: Bearer` header.
- **`403 token_not_permitted`**: You used a `zcp_pat_*` token for a write operation (`POST`,
  `PATCH`, `DELETE`), or the token does not include the `certificates` read scope.
- **`403 recent_auth_required`**: Re-verify your second factor in the Console (valid for 15 minutes
  / `900s`) and repeat the request.
- **ACME issuance failed**: Confirm the `_acme-challenge` TXT record matches the exact validation
  token, check that no restrictive CAA record blocks issuance on `example.ca`, then call
  `POST .../retry`.
- **Cannot delete certificate**: Detach all active service attachments first and disable deletion
  protection via `PATCH /v1/accounts/{accountId}/certificates/{certificateId}`.
- **`429 Too Many Requests`**: Wait before retrying certificate issuance or API polling.

See also: [DNS Overview](/public-cloud/dns/overview/),
[CAA Records](/public-cloud/dns/records/caa/),
[API Authentication](/public-cloud/api/authentication/).
