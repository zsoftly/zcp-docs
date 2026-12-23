---
sidebar_position: 3
title: Profile Setup
description:
  Set your name, language and appearance, manage your sign-in methods, and see your account limits
  and activity in the ZCP console.
---

Your profile holds your name, your console preferences and your sign-in methods. It belongs to you
and follows you to every account you use. Your limits, activity and billing belong to each account.

## Update Your Name and Preferences

1. Open **My Profile**, then **Settings**.
2. Under **Your profile**, enter your **First name** and **Last name**, then select **Save name**.
3. Choose your **Language**. It sets the language of the console and of its emails to you.
4. Choose an **Appearance**: **System** follows your device. **Light** and **Dark** keep your
   choice.
5. Choose a **Style**: **Clean** is one flat surface, and **Classic** puts each group on a card.
6. Choose a **Regional format** and a **Timezone**. They change how the console shows dates, times
   and numbers. Invoices and rates keep their own currency and time.

The console saves these preferences in your browser. You cannot save them to your profile yet, so
set them again on each other browser.

Your email address is where sign-in and security messages go. If your name or email address is
read-only, [contact support](/troubleshooting#contact-support) to change it. Keep passwords and
verification codes out of your request.

## Manage Your Sign-In Methods

1. Open **My Profile**, then **Authentication**.
2. Choose **Change password**, **Set up an authenticator app**, **Register a security key** or
   **Register a passkey**.
3. Follow the instructions on the sign-in page. If you cancel, start again from **Authentication**.

The console never asks for your password or codes. Every change happens on the sign-in page.

Use an authenticator app when sign-in asks for a second code. Keep it on a device you back up. If
you lose it, ZSoftly support cannot restore access to your customer account yet.

## Create an API Token

Open **My Profile**, then **API tokens**, to create a personal API token. A token can read your
accounts, billing, usage, team, domains, DNS and certificates. It cannot create or change resources
yet. Creating a token asks for your second factor.

## Account Limits

Every new account starts with these limits:

- **4** vCPUs
- **8 GB** of memory
- **2** instances
- **2** public IPv4 addresses

Activating a paid plan, verifying your identity or adding a card does not change these limits. They
stay in place until the account has its first successful payment. Free Plan credit and other
promotional credit do not count as a payment.

To see your limits:

1. Open **Limits** in the navigation. The **Account limits** page lists each resource with what is
   **Used**, the **Limit** and what is **Available**.
2. A resource close to its limit is marked **Near the limit**. A limit that is not set reads
   **Unlimited**.

Some limits cover the whole account in every region, and others apply in each region separately:

- **Whole account, every region:** vCPUs, memory, instances, public IPv4 addresses, volumes, primary
  storage, snapshots, networks, templates and Kubernetes clusters.
- **Each region separately:** container apps and jobs (CPU, memory, instances or pods, and registry
  storage).

Object storage has a quota on each bucket, not an account limit.

After your first successful payment, you can ask for more:

1. On the **Account limits** page, select **Request increase** on the row of the resource.
2. Enter the **Requested limit**. Memory is in MiB and storage in GiB, as on the **Account limits**
   page. Select **Add another limit** to ask for more than one.
3. Select **Submit request**.

Follow your requests under **My requests**, on the **Quota increases** tab. Nothing changes in your
account until we approve a request. Our team reviews each request. We review large increases one by
one. Some increases are temporary. An increase costs nothing. You pay the usual rates for what you
use.

## Review Account Activity

Open **Activity** in the navigation. The page lists the operations that ran for your account, newest
first. Each row shows when it ran, the **Action**, the resource it applied to, and its **Status**:
Running, Succeeded, Failed or Cancelled. A failed job shows its **Reason**.

Choose the columns to show from the table menu. The page of an instance also has an **Activity**
section with the jobs of that instance.

## Billing and Team

- To add a card, read invoices and see usage, open **Billing**. See
  [Billing](/public-cloud/billing).
- To invite members to an organization, open **Team**. Only an owner can invite.
