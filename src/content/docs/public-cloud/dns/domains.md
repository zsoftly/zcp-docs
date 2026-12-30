---
title: Domains
description:
  Register, transfer, renew and manage domain names in the ZCP console, connect a domain registered
  elsewhere, and serve any of them from a ZCP DNS zone.
---

New domain orders are currently closed in the Console. Domain registration and transfer are
account-wide. Check
[current service availability](/public-cloud/getting-started/regional-service-availability/) before
planning a purchase. Changing the compute region does not enable domain ordering.

The **Domains** page lists the domain names of your account, with their status, expiry date and
auto-renew setting. Use it to register, transfer in or renew a domain, or to connect a domain
registered elsewhere to a [DNS zone](/public-cloud/dns/overview).

## Open Domains in the Console

1. Sign in to the console at `https://console.zcp.zsoftly.ca`.
2. In the menu, under **Domains, DNS & Email**, open **Domains**.

The **Domains** page has the tabs **Your domains**, **Register**, **Transfer in**, **Renewals** and
**Connect external**. The menu also links to **My domains**, **Register domain**, **Transfers** and
**Renewals**.

## Before You Start

- Registering, transferring and renewing a domain, and turning auto-renew on, need an account with
  commercial approval. Without it, the console says that new paid services are not available.
- Add a payment card on the billing page first. You pay for domain orders by card. See
  [Billing](/public-cloud/billing).
- To change contacts, name servers, the transfer lock, WHOIS privacy or DNSSEC, or to request an
  authorization code, you need a second-factor sign-in from the last 15 minutes.

## Pricing

DNS hosting is free. A domain registration, transfer or renewal is a third-party purchase:

- You pay it by card, at the full price the console shows.
- It has its own invoice.
- It never uses your account credit.

The console shows whether WHOIS privacy is free or paid.

## Register a Domain

1. Open the **Register** tab, or select **Buy a domain**.
2. Enter the **Domain name**, for example `example.ca`, and select **Search**.
3. If the console shows **Available**, select **Select**. The console marks a premium domain as
   **Premium domain**.
4. Choose the registration term. Each term shows its total, and the page shows the average price per
   year.
5. Choose **Auto-renew** and **Transfer lock**. Choose **WHOIS privacy** where the domain extension
   allows it.
6. Enter the registrant contact: **Legal name**, **Organization**, **Email address**, **Phone
   number** and **Address**.
7. Under **Nameservers**, choose **Use ZSoftly DNS** to serve the domain from a ZCP zone, or **Use
   custom nameservers** and enter them.
8. Select **Confirm purchase** before the quote expires. The page shows when it expires.

A `.ca` domain also asks for its **CIRA eligibility category** and your acceptance of the CIRA
agreement. Select **View CIRA agreement** to read it.

If the purchase cannot be submitted, select **Retry**. The retry uses the details you first
confirmed.

## Transfer a Domain In

