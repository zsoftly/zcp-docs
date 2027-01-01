---
title: Support Tickets
description:
  Choose a ZSoftly support department, open support tickets, track updates, and reply through the
  ZCP Console or Core v2 API.
---

ZCP provides built-in customer support ticketing directly inside the Console and through the Core v2
API. Every ticket is scoped to your account so ZSoftly engineers can verify your region, plan, and
affected resources without back-and-forth verification emails.

## Capabilities

- **Support departments**: list available helpdesk departments (technical support, billing, account
  management) before creating a ticket.
- **Create and track tickets**: submit a subject, department, priority, and detailed description,
  then track status and message history for your account.
- **Reply to open tickets**: add follow-up details, logs, or reproduction steps directly to an
  existing ticket thread.

## Prerequisites and Authentication

| Method                           | Supported Operations                                                        | Notes                                                                             |
| -------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)       | All 5 Support operations (list departments, list/create/read/reply tickets) | Requires an active session at `console.zcp.zsoftly.ca` and account membership.    |
| Personal API Token (`zcp_pat_*`) | Not supported                                                               | All `/v1/accounts/{accountId}/support/*` routes return `403 token_not_permitted`. |
| CLI / Terraform                  | Not supported yet                                                           | Legacy v1 CLI and Terraform tools do not cover Support Tickets.                   |

## Open and Reply to a Support Ticket

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select the affected account.
2. Open **Support** -> **Tickets** in the navigation menu.
3. Select **New ticket**, pick a **Department**, enter a clear **Subject** and **Message** (include
   region, resource IDs, timestamps in UTC, and exact error codes), and submit.
4. Open any ticket in the list to read ZSoftly staff replies and post follow-up messages.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List available helpdesk departments
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/departments"

# Create a support ticket
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"department":"technical","subject":"TLS validation stuck for example.ca","message":"Certificate cert-1234 in YOW1 stays pending after TXT propagation."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/tickets"

# List tickets for the account
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/tickets"

# Reply to an existing ticket
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"message":"Confirmed dig TXT _acme-challenge.example.ca returns the token from Ottawa."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/tickets/$TICKET_NAME/messages"
```

## Key API Endpoints

Inspect all 5 operations and schemas in the
[Interactive API Explorer (Support)](https://api.zcp.zsoftly.ca/v1/docs#tag/support).

- `GET /v1/accounts/{accountId}/support/departments`: list helpdesk support departments
- `GET /v1/accounts/{accountId}/support/tickets`: list support tickets for an account
- `POST /v1/accounts/{accountId}/support/tickets`: create a new support ticket
- `GET /v1/accounts/{accountId}/support/tickets/{ticketName}`: read a ticket and its message thread
- `POST /v1/accounts/{accountId}/support/tickets/{ticketName}/messages`: post a customer reply

## Troubleshooting

- **`401 unauthorized`**: Missing or expired OIDC session token. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You sent a `zcp_pat_*` token. Support routes require a Console
  Session JWT.
- **`404 Not Found` on a ticket**: Confirm you selected the same `{accountId}` that owns the ticket
  and used the exact `{ticketName}` returned by `GET .../support/tickets`.
- **Quota increase or account cancellation request**: Submit structured quota or plan requests under
  [Account Activity and Limits](/public-cloud/account/activity-and-limits/) (`/requests`) rather
  than general support tickets for faster routing.
- **`429 Too Many Requests`**: Wait before submitting duplicate tickets or rapid replies.

See also: [Troubleshooting](/troubleshooting/),
[Account Activity and Limits](/public-cloud/account/activity-and-limits/).
