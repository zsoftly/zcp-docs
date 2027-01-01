---
title: Cost Management, Budgets, and Usage
description:
  Analyze cloud spend with Cost Explorer, configure monthly budgets and alerts, build pricing
  estimates, review savings recommendations, export usage, and track orders on ZCP.
---

ZCP Cost Management gives owners and billing administrators visibility into current and historical
cloud spend, automated budget alerts, pre-deployment pricing estimates, savings recommendations, raw
usage exports, and service order tracking.

## Capabilities

- **Cost Explorer**: query time-series spend, filter by service, region, or
  [resource tag](/public-cloud/account/tags/), read monthly invoice-line statements, and roll up
  costs across an organization.
- **Budgets and Alerts**: define monthly spend thresholds in CAD and track alert history when actual
  or forecasted spend crosses a threshold.
- **Pricing Calculator and Estimates**: inspect your account pricing catalogue, check Free Plan
  eligibility and zone public IP capacity, calculate live estimates, and save reusable estimates.
- **Savings Recommendations**: review automated cost optimization suggestions, dismiss items that do
  not apply, or reopen dismissed recommendations later.
- **Usage API and Exports**: pull paginated rated usage records (`cursor`/`limit`), generate grouped
  summaries, and export CSV or JSON usage reports.
- **Orders**: list submitted service orders, poll instance launch status, and cancel eligible
  pending orders.

## Prerequisites and Authentication

| Method                           | Supported Operations                                                                                      | Notes                                                                                                                                      |
| -------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Personal API Token (`zcp_pat_*`) | Read-only `GET /v1/accounts/{accountId}/usage` and core `/billing/*` read routes with the `billing` scope | Requires `owner` or `billing_admin` role. Costs, Budgets, Pricing, Savings, Orders, and usage export routes require a Console Session JWT. |
| Console Session JWT (OIDC)       | All Costs, Budgets, Pricing, Savings, Usage (including exports), and Orders endpoints                     | Requires `owner` or `billing_admin` role at `console.zcp.zsoftly.ca`.                                                                      |
| CLI / Terraform                  | Not supported yet                                                                                         | Legacy v1 CLI and Terraform tools do not cover Core v2 Cost Management endpoints.                                                          |

## Analyze Costs, Set Budgets, and Export Usage

### In the Console

1. Sign in to `https://console.zcp.zsoftly.ca` and select your account.
2. Open **Billing** -> **Cost Explorer** to group spend by service, region, or tag.
3. Open **Billing** -> **Budgets** to create a monthly budget alert threshold.
4. Open **Billing** -> **Pricing calculator** to save an estimate for a new workload before
   launching resources.
5. Open **Billing** -> **Savings** to inspect optimization recommendations, or **Billing** ->
   **Usage** to download CSV or JSON usage exports.

### With the Core v2 API

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Read paginated usage with a read-only Personal API Token (billing scope)
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/usage?from=2026-11-01T00:00:00Z&to=2026-12-01T00:00:00Z&limit=100"

# Query Cost Explorer breakdown (Console Session JWT)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/costs"

# Create a monthly spend budget (Console Session JWT)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"example-ca-prd-monthly","amountCents":50000,"currency":"CAD"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/budgets"

# List automated savings recommendations (Console Session JWT)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/recommendations"

# Calculate a pricing estimate without saving (Console Session JWT)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"region":"YOW1","items":[]}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/pricing/estimate"
```

## Key API Endpoints

Explore every operation and schema in the Interactive API Explorer:
[Costs](https://api.zcp.zsoftly.ca/v1/docs#tag/costs),
[Budgets](https://api.zcp.zsoftly.ca/v1/docs#tag/budgets),
[Pricing](https://api.zcp.zsoftly.ca/v1/docs#tag/pricing),
[Savings](https://api.zcp.zsoftly.ca/v1/docs#tag/savings),
[Usage](https://api.zcp.zsoftly.ca/v1/docs#tag/usage), and
[Orders](https://api.zcp.zsoftly.ca/v1/docs#tag/orders).

- **Costs**: `GET /v1/accounts/{accountId}/costs`, `.../costs/dimensions`, `.../costs/organization`,
  `.../costs/statement`
- **Budgets**: `GET/POST /v1/accounts/{accountId}/budgets`, `GET/PUT/DELETE .../budgets/{budgetId}`,
  `GET .../budget-alerts`, `GET .../budgets/{budgetId}/alerts`
- **Pricing**: `GET .../pricing/catalogue`, `GET .../pricing/capacity`, `POST .../pricing/check`,
  `POST .../pricing/estimate`, `GET/POST/PUT/DELETE .../pricing/estimates`
- **Savings**: `GET .../recommendations`, `GET .../{recommendationId}`, `POST .../dismiss`,
  `POST .../reopen`
- **Usage**: `GET .../usage` (PAT `billing` scope supported), `GET .../usage/summary`,
  `GET .../usage/export`, `GET .../usage/exports`
- **Orders**: `GET/POST .../orders`, `GET .../orders/{orderId}`, `POST .../orders/{orderId}/cancel`,
  `GET .../orders/{requestId}/launch`

## Troubleshooting

- **`401 unauthorized`**: Missing, invalid, or expired token or session.
- **`403 token_not_permitted`**: You used a `zcp_pat_*` token on a Costs, Budgets, Pricing, Savings,
  Orders, or Usage Export route. Use a `zcp_pat_*` token with the `billing` scope only for
  `GET .../usage`, `.../billing/status`, `.../billing/invoices`, and `.../billing/payment-methods`.
- **`404 Not Found` on billing or usage routes**: Your account role is `member` instead of `owner`
  or `billing_admin`. Request a billing role change from your organization owner.
- **`400 invalid usage request`**: Confirm `from` and `to` are ISO 8601 UTC timestamps, `to` is
  after `from`, the range is 400 days or less, and `limit` is between 1 and 200.
- **`429 Too Many Requests`**: Space out automated usage exports and reuse `nextCursor` pagination
  cleanly.

See also: [Billing Overview](/public-cloud/billing/),
[Resource Tags and Tag Policies](/public-cloud/account/tags/),
[API Quickstart](/public-cloud/api/quickstart/).
