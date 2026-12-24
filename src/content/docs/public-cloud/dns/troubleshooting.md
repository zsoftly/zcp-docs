---
title: DNS Troubleshooting
description:
  Fix common problems with ZCP DNS zones and record sets. Console messages, delegation, DNSSEC and
  changes that have not reached resolvers yet.
---

Start with the message the console shows. Each one below comes with its fix.

## Check What Resolvers See

Query a public resolver for the name and type:

```bash
dig @1.1.1.1 +short A www.example.ca
dig @1.1.1.1 NS example.ca
```

Read the `status` in the header of the `NS` answer first. `SERVFAIL` means the resolver could not
answer, often because of a DNSSEC problem: see [DNSSEC](#dnssec). If the status is `NOERROR` and the
answer does not list the name servers that the zone lists under **Name servers**, the domain is not
delegated to ZCP. Resolvers still ask the old name servers, and your record sets in ZCP are not
used.

## The Change Has Not Shown Up

Resolvers can keep an old answer until its TTL runs out. With the default TTL of 3600, wait up to an
hour. Lower the TTL before planned changes. See [TTL](/public-cloud/dns/records#ttl).

## Zone Creation

- **This name cannot be used for a zone.** The name is reserved. Choose another name.
- **Another account already holds this name.** Another account has verified this name, a parent or a
  child of it. Contact support if you own the domain.
- **This account already has a zone with this name.** Open the existing zone.
- **This account has reached its number of DNS zones.** Delete a zone you no longer need, or contact
  support.
- **This name was released recently and is held for 30 days.** Choose another name, or wait.
- **This name is already hosted elsewhere at ZSoftly. Contact support to move it.**

## Verification

- **The TXT record was not found yet.** Check that the record name starts with `_zcp-challenge.` and
  that the value matches the one in the console. Add the record where the domain's DNS is served
  today, not in the new zone. Wait a few minutes, then select **Verify** again.
- **The time to verify has passed.** Delete the zone and create it again for a new record.
- **Public DNS could not be read just now.** Try again in a few minutes.

## Delegation

**Not delegated to ZSoftly** means public DNS does not return ZCP's name servers for the domain yet.

1. At the registrar, check that the domain's name servers are exactly those the zone lists.
2. Wait for the change to reach public DNS. It can take some hours.
3. Select **Check delegation** again.

## Record Sets

- **A record set with this name and type already exists.** Select **Edit** on the existing set and
  add your value on a new line.
- **This record conflicts with another one, such as a CNAME next to other records.** A name with a
  `CNAME` holds no other record. Delete the other sets at that name, or use a different name.
- **This type of record cannot be set on the zone's own name.** `CNAME` and `NS` are not allowed at
  `@`. Use an `A` or `AAAA` set at `@`.
- **This record set changed since you opened it.** Someone else saved the set. The console shows its
  current values. Make your change again.
- **This zone has reached its number of record sets.** Delete sets you no longer need, or contact
  support.
- **The template would change records that are there.** Select **Replace the record sets above**, or
  edit those sets first.
- **Too many changes in a short time.** Wait a minute, then try again.

## Permissions

- **Your role in this account does not allow this change.** Only the owner manages zones and DNSSEC.
  The owner and members change record sets.
- **For this change, sign in again with your second factor.** Select **Sign in again**, then repeat
  the change.

## DNSSEC

- **DNSSEC must stay on while the parent zone publishes a DS record.** Remove the zone's DS records
  at your registrar first, then select **Turn off DNSSEC** again.
- **DNSSEC must stay on until the safety period ends.** Try again after the time the console shows.
- **Your registrar publishes a different DS record.** Replace the DS records at your registrar with
  the ones the zone shows.

Check that the parent zone publishes the DS records:

```bash
dig +dnssec +short DS example.ca
```

## Deleting a Zone

- **Turn off deletion protection before deleting the zone.** Under **Zone settings**, turn off
  **Deletion protection**.
- **Turn off DNSSEC before deleting the zone.** See
  [Turn Off DNSSEC](/public-cloud/dns/overview#turn-off-dnssec).

## Still Stuck

- **This zone needs a check by ZSoftly support before it can be changed.** Open a support ticket
  with the zone name.
- **DNS is not available right now.** Try again in a few minutes. If the problem continues, contact
  support.

See also: [DNS Overview](/public-cloud/dns/overview), [DNS Records](/public-cloud/dns/records)
