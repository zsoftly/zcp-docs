---
title: DNS Overview
description:
  Host the DNS of your domains on ZCP. Create a zone, prove you own the domain, point the domain at
  the zone, and manage DNSSEC from the console.
---

New hosted DNS setup is currently closed in the Console. Hosted DNS is an account-wide service.
Check [regional availability](/public-cloud/getting-started/regional-service-availability/) for the
current service status before creating a new zone. Changing the compute region does not change your
domain's delegation.

ZCP hosts the DNS of your domains. A **zone** holds the record sets of one domain or subdomain, such
as `example.ca` or `shop.example.ca`. ZCP answers for the zone once the domain points at ZCP's name
servers. You do not need a cloud environment or a server to use DNS.

DNS hosting is free. Your invoice lists DNS usage at no charge. Registering, transferring and
renewing a domain are separate purchases. See [Domains](/public-cloud/dns/domains).

## How It Works

1. Create a zone for your domain.
2. Prove you own the domain with one TXT record.
3. Add your record sets while the domain still resolves where it is served today.
4. At the domain's registrar, set the domain's name servers to the ones the zone lists.
5. Check the delegation in the console.

The sections below describe each step. The record types are on
[DNS Records](/public-cloud/dns/records).

## Open DNS in the Console

1. Sign in to the console at `https://console.zcp.zsoftly.ca`.
2. In the menu, under **Domains, DNS & Email**, open **DNS**, then **DNS zones**.

The **DNS zones** page lists the zones of the account, with their **Type**, **Status** and
**DNSSEC** state. The **DNSSEC** tab lists the DNSSEC state of every zone and how many DS records it
publishes.

## Zone Types

- **Your domain**: a domain or subdomain you own. ZCP serves it after you prove you own it. A domain
  you registered or transferred with ZCP is verified at once.
- **ZSoftly subdomain**: a name under a ZSoftly domain, ready at once, with no proof. The console
  offers this type only where ZSoftly has set up such a domain.

A zone shows one of these states:

- **Waiting for verification**: ZCP waits for the TXT record that proves you own the domain.
- **Creating**: ZCP is creating the zone. It is usually ready in a minute.
- **Active**: ZCP serves the zone.
- **Deleting**: ZCP is removing the zone.

## Who Can Do What

- Every member of the account can read zones, record sets, record templates and DNSSEC.
- The owner and members can add, change and delete record sets, apply record templates and check the
  delegation. A billing administrator cannot.
- Only the owner can create, verify or delete a zone, change its deletion protection, and turn
  DNSSEC on or off.

To delete a zone or turn DNSSEC on or off, you need a second-factor sign-in from the last 15
minutes. Select **Sign in again** when the console asks.

## Create a Zone

1. On the **DNS zones** page, select **Create zone**.
2. Choose the **Zone type**: **Your domain** or **ZSoftly subdomain**.
3. For your domain, enter the **Domain name**, for example `example.ca`. For a ZSoftly subdomain,
   enter the **Name**. The form shows the full name the zone will have.
4. Optional: enter a **Description (optional)**.
5. Select **Create zone**.

The console refuses a name in these cases:

- **This name cannot be used for a zone.** The name is reserved.
- **Another account already holds this name.**
- **This account already has a zone with this name.**
- **This account has reached its number of DNS zones.**
- **This name was released recently and is held for 30 days.** A deleted ZSoftly subdomain is held
  from other accounts for 30 days.

## Prove You Own the Domain

A new zone of the type **Your domain** waits for one TXT record. A domain registered or transferred
with ZCP skips this step.

1. Open the zone. The section **Verify that you own this domain** shows the **Record name** and the
   **Record value**. The record name is `_zcp-challenge.` followed by the zone name, for example
   `_zcp-challenge.example.ca`.
2. Add a TXT record with that name and value where the domain's DNS is served today.
3. In the console, select **Verify**. Public DNS can take a few minutes to show the new record.

When the check passes, the console shows **The domain is verified. ZSoftly is now serving the
zone.**

Verify within 7 days. The console shows the date. After that date, delete the zone and create it
again to get a new record. ZCP does not hold the name of an unverified zone. If another account
verifies the same name first, it gets the name.

## Point the Domain at the Zone

ZSoftly manages the name servers of a **ZSoftly subdomain**. Skip this section for that type.

For your own domain:

:::caution