1. Open the **Transfer in** tab, or select **Transfer a domain**.
2. Enter the domain name and select **Get transfer quote**.
3. Enter the **Authorization code** your current registrar gave you.
4. Enter the registrant contact.
5. Under **Nameservers**, choose **Keep current nameservers** or **Use custom nameservers**. Where
   the console offers **Switch to ZSoftly DNS after transfer**, create the matching zone on the
   **DNS zones** page first and copy the domain's service records to it, such as its website, email
   and verification records. Skip the `SOA` and `NS` records at the zone name, which ZCP manages. Do
   copy any `NS` set that delegates a subdomain, such as `dev`. A ZCP zone cannot hold `DS` record
   sets, so a signed subdomain delegated this way loses its DNSSEC chain: first remove that
   subdomain's `DS` records from the current parent zone, wait for their TTL to pass, then turn off
   DNSSEC for the subdomain at its DNS provider before you switch. Then choose the zone. ZCP
   verifies the zone before it changes the name servers. If the domain uses DNSSEC, remove its DS
   records and wait first, as in
   [Point the Domain at the Zone](/public-cloud/dns/overview#point-the-domain-at-the-zone).
6. Select **Confirm transfer**.

The status moves from **Transfer waiting for the owner** to **Transfer waiting for the registry**,
then to **Active**. Manage WHOIS privacy on the domain's page once the transfer completes.

## Connect a Domain Registered Elsewhere

Connect a domain that stays at another registrar when you want ZCP to serve its DNS.

1. Create the zone for the domain first. See
   [Create a Zone](/public-cloud/dns/overview#create-a-zone).
2. Prove you own the domain while its current DNS provider still serves it. See
   [Prove You Own the Domain](/public-cloud/dns/overview#prove-you-own-the-domain).
3. Copy the domain's service records to the zone, such as its website, email and verification
   records. Skip the `SOA` and `NS` records at the zone name, which ZCP manages. Do copy any `NS`
   set that delegates a subdomain, such as `dev`. A ZCP zone cannot hold `DS` record sets, so a
   signed subdomain delegated this way loses its DNSSEC chain: first remove that subdomain's `DS`
   records from the current parent zone, wait for their TTL to pass, then turn off DNSSEC for the
   subdomain at its DNS provider before you switch.
4. Open the **Connect external** tab, then select **Connect external domain**.
5. Enter the domain name and choose its **DNS zone**.
6. Select **Connect domain**.
7. At the domain's registrar, set its name servers to the ones the zone lists.
8. Select **Verify delegation**.

The console shows **Nameserver delegation is verified.** when public DNS returns ZCP's name servers.

**Disconnect external domain** removes the connection. The DNS zone stays.

## Renew a Domain

1. Open the domain from **Your domains**.
2. Choose the **Renewal term** and select **Get renewal quote**.
3. Review the total, then select **Confirm renewal**.

The console shows **The renewal request was accepted.** A premium domain needs a manual renewal with
a current quote.

The **Renewals** tab lists every domain with the days left before it expires.

## Turn Auto-Renew On or Off

Open the domain and select **Enable auto-renew** or **Disable auto-renew**.

## Set the Name Servers

1. Open the domain. Under **Nameservers**, choose one option:
   - **Use ZSoftly DNS**: choose the domain's **DNS zone**.
   - **Use custom nameservers**: enter the name servers, one per line.
2. Select **Save changes**.

The name servers change as soon as you save. The domain's website and email keep working only if the
zone already holds their record sets. If the domain has no zone yet, ZSoftly creates an empty one.

The registrar processes the change. The page shows **Nameservers updated.** when it is done. If
support needs to check the update, the page says so.

## Transfer Lock and Transfer Out

Keep the transfer lock on unless you are moving the domain to another registrar.

1. Open the domain and select **Disable transfer lock**.
2. Select **Request authorization code**. The code goes to the registrant's email address.
3. Give the code to the new registrar.

Select **Enable transfer lock** to turn the lock back on.

## Other Domain Settings

Open the domain to:

- Edit the **Domain contacts**: registrant, administrative, technical and billing. Select **Save
  changes**.
- Select **Enable WHOIS privacy** or **Disable WHOIS privacy**, where the domain extension allows
  it. For `.ca`, the registry applies privacy according to the registrant's eligibility.
- Turn **DNSSEC** on or off. DNSSEC needs ZSoftly DNS: set the name servers to **Use ZSoftly DNS**
  first.
- Read the domain's **Activity**.

Changes go to the registrar. The page says whether the change was accepted or needs a check by
support.

## Domain Status

The **Your domains** list shows one of these statuses: **Payment pending**, **Registering**,
**Payment capture pending**, **Active**, **Failed**, **Transfer waiting for the owner**, **Transfer
waiting for the registry**, **Verification required**, **Renewal due**, **Expired**, **Redemption
period**, **Suspended**, **Transferred away**, **Deleted** or **Waiting for delegation**.

## Read Domains With the API

A personal API token can read domains, their contacts, name servers, renewal state and prices. To
register, transfer or change a domain, sign in to the console. For the API routes, see the domains
page under **Documentation** in the console.

## Next Steps

- [DNS Overview](/public-cloud/dns/overview): create the zone that serves your domain.
- [DNS Records](/public-cloud/dns/records): add the record sets for your website and email.
- [Billing](/public-cloud/billing): payment cards and invoices.
