---
title: DNS Records
description:
  Record sets in ZCP DNS zones, the record types the console offers, the shared rules for names,
  values and TTLs, and how to add, edit and delete a record set.
---

A **record set** is every record of one name and type, such as all the `A` records of
`www.example.ca`. In the console you add, edit and delete record sets, not single records. Each set
has a **Name**, a **Type**, a **TTL (seconds)** and one or more **Values**.

ZCP keeps the zone's `SOA` record and its own `NS` records at the zone name. They show as **Managed
by ZSoftly** and cannot be changed.

## Record Types

| Type         | Purpose                                         | Page                                           |
| ------------ | ----------------------------------------------- | ---------------------------------------------- |
| `A` / `AAAA` | Point a name at an IPv4 or IPv6 address         | [A and AAAA](/public-cloud/dns/records/a-aaaa) |
| `CNAME`      | Make one name an alias of another               | [CNAME](/public-cloud/dns/records/cname)       |
| `MX`         | Route email to a mail server                    | [MX](/public-cloud/dns/records/mx)             |
| `TXT`        | Publish text, such as SPF, DKIM or verification | [TXT](/public-cloud/dns/records/txt)           |
| `CAA`        | Choose which certificate authorities may issue  | [CAA](/public-cloud/dns/records/caa)           |
| `NS`         | Delegate a subdomain to other name servers      | [NS](/public-cloud/dns/records/ns)             |
| `SRV`        | Publish the host and port of a service          | This page, under [SRV](#srv)                   |

The console does not add `DS` or `PTR` record sets. To name a public IPv4 address, use
[Reverse DNS](/public-cloud/dns/overview#reverse-dns).

## Add a Record Set

1. Open the zone from the **DNS zones** page.
2. Under **Record sets**, select **Add record set**.
3. Enter the **Name**. See [Names](#names).
4. Choose the **Type**.
5. Enter the **TTL (seconds)**. The default is 3600.
6. Enter the **Values**, one per line.
7. Select **Save record set**.

The console shows **The record set was saved.** The new set appears in the **Record sets** table.

## Edit a Record Set

1. Under **Record sets**, select **Edit** on the set.
2. Change the **TTL (seconds)** or the **Values**. The name and the type of a set cannot change.
3. Select **Save record set**.

To change the name or the type, add a new record set, then delete the old one. Check the new name
first: if it already has a `CNAME`, the console rejects the new set. A `CNAME` is the exception when
the new set keeps the old name, because a `CNAME` cannot share a name with another set. A `CNAME` is
not allowed at the zone name, so this never applies there. To replace an `A` set with a `CNAME` of
the same name, or the reverse, first delete every set of that name, such as both its `A` and `AAAA`
sets. Otherwise the console shows **This record conflicts with another one, such as a CNAME next to
other records.**

If someone changed the set while you edited it, the console shows its current values. Make your
change again.

## Delete a Record Set

1. Under **Record sets**, select **Delete** on the set.
2. Confirm with **Delete**.

Every record of that name and type is removed. Resolvers can keep the old answer until its TTL runs
out.

## Names

- Enter `@` for the zone name itself, for example `example.ca`.
- Enter a name relative to the zone, such as `www` for `www.example.ca`. You can also enter the full
  name, `www.example.ca`.
- A `*` as the first label makes a wildcard, such as `*.example.ca`.
- Names can hold letters, digits, hyphens and underscores, as in `_dmarc`.

## Values

- Enter host names in full, such as `mail.example.ca`. ZCP adds the final dot. ZCP never reads a
  host name as relative to the zone.
- An IP address is not a valid host name value. Point a name at an address with an `A` or `AAAA`
  record.
- List each value only once in a set.

## TTL

The **TTL (seconds)** is how long resolvers may keep the answer. It is a whole number from 60
to 86400. The default is 3600 (one hour).

Lower the TTL to 300 a day before you plan to change a record set, so the change reaches resolvers
sooner. Raise it again once the set is stable.

## Several Values per Name and Type

One record set holds from 1 to 100 values. To add a value to a name and type that already has a set,
select **Edit** on that set and add the value on a new line. Use this to add a second `A` address, a
second `MX` server or a third `TXT` value.

The console refuses a new record set whose name and type already exist: **A record set with this
name and type already exists. Edit the existing record set to change it.**

To remove one value, edit the set and delete that line. To remove every value, delete the set.

## SRV

An `SRV` record set publishes the host and port of a service. Its name starts with the service and
the protocol, such as `_sip._tcp`. Enter each value as priority, weight, port and target, for
example `10 5 5060 sip.example.ca`.

## Record Templates

**Record templates** add the record sets a service needs in one step.

1. Open the zone. Under **Record templates**, choose the **Template**.
2. Fill in the template's fields.
3. Select **Preview**. The console lists the **Record sets this writes**.
4. If the template would change record sets that are there, the console lists them under **Record
   sets this replaces**. Select **Replace the record sets above** to go ahead, or edit those sets
   first.
5. Select **Apply template**.

The console shows **The template was applied.**

The templates include **Website**, **Let's Encrypt certificates only**, **SPF**, **DMARC**, **DKIM
key**, and templates for common mail providers. A template adds its `TXT` and `CAA` values next to
the values already there. Two values with the same purpose at one name conflict, such as two SPF
values.

## Known Limitations

- A `CNAME` cannot share a name with any other record, and it holds exactly one value.
- You cannot set `CNAME` or `NS` on the zone name itself.
- A wildcard name cannot hold an `NS` set.
- The name and the type of a record set cannot change. Add a new set, then delete the old one. When
  a `CNAME` takes the name of another set, or gives its name to one, delete the old sets of that
  name first. This never applies at the zone name, where a `CNAME` is not allowed.
- The console does not add `DS` or `PTR` record sets.
- A zone holds up to 5,000 record sets, unless ZSoftly has set another limit for the account.

## Who Can Change Records

The owner and members of the account can add, edit and delete record sets and apply templates. A
billing administrator can read them. A personal API token can read them with the
[API](/public-cloud/dns/api/), but it cannot change them.

See also: [DNS Overview](/public-cloud/dns/overview), [Worked Examples](/public-cloud/dns/examples),
[Troubleshooting](/public-cloud/dns/troubleshooting)
