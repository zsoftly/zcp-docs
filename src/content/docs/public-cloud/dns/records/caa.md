---
title: CAA Records
description:
  Choose which certificate authorities may issue certificates for a domain with a CAA record set in
  a ZCP DNS zone, with the value format.
---

A `CAA` record set lists the certificate authorities that may issue certificates for a name. A
certificate authority checks it before it issues a certificate. With no `CAA` record, any authority
may issue.

## Fields

| Field         | Example                    | Notes                                        |
| ------------- | -------------------------- | -------------------------------------------- |
| Name          | `@`                        | `@` covers the zone name and names below it. |
| Type          | `CAA`                      |                                              |
| TTL (seconds) | `3600`                     | From 60 to 86400.                            |
| Values        | `0 issue "ca.example.com"` | Flags, tag and quoted value, one per line.   |

## Add a CAA Record Set

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name**, for example `@`.
4. Choose the **Type** `CAA`.
5. Enter the **TTL (seconds)**, or keep the default.
6. Enter the **Values**, one per line: the flags, the tag and the value in double quotes, for
   example `0 issue "ca.example.com"`.
7. Select **Save record set**.

The **Let's Encrypt certificates only** record template adds `issue` and `issuewild` values for that
authority. See [Record Templates](/public-cloud/dns/records#record-templates).

## Tags

- `issue`: the authority may issue certificates for the name.
- `issuewild`: the authority may issue wildcard certificates for the name.
- `iodef`: where authorities report a refused request, such as `mailto:security@example.ca`.

## Example

| Name | Type  | TTL (seconds) | Values                                                                                                 |
| ---- | ----- | ------------- | ------------------------------------------------------------------------------------------------------ |
| `@`  | `CAA` | `3600`        | `0 issue "ca.example.com"`<br>`0 issuewild "ca.example.com"`<br>`0 iodef "mailto:security@example.ca"` |

## Verify

```bash
dig +short CAA example.ca
```

## Rules

- The flags are a number from 0 to 255. Use `0`.
- The tag is `issue`, `issuewild` or `iodef`.
- The value is plain ASCII text in double quotes. It cannot hold another double quote or a
  backslash.
- Before you add `CAA` records, list every authority that issues certificates for the domain. If you
  leave an authority out, its next renewal fails.

See also: [TXT](/public-cloud/dns/records/txt), [DNS Records](/public-cloud/dns/records)
