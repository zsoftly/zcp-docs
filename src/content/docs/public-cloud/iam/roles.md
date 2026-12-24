---
title: Roles & Permissions
description:
  The roles, ZCP managed policies and custom roles that control access in a ZSoftly Cloud
  organization.
---

Each member of an organization has one role in it. The role decides what they can do in that
account. A person can have a different role in each account.

Open **Team & access** for the organization to see the roles. The **Roles** tab lists each role and
the permissions it includes. The **Policies** tab lists the ZCP managed policies and your customer
managed policies.

## Roles

| Role                      | Managed policy        | What it allows                                                                                   |
| ------------------------- | --------------------- | ------------------------------------------------------------------------------------------------ |
| **Owner**                 | `AdministratorAccess` | Manages the team, uses cloud resources and manages billing. You cannot copy or assign this role. |
| **Member**                | `PowerUserAccess`     | Uses cloud resources and views domains. Cannot manage the team or open billing.                  |
| **Billing administrator** | `Billing`             | Manages payment methods and reads invoices and usage.                                            |
| **Custom**                | Your selection        | Only the service actions you select.                                                             |

Only existing owners have the **Owner** role. You cannot remove the last owner of an organization.

:::note

Some billing administrators already managed domains. They keep that access as a direct grant until
an owner changes their role or removes them. New billing administrators do not get it.

:::

Check the full role before you assign it. Some resource operations can expose data or credentials.
Account approval, spending limits and service checks still apply to every role.

## Permissions

A permission is one action on one service, written `service.action`. For example, `compute.read`
lets a person view instances, and `dns.update` lets them change DNS records.

The actions are **Read** (`read`), **Create** (`create`), **Update** (`update`), **Delete**
(`delete`) and **Manage** (`manage`). Some services add their own actions, such as
`secrets.getValue` to reveal a secret's value.

The services are Compute, Storage, Networking, Backups, Object storage, KMS, Secrets Manager,
Parameter Store, Database backups, DNS, Certificate Manager, Domains, Managed databases, Kubernetes,
Container Apps, Jobs and Registry.

## Create a custom role

1. Open **Team & access** for the organization and select **Invite member**.
2. Enter the person's email address and choose **Custom**.
3. Select a role such as `DatabaseReader`, or search for individual permissions.
4. Review the email address, the account and the selected actions.
5. Enter a reason and select **Create invitation**, then share the invitation token as described in
   [Invite a member](/public-cloud/iam/users#invite-a-member).

The console copies the permissions of the template once. If the template changes later, members and
invitations keep their original permissions.

To give the same person the same access in another account, switch to that account and repeat these
steps.

:::note

During an upgrade, an administrator can pause custom role assignments. The console shows **Custom
role assignments are paused. Existing permissions still apply.** Until the pause ends, you cannot
assign custom roles. You also cannot invite or reactivate people with a custom role, or accept an
invitation that has one.

:::

## ZCP managed policies

Choose a managed policy as the starting point for a custom role.

| Policy                    | What it allows                                                                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ViewOnlyAccess`          | Shows names, states and other inventory fields for compute, storage, backups, object storage and networking.                                                   |
| `ReadOnlyAccess`          | Adds database, Kubernetes, Registry, DNS, domain and certificate reads. Excludes secrets, parameters, key operations, object contents and app or job settings. |
| `SystemAdministrator`     | Views, starts, stops, restarts and renames instances, and manages storage and backups. Cannot create or delete instances or change networks.                   |
| `ComputeOperator`         | Reads, renames, starts, stops and restarts instances.                                                                                                          |
| `StorageFullAccess`       | Manages volumes, snapshots and file systems.                                                                                                                   |
| `BackupFullAccess`        | Manages recovery points and instance snapshots.                                                                                                                |
| `ObjectStorageFullAccess` | Manages buckets.                                                                                                                                               |
| `NetworkFullAccess`       | Manages networking.                                                                                                                                            |
| `NetworkAdministrator`    | Manages networking and changes DNS.                                                                                                                            |
| `DNSReadOnlyAccess`       | Reviews DNS zones and records.                                                                                                                                 |
| `DomainOperator`          | Reads domains and changes nameservers.                                                                                                                         |
| `CertificateOperator`     | Reads, requests, imports and updates certificates. Never grants access to a private key.                                                                       |
| `DatabaseFullAccess`      | All delegable actions on managed databases.                                                                                                                    |
| `DatabaseAdministrator`   | Adds backup and restore to `DatabaseFullAccess`.                                                                                                               |
| `DatabaseBackupOperator`  | Lists databases and takes on-demand backups.                                                                                                                   |

For one service, search for its name followed by `ReadOnlyAccess` for reads, or `FullAccess` for all
the actions you can delegate on that service. For example, search for `Database`, `ZKE`,
`ContainerApps`, `Jobs`, `Registry`, `DNS`, `Domain`, `CertificateManager`, `KMS`, `SecretsManager`
or `ParameterStore`.

The service policies never include owner controls, such as issuing credentials, retrieving a
kubeconfig or changing public bucket access. They cannot grant billing rights: only the **Billing**
policy, used by the **Billing administrator** role, does.

For the exact permissions each service needs, select **Documentation** in the console navigation and
open **Team and access**.

## Limit a role to individual resources

On an approved paid account, you can limit read access to single resources.

1. In the custom role, choose **Choose specific resources**.
2. Select a resource type, such as **Instances** or **Volumes**.
3. Select the row of the resource the person can read.
4. Review the resource ID, then save.

An account-wide permission such as `compute.read` covers every instance. A scoped permission covers
one resource, for example `compute.read:instances:8db466f3-779d-4fdb-b49c-9a56d3d62a18`. Use the ID
of the resource you selected, and add one entry for each resource. The person then sees that
inventory on **Overview**.

Inventory grants are read-only. If you also grant creation rights, the person can create resources
that the account pays for.

## Customer managed policies

An owner can copy a ZCP managed policy into a customer managed policy for the organization.

1. Open **Team & access**, then the **Policies** tab, and choose a policy such as **Billing**.
2. Select **Copy policy** and enter a **Policy name**, for example `Finance`. Start with a letter.
   Use up to 64 letters (A to Z, a to z), digits, hyphens or underscores.
3. Check the permissions in **Visual editor**.
4. Select **Review changes**, enter a reason and save.

ZCP keeps the original managed policy unchanged.

To assign the policy:

1. Open the member on the **Users** tab.
2. Under **Choose a policy to replace the role**, select the policy.
3. Check the permissions the person gains and loses.
4. Enter a reason and save.

To change the policy, open it and select **Edit policy**. To go back to an earlier selection, choose
**Restore** in **Version history**, then review and save. Each save creates a new revision.

:::caution

An assignment copies the permissions once. Editing or restoring a policy does not change members who
already have it. Review each affected member separately.

:::

The **Visual editor** shows the selection. The **JSON** and **YAML** tabs show the same selection as
text:

```yaml
version: 1
scope: organization
permissions:
  - 'databases.read'
  - 'databases.manage'
```

Make changes in the **Visual editor**.

## Keys, secrets and parameters

The role summaries on the **Users** tab do not include grants on individual keys, secrets and
parameters. Review those grants on each resource, in the key's **Policy** tab or the secret's
**Access** tab.

To let someone reveal a secret or parameter value, add `secrets.getValue` or `parameters.getValue`
to the role, and grant **Read** on the resource. Creating a resource gives no ongoing access to its
values.

## Related

- [Users](/public-cloud/iam/users): invite a member with a role.
- [IAM Overview](/public-cloud/iam/overview): accounts, roles and policies.
