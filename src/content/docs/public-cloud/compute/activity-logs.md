---
title: Instance Activity Logs
sidebar_position: 7
description:
  Review per-instance lifecycle events in the ZCP Console, inspect merged account audit trails, and
  export CSV or JSON logs via the Core v2 Audit API.
---

The **Activity** tab on a virtual machine lists every lifecycle action taken on that instance (power
operations, plan resizes, OS reinstalls, firewall updates, and network changes), newest first.

For account-wide audit trails across all services, CSV/JSON exports, notifications, and quota
requests, see
[Account Activity, Notifications, and Limits](/public-cloud/account/activity-and-limits/).

## View Instance Activity in the Console

1. Sign in at `https://console.zcp.zsoftly.ca` and select your account and region (`YOW1` or
   `YUL1`).
2. Open **Compute** -> **Virtual machines** -> **Instances** and select an instance.
3. Select the **Activity** tab.

Each entry records:

- **Action**: the operation requested (for example, start, stop, reboot, resize, or reinstall).
- **Result**: whether the job succeeded, failed, or is still running.
- **Done by**: the user or system actor that initiated the action.
- **When**: the UTC timestamp of the event.
- **Details**: parameters, target IDs, or failure reason.

## Query Merged Account Activity via the API

The [Core v2 Audit API](https://api.zcp.zsoftly.ca/v1/docs#tag/audit) merges cloud infrastructure
events and Core v2 platform events for the entire account using a Console Session JWT (`zcp_pat_*`
tokens are not supported on audit endpoints):

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List merged cloud and Core activity events
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/activity"

# Export filtered audit events as CSV
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/audit-events/export?format=csv" \
  -o instance-audit.csv
```

## Troubleshooting

- **Recent action not appearing yet**: Long-running jobs appear under **In-progress operations**
  (`GET /v1/accounts/{accountId}/operations`) until completion.
- **Need compliance archive across all instances**: Use **Account** -> **Activity** -> **Export CSV
  / JSON** ([Account Activity and Limits](/public-cloud/account/activity-and-limits/)).
- **`403 token_not_permitted` on `/activity` or `/audit-events`**: Audit routes require a Console
  Session JWT rather than a `zcp_pat_*` token.

See also: [Account Activity, Notifications, and Limits](/public-cloud/account/activity-and-limits/),
[Instance Overview](/public-cloud/compute/instance-overview/),
[Interactive API Explorer: Audit](https://api.zcp.zsoftly.ca/v1/docs#tag/audit).
