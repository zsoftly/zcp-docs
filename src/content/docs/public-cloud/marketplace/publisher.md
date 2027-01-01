---
title: Marketplace Publisher Portal
description:
  Register as a ZCP Marketplace publisher, draft and edit application listings, submit listings for
  staff review, and withdraw submissions through the Console or Core v2 API.
---

The ZCP Marketplace Publisher Portal lets software vendors and partners publish one-click
application listings to the [ZCP Marketplace](/public-cloud/marketplace/). Publishers register an
account profile, create draft listings under approved categories, and submit drafts for ZSoftly
staff review before publication.

## Workflow Overview

1. **Register a publisher profile** linked to your ZCP account.
2. **Choose a Marketplace category** from the published category list.
3. **Create and edit a draft listing** with description, version metadata, deployment template
   details, and support contact (`support@example.ca`).
4. **Submit for staff review**. ZSoftly reviews security, image hygiene, and documentation before
   publishing the listing.
5. **Withdraw if changes are needed** while a listing is still in review, edit the draft, and
   resubmit.

## Prerequisites and Authentication

| Method                             | Supported Operations                                                                                 | Notes                                                                                           |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)         | All 8 Publisher Portal operations (register, list publishers/categories, draft/edit/submit/withdraw) | Requires an active session at `console.zcp.zsoftly.ca` and account owner/publisher permissions. |
| Personal API Token (`zcp_pat_*`)   | Not supported                                                                                        | All `/v1/publisher/*` routes return `403 token_not_permitted`.                                  |
| Recent MFA step-up (`900s` window) | Required for publisher registration and submission actions when prompted                             | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes. |
| CLI / Terraform                    | Not supported yet                                                                                    | Legacy v1 CLI and Terraform tools do not cover the Publisher Portal.                            |

## Register and Submit a Listing

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select the organization account that will own
   your listings.
2. Open **Marketplace** -> **Publisher Portal** and select **Apply as a publisher**.
3. Once approved, select **Create draft listing**, pick a category, fill in the listing summary,
   deployment details, and support URL (`https://docs.example.ca`), and save.
4. Select **Submit for review** when your draft passes internal testing. If you need to update the
   listing during review, select **Withdraw from review**, edit the draft, and submit again.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"

# List available Marketplace categories
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/publisher/categories"

# Request publisher registration for your account
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"accountId":"6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b","displayName":"Example Software Inc.","website":"https://example.ca"}' \
  "$ZCP_API/v1/publisher/publishers"

# Create a draft listing under an approved publisher
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"Example App","categorySlug":"developer-tools","summary":"One-click Example App stack for example.ca teams."}' \
  "$ZCP_API/v1/publisher/publishers/$PUBLISHER_ID/listings"

# Submit the draft listing for ZSoftly staff review
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/publisher/listings/$LISTING_ID/submit"

# Withdraw a pending listing to continue editing
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/publisher/listings/$LISTING_ID/withdraw"
```

## Key API Endpoints

Review all 8 operations and schemas in the
[Interactive API Explorer (Publisher)](https://api.zcp.zsoftly.ca/v1/docs#tag/publisher).

- `GET /v1/publisher/categories`: list available Marketplace categories
- `GET /v1/publisher/publishers` and `POST /v1/publisher/publishers`: list or request publisher
  registration
- `GET /v1/publisher/publishers/{publisherId}/listings` and `POST`: list or create draft listings
- `PUT /v1/publisher/listings/{listingId}`: save edits to a draft listing
- `POST /v1/publisher/listings/{listingId}/submit`: submit a draft for staff review
- `POST /v1/publisher/listings/{listingId}/withdraw`: withdraw a listing from staff review

## Troubleshooting

- **`401 unauthorized`**: Missing or expired OIDC session token. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` token. Publisher routes require a Console
  Session JWT.
- **`403 recent_auth_required`**: Re-verify your second factor in the Console (valid for 15 minutes
  / `900s`) and retry.
- **Cannot edit a submitted listing**: Listings locked in review cannot be edited with `PUT`. Call
  `POST /v1/publisher/listings/{listingId}/withdraw` first, update the draft, and resubmit.
- **`429 Too Many Requests`**: Wait before repeating submission or registration requests.

See also: [Marketplace Overview](/public-cloud/marketplace/),
[Support Tickets](/public-cloud/support/).
