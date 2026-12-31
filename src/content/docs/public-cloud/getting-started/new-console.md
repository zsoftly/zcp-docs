---
title: Move to the New Console
description: What to expect when your account moves to the new ZSoftly Cloud console.
---

ZSoftly Cloud is moving accounts to the new console at
[console.zcp.zsoftly.ca](https://console.zcp.zsoftly.ca) in phases. Your servers, volumes and
networks keep running through the move. Nothing is deleted.

<span id="date"></span>

## When Your Account Moves

We'll email your account owner before your account moves. The legacy portal remains available. Keep
using it until your account moves.

The new console opens for your account once it has moved. For some accounts, the team gets access
after the owner signs in and accepts the current terms. Team members see the change the next time
they sign in.

## Before Your Account Moves

- Check that you receive email at the address you use with us today. We send your sign-in code
  there.
- If you own an organization, or use two-factor sign-in today, install an authenticator app, such as
  Google Authenticator, Microsoft Authenticator or 1Password.
- If you use the `zcp` command line tool, the ZSoftly Terraform provider or the old portal's API,
  read [API, CLI and Terraform](#api-cli-and-terraform) and write to us.

## Sign In for the First Time

Your old password doesn't carry over. These steps are the same however you sign in today.

The preferred address for ZSoftly's sign-in service is `id.zcp.zsoftly.ca`. Start sign-in from the
console.

1. Go to [console.zcp.zsoftly.ca](https://console.zcp.zsoftly.ca) and enter the email address you
   use with us today.
2. Enter the one-time code we email you.
3. If the console asks, set up an authenticator app by scanning the QR code. The console asks
   organization owners, and people who use two-factor sign-in today. You do this once. Turn on
   backup in the app, or scan the same QR code with a second device, so a lost phone doesn't lock
   you out.

The console shows the updated terms to the account owner at their next sign-in.

## API, CLI and Terraform

Keep using your existing API keys and tokens, the `zcp` CLI and the ZSoftly Terraform provider. They
continue to work for now. We'll share instructions before any change affects your integration. If
you have questions, email [support@zsoftly.ca](mailto:support@zsoftly.ca).

The servers and networks you created with these tools keep running.

## Billing

- Your credits and open invoices move with your account. You are not charged twice.
- After the move, your invoices come from the new console.
- A monthly price you pay today is kept. If you resize that server or volume, the monthly price ends
  when your current paid period ends.
- A yearly price is kept until your current paid period ends. Our current rates apply after that.

## Common Questions

### Do I Need to Do Anything Before the Move?

Your servers need nothing from you. If you use the `zcp` tool, the Terraform provider or the old
portal's API, write to us.

### Can My Team Use the New Console Right Away?

Most teams can, from the day the account moves. Each person signs in with their own email address
and a one-time code. For some accounts, the console opens for the team after the owner has signed in
and accepted the current terms. Check your migration email for details about your account.

### My Account Is Suspended. What Happens to It?

Suspended accounts don't move with the others. Write to
[support@zsoftly.ca](mailto:support@zsoftly.ca) to ask how to reactivate yours.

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
