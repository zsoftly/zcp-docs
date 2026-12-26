---
title: Configure Email Authentication DNS
description:
  Publish and verify dedicated DKIM and DMARC record sets on an existing ZCP DNS zone in the
  console.
sidebar:
  label: Configure Email Authentication DNS
---

Email authentication DNS records help receiving systems check who sent your domain's mail. They
separate mail from your approved systems from mail that only claims to use your domain. This
tutorial configures dedicated DKIM and DMARC record sets on an existing ZCP DNS zone in the console.
It also explains how to handle SPF safely.

In ZCP, a record set holds every value of one name and type, such as all the `TXT` values of
`_dmarc.example.ca`. You add and edit whole record sets in the console. A personal API token can
read zones and record sets, but it cannot change them.

By the end, you will have:

- An inventory of the DNS zone and the systems permitted to send mail
- A published DKIM record set or CNAME at a provider-issued selector
- A DMARC record set in monitoring mode, with reports sent to a mailbox you control
- A verification routine for DNS and authenticated mail from every sender

This guide assumes ZCP already serves the zone. To create a zone and delegate it at your registrar,
see the [DNS overview](/public-cloud/dns/overview).

:::caution

DNS records are only one part of email security. Publishing a DKIM record does not turn on signing
in a sending system, and publishing DMARC does not prove every sender passes it. Test delivered mail
after each change.

:::

## Before You Start

You need:

- An active ZCP DNS zone for a domain you control
- The owner or member role on the account. A billing administrator cannot change record sets.
- Access to every system that sends mail using the domain, including application delivery,
  notifications, support, billing, marketing, and device or service alerts
- A mailbox dedicated to DMARC aggregate reports, such as `dmarc-reports@example.ca`
- The exact DKIM and SPF instructions from each sending system

The `example.ca` names in this guide are placeholders. Replace them with a domain you control. Do
not paste a private DKIM key into DNS. DNS publishes a public key or a provider-issued CNAME target
only.

## Inventory the Zone and Senders

Start by recording the current state:

1. In the console menu, open **DNS & DNSSEC** and open the zone.
2. Under **Zone file**, select **Download zone file**. Keep the file in your change record. It lists
   the record sets you must preserve, and it is your rollback reference.
3. Under **Delegation**, note the name servers of the zone.

Ask both name servers for the records that matter. Replace `example.ca` with your domain, and the
`ns1` and `ns2` placeholders with the name servers listed under **Delegation**.

```bash
for ns in ns1.example.net ns2.example.net; do
  dig TXT example.ca "@$ns" +short
  dig TXT _dmarc.example.ca "@$ns" +short
  dig TXT selector._domainkey.example.ca "@$ns" +short
  dig CNAME selector._domainkey.example.ca "@$ns" +short
done
```

List each legitimate sender, the domain it uses in the visible From address, the envelope sender
domain, and its DKIM selector or CNAME instructions. Include systems that only send occasionally.
Assign an owner who approves changes and reviews DMARC reports. Keep the inventory with the record
values and the date each sender was last tested.

:::caution

Do not delete or replace the root (`@`) `TXT` record set to add SPF. It can hold unrelated domain
verification values. Do not add a second SPF policy at any envelope-sender domain. SPF permits one
policy record and has a limit of 10 DNS lookups, so unreviewed `include` chains are risky. Use the
complete value issued by the systems you authorize, then validate it before changing live mail.

:::

## Understand the Record Names

SPF, DKIM, and DMARC use different DNS names and answer different questions.

- **SPF** is a `TXT` policy at the envelope-sender domain. When that domain is the zone apex, the
  record name is `@`. It can also be a subdomain, such as `bounce.example.ca`. Keep a single,
  complete policy and count the DNS lookups in all authorized includes.
- **DKIM** is a `TXT` record or `CNAME` at `<selector>._domainkey.example.ca`. It lets receivers
  retrieve the public key needed to validate a message signature.
- **DMARC** is a `TXT` record at `_dmarc.example.ca`. It tells receivers what policy to apply when
  the visible From domain does not have aligned authenticated mail, and it requests reports.

The receiving system needs SPF or DKIM to authenticate and align with the visible From domain for a
DMARC pass. DNS configuration alone cannot make that happen. Configure each sending system to use
the correct domain, turn on its DKIM signing, and send a test message after publication.

