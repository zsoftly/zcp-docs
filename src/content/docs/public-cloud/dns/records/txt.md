---
title: TXT Records
description:
  Publish text with a TXT record set in a ZCP DNS zone, for SPF, DKIM, DMARC and domain
  verification, with the value format and limits.
---

A `TXT` record set publishes text at a name. Mail servers read SPF, DKIM and DMARC values from `TXT`
records. Many services ask for a `TXT` value to prove you own a domain.

## Fields

| Field         | Example          | Notes                                |
| ------------- | ---------------- | ------------------------------------ |
| Name          | `@`, `_dmarc`    | `@` is the zone name itself.         |
| Type          | `TXT`            |                                      |
| TTL (seconds) | `3600`           | From 60 to 86400.                    |
| Values        | `v=spf1 mx -all` | The text itself, one value per line. |

## Add a TXT Record Set

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name**, for example `@` or `_dmarc`.
4. Choose the **Type** `TXT`.
5. Enter the **TTL (seconds)**, or keep the default.
6. Enter the **Values**, one per line: the text itself, without quotes.
7. Select **Save record set**.

For SPF, DKIM and DMARC, the **SPF**, **DKIM key** and **DMARC** record templates build the value
for you. See [Record Templates](/public-cloud/dns/records#record-templates).

## Example

| Name                   | Type  | TTL (seconds) | Values                                            |
| ---------------------- | ----- | ------------- | ------------------------------------------------- |
| `@`                    | `TXT` | `3600`        | `v=spf1 mx -all`<br>`example-verification=abc123` |
| `_dmarc`               | `TXT` | `3600`        | `v=DMARC1; p=none; rua=mailto:dmarc@example.ca`   |
| `selector1._domainkey` | `TXT` | `3600`        | `v=DKIM1; k=rsa; p=MIIBIjANBgkq...`               |

## Verify

```bash
dig +short TXT example.ca
dig +short TXT _dmarc.example.ca
```

`dig` shows each value in double quotes. The quotes are part of the DNS answer format, not of the
value.

## Rules

- Write the value without quotes. ZCP splits a long value into the parts DNS needs.
- A value can hold up to 4080 bytes.
- Several values at one name live in one set. To add a value, select **Edit** on the set and add a
  line.
- Keep one SPF value per name. Two SPF values make SPF fail at the receiving server.

See also: [MX](/public-cloud/dns/records/mx), [Worked Examples](/public-cloud/dns/examples),
[DNS Records](/public-cloud/dns/records)