If the domain uses DNSSEC at its current provider, remove its DS records at the registrar first, or
in the parent zone at its DNS provider for a subdomain. Wait for the old DS records' TTL to pass
before you change the name servers, or validating resolvers reject the zone's answers. Turn on
DNSSEC in ZCP after the change, then wait for the old name servers' TTL to pass before you publish
the new DS records at the registrar, or in the parent zone for a subdomain.

:::

1. Open the zone. The **Delegation** section lists the name servers to use. The same list is under
   **Name servers** at the top of the zone.
2. At the domain's registrar, replace the domain's name servers with those. For a subdomain such as
   `shop.example.ca`, add them instead as an `NS` record set named `shop` in the parent zone, the
   zone of `example.ca`.
3. In the console, select **Check delegation**.

**Delegation** shows **Delegated to ZSoftly** once public DNS returns ZCP's name servers for the
domain. Until then it shows **Not delegated to ZSoftly** and lists the name servers public DNS
returns now.

:::tip

Add your record sets before you change the name servers. The domain's website and email then keep
working when the change reaches resolvers.

:::

For a domain registered with ZCP, set the name servers on the domain's page. See
[Domains](/public-cloud/dns/domains#set-the-name-servers).

## Turn On DNSSEC

DNSSEC lets resolvers check that the answers for a zone are genuine. Only the owner can turn it on
or off.

1. Open the zone. Under **DNSSEC**, select **Turn on DNSSEC**, then confirm. ZCP starts signing the
   zone and shows each **DS record** to publish.
2. For your own domain, copy the DS records and publish them at your registrar. For a subdomain of
   your own, such as `shop.example.ca`, publish them instead at the DNS provider that hosts the
   parent zone. This gives a chain of trust only if the parent zone is signed too. The console does
   not add `DS` record sets. For a ZSoftly subdomain, ZSoftly manages the parent zone and you skip
   this step.
3. Open the zone again later. The **DNSSEC** section says whether your registrar publishes the DS
   records: **Your registrar publishes these DS records.** means resolvers can validate the zone.

Nothing changes for resolvers until the DS records are published.

## Turn Off DNSSEC

1. For your own domain, remove the zone's DS records at your registrar first, or in the parent zone
   for a subdomain of your own.
2. Open the zone. Under **DNSSEC**, select **Turn off DNSSEC**, then confirm.

ZCP stops signing only after the registrar no longer publishes the DS records and a safety period
has passed. The safety period is the last DS lifetime ZCP saw, plus one hour. If ZCP never saw a DS
record, it is 25 hours. If you try too early, the console shows the time to try again.

## Download the Zone File

Under **Zone file**, select **Download zone file**. The file holds the zone's record sets in zone
file format. Use it to keep a copy or to move the records. The console does not import a zone file.

## Protect or Delete a Zone

Under **Zone settings**:

- **Deletion protection**: you cannot delete the zone while it is on. Select it to turn it on or
  off.
- **Delete zone**: select it, read the message, and confirm with **Delete zone**. ZCP stops serving
  the zone and removes its record sets. Domains that point at the zone stop resolving. You cannot
  undo this.

Turn off deletion protection and DNSSEC before you delete a zone.

## Reverse DNS

Reverse DNS gives a public IPv4 address of your account a name, such as `mail.example.ca`.

1. In the menu, under **DNS**, open **Reverse DNS**.
2. Select **Edit** on the address, enter the name, and select **Save**.
3. To go back to the generic name, select **Reset to generic**, then **Confirm reset**.

The name must already point at the address: add an `A` record for it first. You cannot set reverse
DNS for IPv6 addresses or for some address ranges. For those, open a support ticket.

## Limits

- 50 zones per account and 5,000 record sets per zone, unless ZSoftly has set other limits for the
  account.
- 120 DNS changes a minute per account.
- 7 days to verify a new zone of your own domain.

## Pricing

DNS hosting is free. A domain registration, transfer or renewal is a separate purchase. See
[Domains](/public-cloud/dns/domains#pricing).

## Ways to Manage DNS

- **Console**: use it for every step on these pages.
- **API**: a personal API token can read zones, record sets, DNSSEC and reverse DNS. Changes need a
  person signed in to the console. See [Read DNS with the API](/public-cloud/dns/api/).

## Next Steps

- [Domains](/public-cloud/dns/domains): register, transfer, renew or connect a domain.
- [DNS Records](/public-cloud/dns/records): record sets and their types.
- [Worked Examples](/public-cloud/dns/examples): common setups, step by step.
- [Troubleshooting](/public-cloud/dns/troubleshooting): console messages and their fixes.
