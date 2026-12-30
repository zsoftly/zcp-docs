---
title: Create a Database
description: Create a PostgreSQL or MySQL database in the ZSoftly Cloud console, step by step.
sidebar_position: 1
---

Check [regional availability](/public-cloud/getting-started/regional-service-availability/), then
confirm the engine and plan in **Versions & plans**. A region listed in the header may offer other
ZCP services without offering new database deployments.

The console creates a database in the region selected in the header. To use another region, change
it in the header before you start.

## Before You Start

- Your account needs approval for paid services.
- Sign in as an account owner, or with a role that has permission to create databases.
- Check that the region's quota has room for one more database and for the storage you need. The
  engine's **Dashboard** page shows the quota.

## Open the Wizard

1. Select the account and region in the console header.
2. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**.
3. Select **Create PostgreSQL database** or **Create MySQL database**.

The wizard shows its steps at the top and the **Estimate** on the side. Select **Next** to move to
the next step and **Back** to return. Select **Cancel** on the first step to leave without creating
anything.

## Step 1: Engine

1. Under **Engine**, choose **PostgreSQL** or **MySQL**. Each engine shows how many versions the
   region offers.
2. Under **Version**, choose a version. The console marks the default version **default**.

If you choose a version marked **deprecated**, the console warns you. A deprecated version still
runs, but the region will stop offering it. Choose a newer version for a new database.

## Step 2: Plan and Storage

1. Under **Plan**, choose a plan. Each plan shows its vCPU and memory, and its price per month and
   per hour.
2. Under **Storage (GB)**, enter a whole number of GB. The hint under the field shows the plan's
   range, the step size and the storage left in the account's quota.
3. If the plan offers more than one node count, choose a value under **Nodes**.

The plan sets CPU and memory. Where the region allows it, you can grow storage later. Storage never
shrinks.

:::caution

If the region cannot change the size after creation, the storage hint says so. Choose the size you
need now.

:::

## Step 3: Network Access

Choose who may connect. You need at least one of these:

- **Allowed address ranges**: IPv4 ranges in CIDR form, such as `203.0.113.0/24`. Enter one per line
  or separate them with commas.
- **Allowed sources**: your own networks, VPCs and Kubernetes clusters in this region. Choose a
  **Source type**, then a **Source**, and select **Add source**.
- **Container Apps**: select **Your Container Apps in this region can connect**.

Each address range must be a /24 or narrower. You can list up to 20 ranges. The console refuses
private platform ranges and any range that opens the database to the whole internet. For details,
see [Control network access](/public-cloud/databases/network-access).

## Step 4: Backups

This step appears only where the regional catalogue offers backups.

1. Leave **Take a daily backup** selected to keep daily backups.
2. Under **Backup window**, choose the half hour (UTC) in which the daily backup starts. A backup
   can take up to an hour.
3. Under **Keep backups for (days)**, enter a number of days. The hint shows the allowed range.

:::caution

Without backups, you cannot restore deleted or damaged data.

:::

## Step 5: Name

1. Under **Database name**, enter a name. Use 1 to 40 lowercase letters, digits and hyphens. Start
   with a letter, and do not end with a hyphen.
2. To prevent deletion, select **Turn on deletion protection**. It is off by default. While it is
   on, nobody can delete the database until you turn it off in the **Configuration** tab.

The name is part of the database's address. You cannot change it later.

## Step 6: Review

1. Check the engine, plan, storage, nodes, region, access, backups, deletion protection and name.
2. Check the **Estimate**. It shows the plan, the storage, the price **Per month (720 hours)** and
   the price **Per hour**. Prices exclude taxes.
3. Select **Create database**.

The console opens the new database. Its status is **Creating** until it is ready, which takes a few
minutes. The page updates when the status changes to **Available**.

## If the Console Refuses the Create

The console opens the step that holds the problem and explains it. Common reasons:

- **A database of this account already has this name.** Choose another name.
- **This would go over the account's database quota in this region.** Choose less storage, delete a
  database or ask for more quota.
- **This engine is no longer offered in this region**, **This version is no longer offered** or
  **This plan is no longer offered in this region.** Choose another option.
- **This storage size is outside the plan's range.** Enter a size the plan allows.
- **Databases can be created once the account is approved.** Wait for the account approval.

## Next Steps

- [Connect to the database](/public-cloud/databases/connect)
- [Back up and restore](/public-cloud/databases/backups-restore)
