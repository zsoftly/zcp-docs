---
title: Troubleshooting
description:
  Fix common problems in the ZSoftly Cloud console, from sign-in to billing, and know when to
  contact support.
---

This page lists the messages customers see most often in the ZSoftly Cloud console at
`https://cloud.zsoftly.ca`, and what to do about each one. If a message tells you to contact
support, or your problem is not listed, see [Contact Support](#contact-support).

When an operation fails, the console shows **Details for support** with a **Support reference**.
Select **Copy the support reference** and include it in your request.

## Sign-In

- **The one-time code does not arrive.** Check your spam folder. Check that you entered the email
  address you use with us. If the code still does not arrive, contact support.
- **You lost your authenticator app.** Restore it from your authenticator app's backup, or use the
  second device you set up. Support cannot reset a lost authenticator for a customer account at this
  time.
- **You already have an account.** Your existing account is moving to the new console, so a new one
  was not created. Keep using the current portal until we email you about your move.
- **Sign-up is closed.** We are not accepting new accounts right now. If someone invited you to
  their organization, open the link in the invitation email.
- **Your ZSoftly Cloud session expired. Sign in again.** Sign in again. Your resources keep running
  while you are signed out, and your personal API tokens still work.

See [Move to the New Console](/public-cloud/getting-started/new-console/) for the first sign-in, and
[Account Security](/public-cloud/iam/security/) for sign-in methods.

## Account Approval

A new account is reviewed before it can use paid services. Open **Billing** and check **Commercial
approval** on the **Overview** tab.

- **Commercial approval pending review**: the review is in progress. You can browse the console in
  the meantime.
- **Pending activation**: the account needs a payment method. An owner or a billing administrator
  adds one on the **Billing** page, then activates the account.
- **Commercial approval suspended** or **Commercial approval was not granted**: contact support to
  find out why.

Until the account is approved, pages that need it read **This page isn't available yet**. Hover over
the page name in the navigation to read the reason.

## Instances

- **Preparing your virtual machine environment.** This usually takes a minute or two. The page opens
  by itself when it is ready. If it reads **We couldn't finish preparing it**, contact support.
- **You don't have permission to use this service in this account.** Ask an owner of the account to
  change your role.
- **You have reached a limit of your account.** Delete a resource you no longer use, or ask for a
  higher limit. Open **Limits** and select **Request increase** on the row of the resource.
- **There is not enough capacity in this region right now.** Try again in a few minutes. If it keeps
  failing, contact support.

A new account starts with 4 vCPUs, 8 GB of memory, 2 instances and 2 public IP addresses. These
limits stay until the account has a successful payment: a paid invoice, or purchased credit that
covers the expected usage. Promotional credit and a card check do not count. After that payment, our
team reviews each request for a higher limit.

See [Compute](/public-cloud/compute/).

## Networking

- **You have reached your public IP limit.** Release an address you no longer use, or ask for a
  higher limit from the **Limits** page.
- **You have reached your network or VPC limit.** Delete one you no longer use, or ask for a higher
  limit from the **Limits** page.
- **No public IP is free in this region right now.** Try again in a few minutes. If it keeps
  failing, contact support.
- **This address block overlaps one already in use.** Choose an address block that does not overlap.
- **This rule conflicts with an existing rule.** Change the ports or addresses, or delete the other
  rule first.
- **This is still in use.** Remove what uses the resource first, then try again.

See [Networking](/public-cloud/networking/).

## Storage

- **You have reached your storage limit.** Delete volumes or snapshots you no longer use, or ask for
  a higher limit from the **Limits** page.
- **There is not enough storage free in this region right now.** Try again in a few minutes. If it
  keeps failing, contact support.
- **This volume is attached to an instance.** Detach the volume first, then delete it.
- **Detach volume fails and the instance has VM snapshots.** See
  [Detach Blocked by a VM Snapshot](/troubleshooting/detach-blocked-by-snapshot/).

If the console cannot confirm that a storage request was accepted, it locks storage operations for
the session, so that a request is never sent twice. Check the lists before you try again.

See [Storage](/public-cloud/storage/).

## Billing

- **Billing access required.** Only the owner and the billing administrators of an account can open
  **Billing**. Ask an owner of the account to change your role.
- **Payment standing reads Past due.** An invoice is still owed. Check your invoices on the
  **Billing** page.
- **A payment method you did not add appears.** Remove it on the **Billing** page and contact
  support.
- **A domain order asks for a payment method.** Domain orders are paid by card and never use your
  account credit. Add a payment method on the **Billing** page.

Usage is invoiced monthly in arrears. Invoices are paid from your account credit first, then by bank
transfer. The card on file is never charged for these invoices.

See [Billing](/public-cloud/billing/) and [Store](/public-cloud/store/).

## Contact Support

Select **Support** in the console navigation to compare the support plans and reach the support
team. Every account includes Basic support at no cost. The
[pricing page](https://zsoftly.ca/pricing#support) compares the plans.

You can reach us in these ways:

- **Email**: write to [support@zsoftly.ca](mailto:support@zsoftly.ca). To follow up, reply to the
  email we send you about your request.
- **Contact form**: use the [contact form](https://zsoftly.ca/contact?source=docs&topic=support) and
  choose **Help with an existing service** as the topic.
- **Support centre**: if the **Support** page shows **Support centre**, you can also open and follow
  requests there.

You cannot open or follow tickets inside the console yet. Each request becomes a tracked support
ticket.

Include the following in every request:

1. The resource name and type, for example the instance or volume name.
2. The region the resource is in.
3. The exact error message and the **Support reference**, or a screenshot of them.
4. What you were trying to do, and roughly when you tried it.

Remove passwords, keys and tokens before you share any details or screenshots.

## Contact by Email

You do not need to sign in to reach us. Email the address that matches your request:

- **Sign-in problems or technical support**: [support@zsoftly.ca](mailto:support@zsoftly.ca)
- **Security vulnerability**: [security@zsoftly.ca](mailto:security@zsoftly.ca)
- **Abuse from a ZSoftly IP address**: [abuse@zsoftly.ca](mailto:abuse@zsoftly.ca)
- **General questions**: [hello@zsoftly.ca](mailto:hello@zsoftly.ca)
