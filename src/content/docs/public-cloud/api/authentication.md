---
title: Authentication
sidebar_position: 1
description:
  Understand public endpoints, personal API tokens (zcp_pat_*), interactive Keycloak OIDC sessions,
  and MFA step-up requirements in the ZSoftly Cloud API.
---

The ZSoftly Cloud API (`https://api.zcp.zsoftly.ca`) separates unauthenticated public routes,
read-only personal API tokens, interactive console sessions, and step-up MFA checks.

## Authentication Modes

| Mode                         | Credential                                  | What It Allows                                                                      |
| ---------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------- |
| **Public endpoints**         | None                                        | Unauthenticated reads under `/v1/public/*` (regional availability, public metadata) |
| **Personal API tokens**      | `Authorization: Bearer zcp_pat_...`         | Single-account, read-only `GET` requests on approved customer routes                |
| **Interactive OIDC session** | Keycloak OIDC session (`id.zcp.zsoftly.ca`) | Full read and write console actions governed by your account RBAC role              |
| **MFA step-up**              | Second factor within 15 minutes             | Required for sensitive actions such as creating tokens, DNSSEC, IAM, or transfers   |

Staff tokens (`zcp_sat_*`) are VPN-gated operator credentials and are isolated from public customer
workflows. See [Security and Authentication Architecture](/architecture/security-and-auth/) for the
full boundary model.

## Public Endpoints

Routes under `/v1/public/*` require no credentials and can be called directly over HTTPS:

```bash
curl -sS "https://api.zcp.zsoftly.ca/v1/openapi.json"
```

## Personal API Tokens (`zcp_pat_*`)

You create personal API tokens in the console under **My Profile → API tokens**. Each token is
read-only and covers one account.

### Before You Start

- A ZSoftly Cloud account that you own or belong to. A token reads only an account its owner belongs
  to.
- A second sign-in factor. To create a token, you must have used it in the last 15 minutes.

## Create a Token

A person creates the token in the console. A token cannot create another token.

1. Sign in to the console at `https://console.zcp.zsoftly.ca`.
2. Open **My Profile**, then **API tokens**.
3. Under **Create a token**, enter a **Token name** and choose one **Account**.
4. Under **Select read permissions**, choose only what your tool needs to read:
   - **Account and activation**: the account list and the account's approval status.
   - **Billing and usage**: billing status, invoices, payment methods and usage.
   - **Members and invitations**: the account's members and open invitations.
   - **Domains**, **DNS and reverse DNS** and **Certificates**: those services, read only.
5. Under **Expires after**, choose a lifetime. A token lasts at most 365 days.
6. Select **Create token**. If the console asks, select **Sign in again**, sign in with your second
   factor and confirm.
7. Under **Copy your token now**, select **Copy** and save the token in your secret store. The
   console shows it only once.
8. Select **I have saved it**.

Each active token needs a unique name within the account. Use a different token for each tool. A
token never gains access to an account you join later.

A token looks like this. The 32 characters after `zcp_pat_` are the token ID, which is safe to show.
The rest is the secret.

```text
zcp_pat_0f3a6c2e9b8d4f1a7c5e3b2d1f0a9e8c_<43 characters>
```

## Send the Token

Set `ZCP_API` to the API address, `https://api.zcp.zsoftly.ca`, without a trailing slash. Keep the
token in `ZCP_TOKEN`. Every route starts with `/v1`.

Send the token in the `Authorization` header:

```bash
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" "$ZCP_API/v1/accounts"
```

A missing, wrong, expired or revoked token gets `401` with `{"error": "unauthorized"}`. If 20 token
checks fail within one minute, your IP address is blocked until one minute after the first failure.
Fix the token before you retry.

## What a Token Can Do

With a token, you send only `GET` requests, and only to these routes. `{id}` is an account ID from
`GET /v1/accounts`.

| Read permission         | Routes                                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Account and activation  | `/v1/accounts`, `/v1/accounts/{id}/activation`                                                                                                   |
| Billing and usage       | `/v1/accounts/{id}/billing/status`, `/v1/accounts/{id}/billing/invoices`, `/v1/accounts/{id}/billing/payment-methods`, `/v1/accounts/{id}/usage` |
| Members and invitations | `/v1/accounts/{id}/members`, `/v1/accounts/{id}/invitations`                                                                                     |
| Domains                 | `/v1/accounts/{id}/domains` and the routes under it                                                                                              |
| DNS and reverse DNS     | `/v1/accounts/{id}/dns`, `/v1/accounts/{id}/reverse-dns` and the routes under them                                                               |
| Certificates            | `/v1/accounts/{id}/certificates` and the routes under it, never a private key                                                                    |

Each route still checks your role in the account. To read billing and usage, you must be an owner or
a billing administrator. To read members and invitations, you must be an owner of an organization.
If your role does not allow the read, you get `404`, as if the account did not exist.

## What a Token Cannot Do

A token cannot create, change or delete anything. You get `403` with the code `token_not_permitted`
for any method other than `GET` and for any route not listed above. This includes the token routes
themselves, instances, orders, containers, secrets and managed databases. To make a change, sign in
to the console.

## Revoke or Replace a Token

- **Revoke:** open **My Profile**, then **API tokens**, select **Revoke token** and confirm. Tools
  that use it stop working on their next request. Revoking cannot be undone.
- **Replace:** create a new token under a new name, update your tool, then revoke the old token.
- **Expiry:** the token stops working when it expires. **API tokens** shows when each token
  **Expires** and when it was **Last used**.
- **Owner leaves:** a token stops working soon after its owner's sign-in is disabled. When the owner
  leaves an account, the token no longer reads that account.

## Interactive Sessions and MFA Requirements

Write operations (creating instances, modifying DNS records, inviting team members, registering
domains, or managing databases) require an interactive Keycloak OIDC session in the web console at
`https://console.zcp.zsoftly.ca`.

Sensitive operations enforce a 15-minute MFA step-up window. If your second-factor check is older
than 15 minutes, the console prompts you to sign in again with your second factor before applying
the change.

## Keep Tokens Secret

Anyone who holds a token can read what it allows until it expires or you revoke it.

- Keep it in an environment variable or a secret store.
- Never put it in source code, a repository, instance user data, a log, a ticket or a chat.
- If it may have leaked, revoke it at once.

Tokens and API reads are free.

See also: [API Quickstart](/public-cloud/api/quickstart/),
[API Reference](/public-cloud/api/reference/)
