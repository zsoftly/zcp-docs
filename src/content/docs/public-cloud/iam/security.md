---
title: Account Security
description:
  Manage your sign-in methods, recovery codes, sessions and personal API tokens in the ZSoftly Cloud
  console.
---

Your sign-in settings are under **My Profile**. They apply to you in every account you use.

## Sign-in methods

1. Open **My Profile**, then **Authentication**.
2. Choose **Change password**, **Set up an authenticator app**, **Register a security key** or
   **Register a passkey**.
3. Follow the instructions on the sign-in page. If you cancel, start again from **Authentication**.

Each change opens the sign-in page, where you confirm it. The console never asks for your password
or codes.

**Authentication** shows whether two-factor authentication is on, and lists these methods:

- **Password**: used with your email address.
- **Security key**: a hardware key or a passkey on your device.
- **Authenticator app**: six-digit codes from an authenticator app.
- **Email codes**: a one-time code sent to your verified email address when you sign in.

When sign-in asks for a second code, use your authenticator app.

## Replace an authenticator app

If you have only one authenticator app, set up the new one first. Then remove the old one under
**Your authenticators**.

## Recovery codes

A recovery code lets you sign in when you do not have your authenticator app.

1. Open **My Profile**, then **Authentication**.
2. Under **Recovery codes**, select **Get recovery codes**, or **Get new recovery codes** if you
   already have some.
3. Store the codes somewhere safe.

New codes replace the old ones.

:::caution

Keep your authenticator app on a device that you back up. Without it, ZSoftly support cannot yet
restore access to a customer account.

:::

## Active sessions

**My Profile** > **Active sessions** shows where you are signed in.

- To sign out one browser, select **Sign out** on its session.
- To sign out every browser except this one, select **Sign out of all other sessions**.

If you see a session you do not recognise, sign it out, then change your password.

## Connected applications

**My Profile** > **Connected applications** lists the applications you allowed to use your identity.
Select **Revoke** to stop one. It asks for access again the next time you use it.

## Personal API tokens

A personal API token lets a script or tool read one account. A token is read-only. It cannot create,
change or delete anything.

1. Open **My Profile**, then **API tokens**.
2. Enter a **Token name** and choose one **Account**.
3. Select the read permissions the tool needs: **Account and activation**, **Billing and usage**,
   **Members and invitations**, **Domains**, **DNS and reverse DNS** or **Certificates**.
4. Choose when the token expires under **Expires after**.
5. Select **Create token**. Creation needs a second factor from the last 15 minutes. If the console
   asks, sign in again, enter the details again and confirm.
6. Copy the token into your secret store. The console shows it only once.
7. Select **I have saved it**.

Your role in the account still limits what the token can read. A token never gains access to an
account you join later.

To stop a token, select **Revoke token**. Scripts that use it stop working on their next request.
You cannot undo this.

:::danger

Never paste a token into a chat, a prompt, a log, a ticket or a repository. If you think a token
leaked, revoke it at once.

:::

If the page shows **Personal API tokens are not available yet.**, ZCP has not turned on tokens for
you yet.

For the API address, the requests and the error codes, select **Documentation** in the console
navigation and open **Start here for agents**.

## Related

- [Users](/public-cloud/iam/users): manage who belongs to your organization.
- [IAM Overview](/public-cloud/iam/overview): accounts, roles and policies.
