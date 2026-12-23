---
title: NS Records
description:
  Delegate a subdomain of a ZCP DNS zone to other name servers with an NS record set, and the rules
  for NS records.
---

An `NS` record set below the zone name delegates a subdomain to other name servers. Those name
servers then answer for the subdomain.

ZCP keeps the `NS` records at the zone name itself. They show as **Managed by ZSoftly**. To point
your domain at ZCP, set its name servers at the registrar. See
[Point the Domain at the Zone](/public-cloud/dns/overview#point-the-domain-at-the-zone).

## Fields

| Field         | Example           | Notes                                   |
| ------------- | ----------------- | --------------------------------------- |
| Name          | `dev`             | The subdomain. Never `@` or a `*` name. |
| Type          | `NS`              |                                         |
| TTL (seconds) | `3600`            | From 60 to 86400.                       |
| Values        | `ns1.example.com` | One name server host name per line.     |

## Delegate a Subdomain

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name** of the subdomain, for example `dev` for `dev.example.ca`.
4. Choose the **Type** `NS`.
5. Enter the **TTL (seconds)**, or keep the default.
6. Enter the **Values**: each name server's host name on its own line, for example `ns1.example.com`
   and `ns2.example.com`.
7. Select **Save record set**.

## Example

| Name  | Type | TTL (seconds) | Values                                 |
| ----- | ---- | ------------- | -------------------------------------- |
| `dev` | `NS` | `3600`        | `ns1.example.com`<br>`ns2.example.com` |

## Verify

```bash
dig +short NS dev.example.ca
```

## Rules

- You cannot add an `NS` set on the zone name itself or on a wildcard name.
- List at least two name servers when the other provider gives two or more.
- The values are host names, not IP addresses.
- After you delegate a subdomain, records for it live on the other name servers. Resolvers do not
  use records you add in this zone for names below it.

See also: [DNS Overview](/public-cloud/dns/overview), [DNS Records](/public-cloud/dns/records)