For a standards reference on SPF record selection and lookup limits, see
[RFC 7208](https://www.rfc-editor.org/info/rfc7208).

## Publish DKIM and DMARC

Confirm that the selector name and `_dmarc` have no record set yet. Check the zone's **Record sets**
list. Then run the `dig` commands from
[Inventory the Zone and Senders](#inventory-the-zone-and-senders) with your selector, without
`+short`, so you can see each answer's status. A timeout, `SERVFAIL`, or `REFUSED` answer is not
permission to create a record. If a record set already exists, stop and find out who owns it.

Add the DKIM record set. Use `TXT` only when the sender issued a TXT value:

1. Open the zone. Under **Record sets**, select **Add record set**.
2. Enter the name relative to the zone, such as `mailer1._domainkey`. Do not enter the complete
   domain name.
3. Choose the type `TXT`, and enter `3600` in **TTL (seconds)**.
4. Paste the public key value the sender issued, on one line and without quotes. ZCP splits a long
   value into the strings that DNS requires.
5. Select **Save record set**.

If the sending system issued a CNAME instead, choose the type `CNAME` and enter its exact target. Do
not also create a `TXT` record set for the same name. A `CNAME` cannot sit next to other records of
the same name.

Add the DMARC record set in monitoring mode. The reporting mailbox must exist, and its owner must
review the reports.

1. Select **Add record set**.
2. Enter `_dmarc` as the name, choose `TXT`, and enter `3600` in **TTL (seconds)**.
3. Enter the value `v=DMARC1; p=none; rua=mailto:dmarc-reports@example.ca`.
4. Select **Save record set**.

**Record templates** can also add SPF, DKIM, and DMARC records in one step. Choose the **Template**,
fill in its fields, and select **Preview**. If the preview lists **Record sets this replaces**, stop
and review them. Replacing the root `TXT` set removes its other values. Select **Apply template**
only when the preview shows exactly the change you planned.

### SPF

Add SPF at the zone apex only if no `@` `TXT` value starts with `v=spf1`. Select **Edit** on the `@`
`TXT` record set, or add the set if none exists. On a new line, enter one complete SPF policy that
covers all authorized senders. Keep every other value. Do not use `v=spf1 -all` for an active
sending domain unless no system is authorized to send with it.

If someone changed the set while you edited it, the console shows its current values. Review them
and make your change again.

## Verify DNS and Delivered Mail

First query both name servers listed under **Delegation**. Then query a public recursive resolver
after delegation and caches have refreshed.

```bash
for ns in ns1.example.net ns2.example.net; do
  dig TXT mailer1._domainkey.example.ca "@$ns" +short
  dig TXT _dmarc.example.ca "@$ns" +short
done

dig TXT mailer1._domainkey.example.ca @1.1.1.1 +short
dig TXT _dmarc.example.ca @1.1.1.1 +short
```

For a CNAME-based selector, replace the first `TXT` query with `CNAME`. Compare the answer with the
exact instructions from the sending system. A successful DNS lookup does not prove that the sender
is signing messages, so this is only the first check.

Send a message from every legitimate source to a test mailbox you control. Review the received
message headers from a trusted receiver. Its `Authentication-Results` header should show the
authentication results for the message. Confirm the visible From domain aligns with a passing SPF or
DKIM result. Test replies, application notices, forwarded mail, and any sending path that uses a
different envelope sender or selector.

## Move DMARC from Monitoring to Enforcement

Start with `p=none` and collect reports. Reconcile each report source against your sender inventory.
Fix missing DKIM signing, missing SPF authorization, or domain alignment before changing policy.

When the reports and delivery tests show that legitimate traffic authenticates correctly, move to
`p=quarantine`. Continue review during the change. Move to `p=reject` only when the remaining
failures are understood and accepted. Intermediary systems can forward or change signed messages, so
include those paths in your review before tightening the policy.

To change the policy, select **Edit** on the `_dmarc` `TXT` record set, change the value, and select
**Save record set**. Before each change, download the zone file or copy the current value. If
delivery testing fails, restore that exact value. Resolvers can keep the old answer until its TTL
runs out.

## Keep DNS in an Email Security Program

Review DMARC reports, sender inventory, DNS changes, and test evidence on a regular schedule. Give
new systems a sender review before they use your domain. Remove retired senders from SPF and retire
unused DKIM selectors and signing configuration after mail queues and verification needs are clear.

DNS does not replace controls outside DNS:

- Require multi-factor authentication for administrator and DNS access.
- Apply least privilege and review recovery access, forwarding, delegation, and offboarding.
- Tune inbound filtering and impersonation controls, then review quarantine results and narrow
  exceptions.
- Review external group membership and data-sharing settings.
- Treat message encryption certificates and AI-connected mail features as separate decisions about
  recipients, key recovery, data access, and cost.

For the policy and ownership decisions behind this technical work, read
[Email Security Needs an Owner](https://zsoftly.ca/blog/email-security-needs-an-owner).

## Next Steps

- [DNS overview](/public-cloud/dns/overview) for zones and delegation.
- [TXT Records](/public-cloud/dns/records/txt) for direct lookup examples.
- [DNS Troubleshooting](/public-cloud/dns/troubleshooting) for authoritative and recursive DNS
  checks.
