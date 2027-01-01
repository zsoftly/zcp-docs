---
title: Resource Tags and Tag Policies
description:
  Label cloud resources with key-value tags, search across services by tag, apply bulk tag updates,
  and enforce account or organization tag policies on ZCP.
---

Resource tags attach key-value metadata such as `env=prd`, `team=payments`, or `cost-center=cc-104`
to resources across your ZCP account. Use tags to search inventory, group costs in
[Cost Management](/public-cloud/billing/cost-management/), and enforce governance rules with tag
policies.

## Capabilities

- **Cross-service tag search**: query all tagged resources in an account by key, value, or resource
  kind.
- **Bulk tag updates**: set or remove tags across multiple resources in one request.
- **Account and organization tag policies**: define required tag keys and allowed values at the
  account or organization scope.
- **Violation previews**: preview which existing resources violate a candidate tag policy before
  saving and enforcing it.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                                        | Notes                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)         | All 6 Tags operations (search, read resource tags, bulk update, read/save/preview policies) | Requires an active session at `console.zcp.zsoftly.ca` and appropriate account RBAC role.       |
| Personal API Token (`zcp_pat_*`)   | Not supported                                                                               | All `/v1/accounts/{accountId}/tags/*` routes return `403 token_not_permitted`.                  |
| Recent MFA step-up (`900s` window) | Required when saving organization-level tag policies when prompted                          | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes. |
| CLI / Terraform                    | Not supported yet                                                                           | Legacy v1 CLI and Terraform tools do not cover Core v2 Resource Tags or Tag Policies.           |

## Tag Resources and Enforce Tag Policies

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Account** -> **Tags** to search resources by tag key or value, or edit tags directly on an
   individual resource page.
3. Open the **Tag policies** tab to define required keys (for example, `env` with allowed values
   `dev`, `stg`, `prd`) at the account or organization scope.
4. Select **Preview violations** to inspect non-compliant resources before saving the policy.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Search resources matching a tag filter
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/search?key=env&value=prd"

# Bulk set tags across multiple resources
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"resources":[{"kind":"instance","id":"vm-1234"}],"set":{"env":"prd","domain":"example.ca"}}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/bulk"

# Read active account and organization tag policies
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/policies"

# Preview policy violations before saving
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"rules":[{"key":"env","required":true,"allowedValues":["dev","stg","prd"]}]}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/policies/preview"
```

## Key API Endpoints

Inspect all 6 operations and schemas in the
[Interactive API Explorer (Tags)](https://api.zcp.zsoftly.ca/v1/docs#tag/tags).

- `GET /v1/accounts/{accountId}/tags/search`: search account resources by tags
- `GET /v1/accounts/{accountId}/tags/resource`: read tags and policy violations for one resource
- `POST /v1/accounts/{accountId}/tags/bulk`: bulk set or remove tags across account resources
- `GET /v1/accounts/{accountId}/tags/policies`: read account and organization tag policies
- `POST /v1/accounts/{accountId}/tags/policies/preview`: preview tag policy violations
- `PUT /v1/accounts/{accountId}/tags/policies/{scope}`: save an `account` or `organization` policy

## Troubleshooting

- **`401 unauthorized`**: Missing or expired OIDC session token. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` token. Tag routes are not included in the 6
  read-only PAT scopes and require a Console Session JWT.
- **`403 recent_auth_required`**: Organization policy updates require recent MFA (within 15 minutes
  / `900s`). Re-verify MFA and retry.
- **Policy save rejected or unexpected violations**: Run `POST .../tags/policies/preview` first to
  list resources missing required keys or using disallowed values, then fix them with
  `POST .../tags/bulk`.
- **`429 Too Many Requests`**: Group tag changes into bulk requests instead of calling single-item
  updates in a tight loop.

See also: [Cost Management](/public-cloud/billing/cost-management/),
[Account Activity and Limits](/public-cloud/account/activity-and-limits/),
[IAM Overview](/public-cloud/iam/overview/).
