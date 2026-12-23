---
title: API Reference
sidebar_position: 3
---

The ZSoftly Cloud API is a JSON API over HTTPS. Set `ZCP_API` to the API address,
`https://cloud.zsoftly.ca/api`, without a trailing slash. Every route starts with `$ZCP_API/v1`.

## Specification

ZSoftly does not publish an OpenAPI file for this API. The routes a token can read are described on
this page and the pages linked from it.

The specification describes the routes the console uses, with their parameters and responses. A
personal API token reads only the routes listed in
[What a Token Can Do](/public-cloud/api/authentication/#what-a-token-can-do).

## How Routes Are Organized

- `/v1/accounts` lists the accounts you belong to.
- `/v1/accounts/{id}/...` holds everything that belongs to one account. `{id}` is an account ID from
  `GET /v1/accounts`.
- `/v1/me/...` holds your own settings, such as your API tokens.
- `/v1/public/...` holds public settings that need no credential.

| Area                 | Routes under `/v1/accounts/{id}`                                             | With a token |
| -------------------- | ---------------------------------------------------------------------------- | ------------ |
| Account              | `/activation`                                                                | Read         |
| Team                 | `/members`, `/invitations`                                                   | Read         |
| Billing and usage    | `/billing/status`, `/billing/invoices`, `/billing/payment-methods`, `/usage` | Read         |
| Domains              | `/domains`                                                                   | Read         |
| DNS and reverse DNS  | `/dns`, `/reverse-dns`                                                       | Read         |
| Certificates         | `/certificates`                                                              | Read         |
| Resources and orders | `/resources`, `/orders`, `/instances`                                        | None         |
| Containers           | `/registry`, `/container-apps`, `/container-jobs`                            | None         |
| Secrets              | `/secrets`                                                                   | None         |
| Managed databases    | `/databases`                                                                 | None         |
| Billing credits      | `/billing/coupons`                                                           | None         |

**Read** means `GET` requests only. **None** means the routes refuse a token with `403` and the code
`token_not_permitted`. Routes under `/v1/me`, including your API token routes, also refuse a token.
To make changes, sign in to the console.

## Versioning

The version is in the path: `/v1`. New fields can appear in `/v1` responses. Ignore fields you do
not know.

## Pagination

Long lists return one page at a time. The specification shows how each route paginates:

- Usage takes `limit` and `cursor`. Send the `nextCursor` from one response as the `cursor` in the
  next request. `nextCursor` is `null` on the last page.
- Resource lists return at most 25 items a page. Follow `nextPage`, even when a page is empty.

## Errors

Errors come in one of three shapes. Read `code` when there is one: it is stable, and the message can
change.

- `{"error": "<message>", "code": "<code>"}`. Some responses have no `code`.
- `{"error": {"code": "<code>", "message": "<message>", "fields": ["<field>"]}}`. When the service
  identifies the refused parts of the request, `fields` lists them.
- On the domain routes only: `{"error": {"message": "<message>"}}`. Some responses add a `code`
  inside `error`.

| Status | Meaning                                                                               |
| ------ | ------------------------------------------------------------------------------------- |
| `400`  | A parameter is not valid.                                                             |
| `401`  | The token is missing, wrong, expired or revoked.                                      |
| `403`  | `token_not_permitted`: the route does not accept a token, or the request is a change. |
| `404`  | The account or resource does not exist, or your role does not allow the read.         |
| `502`  | A provider behind the service did not answer. Retry later.                            |
| `503`  | The service cannot answer right now. Retry later, with a growing delay.               |

## Console Documentation

The console has its own guides for each service, with requests and responses for the routes a token
can read. Sign in at `https://cloud.zsoftly.ca` and open **Documentation**. Start with **Start here
for agents**.

See also: [Authentication](/public-cloud/api/authentication/),
[API Quickstart](/public-cloud/api/quickstart/)
