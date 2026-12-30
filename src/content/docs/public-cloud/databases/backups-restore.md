---
title: Back Up and Restore
description:
  Schedule daily backups, take a backup now and restore a managed database backup into a new
  database.
sidebar_position: 5
---

Check the [regional availability](/public-cloud/getting-started/regional-service-availability/) of
the engine, backup options and target plans before restoring. A new database needs an eligible plan
in the destination region.

Backups are available only where the regional catalogue offers them. **Versions & plans** shows it
as **Backups**. A restore always creates a new database. The source database stays as it is.

## Backup Types

The backup list shows each backup's type:

- **Scheduled**: the daily backup. ZCP keeps it for the number of days you set.
- **On demand**: a backup you take with **Back up now**. ZCP keeps it until you delete it or delete
  the database.
- **Final**: the last backup ZCP takes when you delete a database with a final backup.

Deleting a database without a final backup also deletes all its backups.

## Turn On Daily Backups

You can turn on daily backups when you create the database, or later:

1. Open the database and select the **Configuration** tab.
2. Select **Take a daily backup**.
3. Under **Backup window**, choose the half hour (UTC) in which the backup starts.
4. Under **Keep backups for (days)**, enter the number of days.
5. Select **Save changes**.

:::note

On PostgreSQL, turning scheduled backups on for the first time restarts the database for about a
minute while ZCP sets up its backup storage. Turning them off also restarts it for about a minute
when it has no on-demand backup.

:::

## Take a Backup Now

Sign in as an account owner, or with a role that has permission to create database backups. The
database must be **Available**.

1. Select the account and region in the console header.
2. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**, then **Backups &
   restore**.
3. Under **Database**, choose the database.
4. Select **Back up now**.

The database shows **Backing up** while the backup runs and stays available. The backup appears in
the list with the status **Completed** when it is done.

You can also select **Back up now** on the database's **Backups** tab.

:::caution

The first backup of a PostgreSQL database restarts it for about a minute while ZCP sets up its
backup storage. Connections drop during that time.

:::

## Restore a Backup Into a New Database

You can restore only completed backups. The new database uses the same engine and plan as the
source. The restore counts against the region's quota and bills like any database.

1. On **Backups & restore**, choose the database, then select **Restore** next to a completed
   backup. You can also select **Restore** in the list of all the engine's backups.
2. Under **Name of the new database**, enter a name. The console suggests the source name followed
   by `-restored`.
3. Check who may connect. The form starts from the source's access. See
   [Control network access](/public-cloud/databases/network-access).
4. To prevent deletion, select **Turn on deletion protection**. A restored database never takes
   deletion protection from its source.
5. Select **Restore to a new database**.

The console opens the new database. Its status is **Restoring** until the data is in and the
database is ready. The new database starts with backups off. Turn them on in its **Configuration**
tab.

## Delete an On-Demand Backup

Only the account owner can delete a backup, and only on-demand backups can be deleted. Scheduled
backups expire after the database's retention period.

1. On the backup list, select **Delete backup** next to an on-demand backup.
2. Confirm with **Delete backup**.

The backup is deleted and can no longer be restored. Its stored data is removed in the background.
You cannot undo this action.

## Troubleshooting

- The console says backups are not set up in this region: the region does not offer backups. Choose
  a region that does.
- **The database is busy with other work.** Another operation or backup is running. Wait until it
  finishes.
- **The database can't do that in its current state.** The backup is not ready, or the database is
  not available. Refresh the page.
- **This backup's database version is no longer offered, so it can't be restored.**
- **A database of this account already has this name.** Choose another name for the new database.
- **This would go over the account's database quota in this region.** Delete a database or ask for
  more quota.

See also: [Delete a database](/public-cloud/databases/delete-database)
