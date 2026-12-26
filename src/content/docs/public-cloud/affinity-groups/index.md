---
title: Affinity Groups
---

Affinity groups tell the platform where to place instances: on separate hosts, so one host failure
does not take them all down, or on the same host, to keep them close.

Go to **Compute → Virtual machines → Affinity groups**. Affinity groups are not offered to every
account. If yours does not include them, the menu entry is disabled or the page says so.

## Create an Affinity Group

1. Under **Create an affinity group**, enter the **Group name**: up to 63 letters, digits, dots,
   hyphens, or underscores, starting with a letter or digit.
2. Choose the **Placement rule**.
3. Optionally, enter a **Description**.
4. Click **Create affinity group**.

![The Create an affinity group form shows the Group name, Placement rule, and Description (optional) fields.](../../../../assets/compute/new-console/21-affinity-group-create.webp)

The list shows the rules your account can use:

| Placement rule                | Behaviour                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------ |
| Host affinity                 | All members run on the same host. A member that does not fit is not deployed.  |
| Host anti-affinity            | Each member runs on a different host. Without a free host, it is not deployed. |
| Non-strict host affinity      | Prefers one host and uses another when that one is full.                       |
| Non-strict host anti-affinity | Prefers different hosts and shares one when no other is free.                  |

![The Affinity groups page lists a group with its placement rule, members, description, and the Delete group button.](../../../../assets/compute/new-console/22-affinity-groups-list.webp)

## Add or Remove Instances

An instance joins a group after launch. Create the group, launch the instance, stop it, add it to
the group, then start it again. The instance must be stopped whenever you change its groups.

- On the group page: under **Add an instance**, choose a **Stopped instance** and click **Add to
  group**. To remove a member, click **Remove** in **Members**.
- On the instance page: select the **Affinity** tab, tick the groups, and click **Save affinity
  groups**.

![The Affinity tab of a stopped instance shows the group check boxes and the Save affinity groups button.](../../../../assets/compute/new-console/20-instance-affinity.webp)

## Delete an Affinity Group

Remove all members first. Then click **Delete group** and **Delete this group**.
