---
title: CNAME Records
description:
  Make one name an alias of another host name with a CNAME record set in a ZCP DNS zone, and the
  rules a CNAME must follow.
---

A `CNAME` record set makes one name an alias of another host name. Resolvers follow the alias and
return the target's addresses.

## Fields

| Field         | Example         | Notes                                   |
| ------------- | --------------- | --------------------------------------- |
| Name          | `www` or `shop` | Never `@`, the zone name itself.        |
| Type          | `CNAME`         |                                         |
| TTL (seconds) | `3600`          | From 60 to 86400.                       |
| Values        | `example.ca`    | Exactly one host name, written in full. |

## Add a CNAME Record Set

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name**, for example `www`.
4. Choose the **Type** `CNAME`.
5. Enter the **TTL (seconds)**, or keep the default.
6. Enter the target host name in **Values**, for example `example.ca`. ZCP adds the final dot.
7. Select **Save record set**.

## Example

| Name   | Type    | TTL (seconds) | Values              |
| ------ | ------- | ------------- | ------------------- |
| `www`  | `CNAME` | `3600`        | `example.ca`        |
| `shop` | `CNAME` | `3600`        | `shops.example.com` |

## Verify

```bash
dig +short CNAME www.example.ca
dig +short www.example.ca
```

The first command returns the target. The second returns the target's addresses.

## Rules

- A `CNAME` set holds exactly one value.
- A name with a `CNAME` holds no other record. The console refuses a `CNAME` next to other records:
  **This record conflicts with another one, such as a CNAME next to other records.**
- You cannot set a `CNAME` on the zone name itself. Point the zone name at an address with an `A` or
  `AAAA` record set instead. See [A and AAAA](/public-cloud/dns/records/a-aaaa).
- The value is a host name, not an IP address.

See also: [A and AAAA](/public-cloud/dns/records/a-aaaa), [DNS Records](/public-cloud/dns/records),
[Troubleshooting](/public-cloud/dns/troubleshooting)
