---
sidebar_position: 3
title: Profile Setup
description:
  Manage your ZCP V2 user profile, preferences, personal API tokens, notification settings, account
  limits, and activity logs in console.zcp.zsoftly.ca.
---

In ZCP V2 (`https://console.zcp.zsoftly.ca`), personal user settings live under **My Profile**,
while account-wide resources, billing, team access, limits, and audit logs live under **Account**
and **IAM** for the currently selected Personal or Organization Account.

:::tip

To invite organization members, manage custom IAM roles and policies, enforce SSO, or configure
account-wide security, see [IAM Overview](/public-cloud/iam/overview/) and
[Account Security](/public-cloud/iam/security/).

:::

## Manage My Profile

Sign in at `https://console.zcp.zsoftly.ca` and open **My Profile** from the account menu:

- **Profile and preferences**: update your display language (English or Canadian French), theme
  (Light or Dark mode), time zone, and welcome/terms status (`/v1/me/*`).
- **Multi-factor authentication (MFA)**: manage your second sign-in factor through the identity
  provider (`https://id.zcp.zsoftly.ca`). Sensitive actions in ZCP V2 require a verified MFA check
  within the last 15 minutes (`900s`).
- **Notification settings**: configure optional in-app and email notifications under **My Profile**
  -> **Notifications** (`/v1/me/notification-settings`).
- **Personal API tokens (`zcp_pat_*`)**: create and revoke single-account, read-only personal API
  tokens under **My Profile** -> **API tokens**.

## Personal API Tokens vs Console Session JWTs

ZCP V2 enforces a strict boundary between browser sessions and personal API tokens:

| Credential                       | Where to Manage                                 | Scope                                                                                                                                         |
| -------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Console Session JWT (OIDC)       | Interactive sign-in at `console.zcp.zsoftly.ca` | Full read and write access governed by your account RBAC role, with `900s` MFA step-up on sensitive actions                                   |
| Personal API Token (`zcp_pat_*`) | **My Profile** -> **API tokens**                | Single-account, read-only `GET` access across 6 scopes (`account`, `billing`, `team`, `domains`, `dns`, `certificates`), max 365-day lifetime |

See [API Authentication](/public-cloud/api/authentication/) for step-by-step token creation and
revocation.

## Account Limits and Quota Increases

New accounts start with baseline limits to prevent promotional abuse while fitting initial
deployments:

- **4** vCPUs
- **8 GB** of memory
- **2** instances
- **2** public IP addresses

Accounts keep starting limits until the first successful payment (a settled invoice or prepaid
wallet credit covering expected usage). Quota increases carry no extra fee; you pay standard rates
for resources you consume.

To inspect limits or request an increase:

1. Select your target account in `https://console.zcp.zsoftly.ca`.
2. Open **Account** -> **Limits & requests** (or submit via
   `POST /v1/accounts/{accountId}/requests`).
3. Choose **Quota increase**, specify the region (`YOW1` or `YUL1`), requested limit, and workload
   justification, then submit.

You can also open a [Support Ticket](/public-cloud/support/) in the Console or email
[support@zsoftly.ca](mailto:support@zsoftly.ca) with your account ID and required limits.

## Activity Logs and Audit Trails

Open **Account** -> **Activity** to inspect merged infrastructure and Core v2 platform audit events
and export filtered trails as CSV or JSON. See
[Account Activity, Notifications, and Limits](/public-cloud/account/activity-and-limits/) for API
endpoints and export options.

## Billing Information

Account owners and billing administrators manage billing addresses, tax details, payment methods,
prepaid wallet credit, and invoices under **Billing** in the Console. See
[Billing Overview](/public-cloud/billing/) and
[Cost Management](/public-cloud/billing/cost-management/).
