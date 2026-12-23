---
title: A and AAAA Records
description:
  Point a name at an IPv4 address with an A record set, or at an IPv6 address with an AAAA record
  set, in a ZCP DNS zone.
---

An `A` record set points a name at one or more **IPv4** addresses. An `AAAA` record set points a
name at one or more **IPv6** addresses.

## Fields

| Field         | Example                          | Notes                                    |
| ------------- | -------------------------------- | ---------------------------------------- |
| Name          | `@` or `www`                     | `@` is the zone name itself.             |
| Type          | `A` or `AAAA`                    |                                          |
| TTL (seconds) | `3600`                           | From 60 to 86400.                        |
| Values        | `203.0.113.10` or `2001:db8::10` | One address per line, up to 100 per set. |

## Add an A or AAAA Record Set

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name**, for example `www`.
4. Choose the **Type**: `A` for IPv4 or `AAAA` for IPv6.
5. Enter the **TTL (seconds)**, or keep the default.
6. Enter the **Values**: one address per line, for example `203.0.113.10`.
7. Select **Save record set**.

To point the zone name and `www` at one server in one step, use the **Website** record template. It
adds an `A` set, an optional `AAAA` set, and a `CNAME` that makes `www` an alias of the zone name.
See [Record Templates](/public-cloud/dns/records#record-templates).

## Example

| Name   | Type   | TTL (seconds) | Values                           |
| ------ | ------ | ------------- | -------------------------------- |
| `@`    | `A`    | `3600`        | `203.0.113.10`                   |
| `www`  | `A`    | `3600`        | `203.0.113.10`<br>`203.0.113.11` |
| `ipv6` | `AAAA` | `3600`        | `2001:db8::10`                   |

## Verify

```bash
dig +short A www.example.ca
dig +short AAAA ipv6.example.ca
```

## Rules

- An `A` value is an IPv4 address. An `AAAA` value is an IPv6 address.
- Several addresses at one name live in one set. To add an address, select **Edit** on the set and
  add a line. See
  [Several Values per Name and Type](/public-cloud/dns/records#several-values-per-name-and-type).
- Publish both an `A` and an `AAAA` set at one name to serve IPv4 and IPv6 clients.
- Point the zone name itself at an address with `A` or `AAAA`. A `CNAME` is not allowed there.

See also: [CNAME](/public-cloud/dns/records/cname), [Worked Examples](/public-cloud/dns/examples),
[DNS Records](/public-cloud/dns/records)
