---
title: Control Network Access
description:
  Choose which address ranges, networks, VPCs, Kubernetes clusters and Container Apps can connect to
  a managed database.
sidebar_position: 3
---

A database accepts connections only from what you allow. Each database needs at least one allowed
address range, source or the account's Container Apps.

## Ways to Allow Access

- **Allowed address ranges**: IPv4 ranges in CIDR form, such as `203.0.113.0/24`.
- **Allowed sources**: your own networks, VPCs and Kubernetes clusters in the database's region. You
  do not need to know their addresses.
- **Container Apps**: the account's Container Apps in the database's region.

The regional catalogue shows whether the region lets you change address ranges. **Versions & plans**
shows it as **Allowed address ranges**. Where the region does not offer it, the **Access** page
lists the current access as read-only.

## Rules for Address Ranges

- Use IPv4 ranges in CIDR form. Enter one per line or separate them with commas.
- Each range must be a /24 or narrower.
- Use the network's first address. For example, `203.0.113.0/24`, not `203.0.113.5/24`.
- List up to 20 ranges, each one only once.
- The console refuses a range that opens the database to the whole internet.
- The console refuses private platform ranges.

## Change the Access of a Database

Sign in as an account owner, or with a role that has permission to change databases. The database
must be **Available** or **Stopped**.

1. Select the account and region in the console header.
2. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**, then **Access**.
3. Under **Database**, choose the database.
4. Change the access:
   - To allow address ranges, edit **Allowed address ranges**.
   - To allow a source, choose a **Source type** (**Network**, **VPC** or **Kubernetes cluster**),
     choose the **Source**, then select **Add source**.
   - To remove a source, select **Remove** next to it.
   - To allow Container Apps, select **Your Container Apps in this region can connect**.
5. Select **Save changes**.

You can also open the database, select **Edit access**, and make the same change on the
**Configuration** tab.

The console shows **Saved. The change is being applied.** The new rules apply once the database is
**Available** again.

## Source Status

Each allowed source shows **Reachable** or **Not reachable**. A source is not reachable when it has
no outbound address yet or no longer exists. The database page also warns you when an allowed
network no longer exists or has no outbound address. Edit the access to fix it.

## Troubleshooting

- **Allow at least one address range, source or Container Apps.** Add one before you save.
- **Use a /24 or narrower; private platform ranges aren't allowed.** Narrow the range or remove it.
- **This source isn't one of your resources in this region.** Remove it or choose another source.
- **Someone changed this database first.** The form shows the latest values. Check them and save
  again.

See also: [Connect to a database](/public-cloud/databases/connect)
