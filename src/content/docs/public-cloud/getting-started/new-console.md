---
title: Move to the New Console
description:
  Dates, first sign-in, API keys and billing for the move to the new ZSoftly Cloud console.
---

ZSoftly Cloud accounts are moving to a new console at `https://cloud.zsoftly.ca`. Your servers,
volumes and networks keep running through the move. Nothing is deleted.

## Dates

| Date              | What happens                                                    |
| ----------------- | --------------------------------------------------------------- |
| December 24       | We send a reminder by email.                                    |
| December 26 to 30 | Your account moves. We email the account owner when it is done. |
| December 30       | The old portal at `cloud.zcp.zsoftly.ca` closes.                |

The new address opens on December 26, and the new console opens for your account once it has moved.
For some accounts, the team gets access after the owner signs in and accepts the current terms.
Until then, keep using the old portal. Team members see the change the next time they sign in.

## Before Your Account Moves

- Check that you receive email at the address you use with us today. We send your sign-in code
  there.
- If you own an organization, or use two-factor sign-in today, install an authenticator app, such as
  Google Authenticator, Microsoft Authenticator or 1Password.
- If you use the `zcp` command line tool, the ZSoftly Terraform provider or the old portal's API,
  read [API, CLI and Terraform](#api-cli-and-terraform) and write to us before December 26.

## Sign In for the First Time

Your old password doesn't carry over. These steps are the same however you sign in today.

1. Go to `https://cloud.zsoftly.ca` and select **Email me a sign-in code**.
2. Enter the email address you use with us today, then select **Send code**.
3. In **Sign-in code**, enter the 6-digit code we email you. The email also has a sign-in link you
   can open in the same browser.
4. If the console asks, set up an authenticator app by scanning the QR code. The console asks
   organization owners, and people who use two-factor sign-in today. You do this once. Turn on
   backup in the app, or scan the same QR code with a second device, so a lost phone doesn't lock
   you out.

The console shows the updated terms to the account owner at their next sign-in.

## API, CLI and Terraform

| What you use                                                                   | After your account moves                                           |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Native API keys for signed requests at `https://compute.zsoftly.ca/client/api` | They keep working.                                                 |
| Native API keys at the old address, `compute.zcp.zsoftly.ca`                   | They keep working for now. Change to the new address when you can. |
| API tokens from the old portal, used at `api.zcp.zsoftly.ca`                   | They stop working.                                                 |
| The `zcp` command line tool                                                    | It stops working. It uses the old portal's API.                    |
| The ZSoftly Terraform provider, `zsoftly/zcp`                                  | It stops working. It uses the old portal's API.                    |

There is no version of the `zcp` tool or the Terraform provider for the new console yet. If you use
either one, or call the old portal's API from your own scripts, write to
[support@zsoftly.ca](mailto:support@zsoftly.ca) before December 26. We will help you plan the
change.

The servers and networks you created with these tools keep running.

In the new console, a personal API token can read your accounts, billing, usage, team, domains, DNS
and certificates. Create one under **My Profile**, then **API tokens**. A token cannot create or
change resources yet. Never send a personal token to `compute.zsoftly.ca`.

## Billing

- Your credits and open invoices move with your account. You are not charged twice.
- After the move, your invoices come from the new console.
- A monthly price you pay today is kept. If you resize that server or volume, the monthly price ends
  when your current paid period ends.
- A yearly price is kept until your current paid period ends. Our current rates apply after that.

## Common Questions

### Do I Need to Do Anything Before the Move?

Your servers need nothing from you. If you use the `zcp` tool, the Terraform provider or the old
portal's API, write to us before December 26.

### Can My Team Use the New Console Right Away?

Most teams can, from the day the account moves. Each person signs in with their own email address
and a one-time code. For some accounts, the console opens for the team after the owner has signed in
and accepted the current terms. The first email we sent you about the move says which applies to
your account.

### My Account Is Suspended. What Happens to It?

Suspended accounts don't move with the others. Write to
[support@zsoftly.ca](mailto:support@zsoftly.ca) before December 30 to ask how to reactivate yours.

### I Don't Receive the One-Time Code. What Do I Do?

Check your spam folder, and check that you entered the email address you use with us. If the code
still doesn't arrive, write to [support@zsoftly.ca](mailto:support@zsoftly.ca).

### I Lost My Authenticator App. What Do I Do?

If you turned on backup or added a second device, use that. Support can't reset a lost authenticator
for customer accounts at this time. This protects your account from someone who has access to your
mailbox.

### Something Looks Wrong After the Move. What Do I Do?

Write to [support@zsoftly.ca](mailto:support@zsoftly.ca). Tell us the name of the server, volume or
invoice, and what you expected to see.
