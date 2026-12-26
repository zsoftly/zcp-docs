---
title: DNS Examples
description:
  Common DNS setups in a ZCP DNS zone, step by step in the console. Host a website, route email,
  verify a domain, restrict certificates, delegate a subdomain, and change or remove a record set.
---

Each example uses the zone `example.ca`. Open the zone first: in the console menu, under **Domains,
DNS & Email**, open **DNS**, then **DNS zones**, and select the zone. Most examples end with a `dig`
command to check the answer.

## Host a Website

Point the zone name and `www` at a server with the address `203.0.113.10`.

1. Under **Record templates**, choose the **Template** **Website**.
2. Enter the **IPv4 address** `203.0.113.10`. Optional: enter the **IPv6 address**.
3. Select **Preview**. The console lists an `A` set at `@` and a `CNAME` at `www`.
4. Select **Apply template**.

To add the record sets by hand, add an `A` set at `@` with the value `203.0.113.10`, then a `CNAME`
set at `www` with the value `example.ca`. See
[Add a Record Set](/public-cloud/dns/records#add-a-record-set).

```bash
dig +short example.ca
dig +short www.example.ca
```

## Route Email

Send mail for `example.ca` to two mail servers.

1. Under **Record sets**, select **Add record set**.
2. Enter the **Name** `@` and choose the **Type** `MX`.
3. Enter the **Values** on two lines: `10 mail.example.ca` and `20 mail2.example.ca`.
4. Select **Save record set**.
5. Give each mail server an `A` record set, such as `mail` with the value `203.0.113.25`.
6. Under **Record templates**, apply **SPF** with the **Mechanisms** `mx`, then **DMARC** with a
   **Policy** and a **Report address**.

If you use a mail provider, apply its template instead of steps 1 to 5. If the template adds an SPF
value, apply only **DMARC** in step 6, so the name keeps one SPF value.

```bash
dig +short MX example.ca
dig +short TXT example.ca
dig +short TXT _dmarc.example.ca
```

## Verify Domain Ownership for a Service

A service asks you to publish `example-verification=abc123` at the zone name.

1. If the zone has no `TXT` set at `@`, select **Add record set**, enter the **Name** `@`, choose
   the **Type** `TXT`, and enter the value without quotes.
2. If a `TXT` set at `@` exists, select **Edit** on it and add the value on a new line.
3. Select **Save record set**.

```bash
dig +short TXT example.ca
```

## Restrict Certificate Issuance

Allow only one certificate authority, `ca.example.com`, to issue certificates.

1. Under **Record sets**, select **Add record set**.
2. Enter the **Name** `@` and choose the **Type** `CAA`.
3. Enter the **Values** on two lines: `0 issue "ca.example.com"` and `0 issuewild "ca.example.com"`.
4. Select **Save record set**.

```bash
dig +short CAA example.ca
```

## Delegate a Subdomain

Let another DNS provider answer for `dev.example.ca`.

1. Under **Record sets**, select **Add record set**.
2. Enter the **Name** `dev` and choose the **Type** `NS`.
3. Enter the provider's name servers in **Values**, one per line, for example `ns1.example.com` and
   `ns2.example.com`.
4. Select **Save record set**.

```bash
dig +short NS dev.example.ca
```

## Move a Website to a New Address

Move the website you set up in [Host a Website](#host-a-website) from `203.0.113.10` to
`203.0.113.20`. Keep the wait for resolvers short. `www` is an alias of the zone name, so you change
only the `A` set at `@`.

If an `AAAA` set at `@` holds the old server's IPv6 address, do steps 1 to 3 on that set too, with
the new IPv6 address. If the new server has no IPv6 address, lower the set's TTL a day before the
move as in step 1. Delete the set on the day of the move, once at least the old TTL has passed.
Resolvers can still return the old address for up to the lowered TTL after you delete it.

1. A day before the move, select **Edit** on the `A` set at `@`. If the **TTL (seconds)** is higher
   than `300`, set it to `300`, and select **Save record set**.
2. On the day of the move, once at least the old TTL has passed since step 1, select **Edit** on the
   set again. Replace the value with `203.0.113.20`, and select **Save record set**.
3. Once the new address works, set the TTL back to `3600`.

```bash
dig +short example.ca
dig +short www.example.ca
```

## Remove a Record Set

1. Under **Record sets**, select **Delete** on the set.
2. Confirm with **Delete**.

To remove one value and keep the others, select **Edit** on the set, delete that line, and select
**Save record set**.

See also: [DNS Records](/public-cloud/dns/records),
[Troubleshooting](/public-cloud/dns/troubleshooting)
