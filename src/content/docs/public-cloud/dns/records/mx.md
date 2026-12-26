---
title: MX Records
description:
  Route email for a domain to its mail servers with an MX record set in a ZCP DNS zone, with the
  value format, priorities and mail provider templates.
---

An `MX` record set tells other mail servers where to deliver email for a name. Each value is a
priority and a mail server host name. Senders try the lowest priority first.

## Fields

| Field         | Example              | Notes                                       |
| ------------- | -------------------- | ------------------------------------------- |
| Name          | `@`                  | `@` receives mail for the zone name itself. |
| Type          | `MX`                 |                                             |
| TTL (seconds) | `3600`               | From 60 to 86400.                           |
| Values        | `10 mail.example.ca` | Priority and host, one server per line.     |

## Add an MX Record Set

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name**: `@` to receive mail for the zone name.
4. Choose the **Type** `MX`.
5. Enter the **TTL (seconds)**, or keep the default.
6. Enter the **Values**, one per line: the priority, a space, and the mail server's host name, for
   example `10 mail.example.ca`.
7. Select **Save record set**.

If you use a mail provider, the **Record templates** section has templates for common providers.
They add the provider's `MX` values and, for most, its SPF value. See
[Record Templates](/public-cloud/dns/records#record-templates).

## Example

| Name    | Type | TTL (seconds) | Values                                        |
| ------- | ---- | ------------- | --------------------------------------------- |
| `@`     | `MX` | `3600`        | `10 mail.example.ca`<br>`20 mail2.example.ca` |
| `mail`  | `A`  | `3600`        | `203.0.113.25`                                |
| `mail2` | `A`  | `3600`        | `203.0.113.26`                                |

## Verify

```bash
dig +short MX example.ca
```

## Rules

- The priority is a whole number from 0 to 65535. Senders try the lowest number first.
- Several mail servers at one name live in one set. To add a server, select **Edit** on the set and
  add a line.
- The host is a host name, not an IP address. Give that host an `A` or `AAAA` record set.
- The value `0 .` means the name receives no mail. It must be the only value of the set: remove the
  other `MX` values first.
- Add SPF, DKIM and DMARC as `TXT` record sets. See [TXT](/public-cloud/dns/records/txt).

See also: [TXT](/public-cloud/dns/records/txt), [Worked Examples](/public-cloud/dns/examples),
[DNS Records](/public-cloud/dns/records)
