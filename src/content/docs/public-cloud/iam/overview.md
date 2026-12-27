---
title: IAM Overview
description: >-
  How identity and access management works in the ZSoftly Cloud console: accounts, members, roles
  and policies.
---

**Identity and access management (IAM)** decides who can use an account in the ZSoftly Cloud console
and what each person can do there. You manage it in the console at `https://console.zcp.zsoftly.ca`.

## Accounts

Everything in the console belongs to an account. Each account has its own resources, access and
billing. Access to one account gives no access to another.

- A **personal account** belongs to one person. It has no team.
- A team shares an **organization** account. Each member has a role in it, and the role decides what
  they can do.

After you sign in, the **Accounts** page lists every account you can use. If you belong to more than
one account, choose one in the **Switch account** list at the top of the console, then select
**Switch**.

A person can have a different role in each account. When you manage access, choose the account
first.

## The model

| Concept        | What it is                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------ |
| **Owner**      | Manages the team, uses cloud resources and manages billing. Only existing owners have this role. |
| **Member**     | A person who belongs to an organization. Each membership has one role.                           |
| **Role**       | A fixed set of permissions: **Owner**, **Member**, **Billing administrator** or **Custom**.      |
| **Permission** | One action on one service, such as `compute.read` or `dns.update`.                               |
| **Policy**     | A named set of permissions. ZCP provides managed policies, and owners can copy them.             |
| **Group**      | A list of the active members who share a role. A group gives no additional access.               |
| **Audit**      | Up to 100 recent team events, such as invitations, role changes and removals, with the reasons.  |

See [Roles & Permissions](/public-cloud/iam/roles) for what each role and policy allows.

## Where to manage IAM

For an organization, open **Team & access** in the navigation. The page has these tabs:

- **Users**: the members, their roles and their access. See [Users](/public-cloud/iam/users).
- **Groups**: the active members, listed by role.
- **Roles**: the roles and the permissions each one includes.
- **Policies**: the ZCP managed policies and your customer managed policies.
- **Audit**: recent team changes, who made them and why.

Only an owner invites, suspends and removes members, changes roles and edits policies.

Your own sign-in settings and API tokens are under **My Profile**. See
[Account Security](/public-cloud/iam/security).

## Second factor for changes

To change access, you need a recent second factor. For example, removing a member needs a second
factor from the last 15 minutes. If the console asks, sign in again with your second factor, then
review and submit the change again.

:::tip

Give each person the smallest role that lets them do their job. If someone only needs to see
resources, grant read access. Add actions only for the resources they operate.

:::

## API, CLI and Terraform

A personal API token is read-only. It can read the members and the open invitations of an
organization you own. It cannot invite, change or remove anyone. These changes need a person signed
in to the console.

The ZCP CLI and the ZSoftly Terraform provider do not work with the new console. See
[Move to the New Console](/public-cloud/getting-started/new-console/#api-cli-and-terraform).

For full API details, select **Documentation** in the console navigation.
