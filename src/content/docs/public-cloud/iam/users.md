---
title: Users
description:
  Create an organization, invite members, and suspend, reactivate or remove them in the ZSoftly
  Cloud console.
---

A team shares an organization account. Each person in it is a member with one
[role](/public-cloud/iam/roles). A personal account belongs to one person and has no team.

Only an owner invites, suspends, reactivates and removes members.

## Create an organization

1. On the **Organizations** page, select **Create organization**.
2. Enter the **Organization name** and confirm.

You are the owner of the new organization. ZSoftly reviews each new account before it can use paid
services.

## Invite a member

1. Open **Team & access** for the organization and select **Invite member**.
2. Enter the person's **Email address**.
3. Choose **Member**, **Billing administrator** or **Custom**. For **Custom**, select a role such as
   `DatabaseReader`, or search for individual permissions. See
   [Roles & Permissions](/public-cloud/iam/roles) for what each one allows.
4. Enter a reason, review the email address and the role, then select **Create invitation**. If the
   console asks, sign in again with your second factor.
5. Select **Copy token**, then send the invitation token to the person yourself. ZCP does not send
   it by email.

The invitation lasts 7 days. It works only for a person whose verified email address matches the one
you entered.

:::caution

Never paste an invitation token into a chat, ticket or tool that you do not control.

:::

## Accept an invitation

1. Sign in to the console.
2. Open the **Organizations** page.
3. Under **Accept invitation**, paste the token into **Invitation token** and confirm.

The organization then appears on your **Accounts** page.

## Pending invitations

**Pending invitations** lists the invitations that nobody has accepted yet. To cancel one, select
**Revoke invitation**.

## View users and their access

1. Open **Team & access** for the organization, then the **Users** tab.
2. Search by email address and open a name.
3. Check the role, the effective permissions and the recent activity.

The **MFA** column shows what the console recorded about a second factor:

- **Previously verified**: the person used a second factor in the past.
- **Unknown**: the console has no record of one.

Neither value proves that the person is enrolled today. To check current enrolment, open an active
member's details as the account owner. **ZCP authenticator** shows **Enrolled**, **Not enrolled** or
**Unknown**. **Unknown** means ZCP could not confirm the status. This check covers only the ZCP
authenticator. It does not cover security settings at another provider the member uses to sign in.

## Suspend or reactivate a member

1. On the **Users** tab, open the actions menu on the person's row.
2. Select **Suspend** or **Reactivate**, then confirm.

Suspension keeps the person's role so that you can reactivate them. Reactivation restores their
previous grants. It also restores their personal API tokens, except expired or revoked ones.

## Remove a member

1. On the **Users** tab, open the actions menu on the person's row.
2. Select **Remove member**, enter the reason and confirm.

Removal ends the membership. The person loses access to the organization at once. Existing cloud
sessions end the next time the service checks access. Removing a member asks for a second factor
from the last 15 minutes. You cannot remove the last owner of an organization.

:::note

Suspension and removal do not change credentials that you shared outside the console. Rotate those
separately.

:::

## Invite someone again

1. On the **Users** tab, open the actions menu on the inactive person's row.
2. Select **Invite again**. The console fills the **Invite member** form with the person's email
   address and previous role.
3. Review the role, enter a reason and select **Create invitation**.
4. Select **Copy token** and send the new token to the person.

## Members in more than one account

A person can have a different role in each account. Access does not carry over from one account to
another. To give someone access to another account, switch to that account and invite them there.

## Read the team with the API

A personal API token can read the team of an organization you own. It cannot change the team:

- `GET /v1/accounts/{id}/members` lists the members, their roles and whether each one is active.
- `GET /v1/accounts/{id}/invitations` lists the open invitations. The invitation token is never in
  this answer.

You cannot use a token to create an organization or remove a member. You also cannot use it to
invite, or to accept or revoke an invitation. These routes answer `403` with the code
`token_not_permitted`.

Owners can also suspend, reactivate and change roles through the API from a signed-in console
session. For the requests, the responses and the error codes, select **Documentation** in the
console navigation and open **Team and access**.

## Pricing

Members, invitations and roles cost nothing.

## Related

- [Roles & Permissions](/public-cloud/iam/roles): what each role allows.
- [IAM Overview](/public-cloud/iam/overview): accounts, roles and policies.
- [Account Security](/public-cloud/iam/security): sign-in methods and API tokens.
