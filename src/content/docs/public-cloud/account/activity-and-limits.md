---
title: Account Activity, Notifications, and Limits
description:
  Review merged account activity and audit logs, export CSV or JSON audit trails, manage
  notifications, track async operations, and submit quota requests on ZCP.
---

ZCP gives you one place to audit account activity, track long-running operations across services,
manage in-app notification preferences, and request account quota increases or plan changes.

## Capabilities

- **Merged activity and audit logs**: inspect cloud infrastructure actions alongside Core v2 API
  events, filter by actor or time range, and export filtered audit trails as CSV or JSON.
- **In-app notifications**: view account alerts, mark single or all notifications as read, and
  configure optional notification preferences per user.
- **Async operations**: query in-progress operations across compute, networking, databases, and
  container services from a single account endpoint.
- **Limits and quota requests**: submit quota increase requests, cancellation requests, or support
  plan change requests and track their review status.

## Prerequisites and Authentication

| Method                           | Supported Operations                                                           | Notes                                                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)       | All Audit, Notifications (`/v1/me/*`), Operations, and Quota Request endpoints | Requires an active session at `console.zcp.zsoftly.ca` and appropriate account RBAC role.                     |
| Personal API Token (`zcp_pat_*`) | Not supported for Audit, Notifications, Operations, or Requests                | Returns `403 token_not_permitted`. PATs cover `GET /v1/accounts` and `/activation` only for account metadata. |
| Recent MFA step-up (`900s`)      | Required for sensitive account cancellation or ownership requests              | Returns `403 recent_auth_required` when your last second-factor check is older than 15 minutes.               |
| CLI / Terraform                  | Not supported yet                                                              | Legacy v1 CLI and Terraform tools do not cover Core v2 Audit, Operations, or Quota Requests.                  |

## Query Activity, Operations, and Quota Requests

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Account** -> **Activity** to filter merged cloud and platform audit events, then select
   **Export CSV** or **Export JSON** for compliance archiving.
3. Open the bell icon in the header to read notifications and configure **Notification settings**
   under **My Profile**.
4. Open **Account** -> **Limits & requests** to review resource quotas and submit a quota increase
   or plan change request.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List merged cloud and Core activity events
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/activity"

# Export filtered audit events as CSV
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/audit-events/export?format=csv" \
  -o example-ca-audit.csv

# Check in-progress async operations across services
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/operations"

# List your notifications and mark all as read
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/me/notifications"
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/me/notifications/read-all"

# Submit a quota increase request
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"type":"quota","subject":"Increase public IP limit in YOW1","details":"Need 8 public IPs for example.ca staging and prd workloads."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/requests"
```

## Key API Endpoints

Explore every schema and query parameter in the Interactive API Explorer:
[Audit](https://api.zcp.zsoftly.ca/v1/docs#tag/audit),
[Notifications](https://api.zcp.zsoftly.ca/v1/docs#tag/notifications),
[Operations](https://api.zcp.zsoftly.ca/v1/docs#tag/operations), and
[Requests](https://api.zcp.zsoftly.ca/v1/docs#tag/requests).

- **Audit**: `GET /v1/accounts/{accountId}/activity`, `GET .../audit-events`,
  `GET .../audit-events/export`
- **Notifications**: `GET /v1/me/notifications`, `POST .../read-all`,
  `POST .../{notificationId}/read`, `GET/PUT /v1/me/notification-settings`
- **Operations**: `GET /v1/accounts/{accountId}/operations`
- **Requests**: `GET/POST /v1/accounts/{accountId}/requests`, `GET .../requests/{requestId}`

## Troubleshooting

- **`401 unauthorized`**: Your OIDC session token is missing or expired. Sign in again at
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`**: You used a `zcp_pat_*` token on an audit, notifications,
  operations, or requests route. Use an interactive Console Session JWT instead.
- **`403 recent_auth_required`**: Sensitive account requests require recent MFA within 15 minutes
  (`900s`). Re-verify your second factor and retry.
- **Empty or truncated audit export**: Narrow the requested date range (`from` and `to`) and filter
  by event type before exporting large histories.
- **`429 Too Many Requests`**: Poll `/operations` at a reasonable interval (5 to 15 seconds) with
  exponential backoff instead of tight loops.

See also: [Compute Activity Logs](/public-cloud/compute/activity-logs/),
[Support Tickets](/public-cloud/support/), [IAM Overview](/public-cloud/iam/overview/).
