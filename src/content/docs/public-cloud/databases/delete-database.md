---
title: Delete a Database
description:
  Delete a managed database with or without a final backup, and restore a deleted database while it
  is kept.
sidebar_position: 7
---

Deleting a database removes it and its data. You can keep a final backup and restore a new database
from it until the date the console shows.

## Before You Delete

- Only an account owner, or a role with permission to delete databases, can delete a database.
- If deletion protection is on, turn it off on the **Configuration** tab first.
- Wait for any running backup or restore from this database to finish.
- To keep a final backup, the database must have scheduled backups on and be **Available**.

:::danger

Deleting a database without a final backup also deletes all its backups. You cannot undo it.

:::

## Delete a Database

1. Open the database and select the **Overview** tab.
2. Under **Actions**, select **Delete database**.
3. Decide whether to keep a final backup:
   - When scheduled backups are on, **Keep a final backup** is selected by default. Read the
     retention period and the backup storage price the console shows.
   - To delete without a final backup, clear **Keep a final backup**.
4. Type the database name in the confirmation field.
5. Select **Delete and keep a final backup**, or **Delete permanently**.

## What Happens With a Final Backup

1. ZCP takes one last backup. Connections close while it runs.
2. ZCP deletes the database. It leaves the list of databases and no longer counts against the quota.
3. The database appears under **Deleted databases** on the engine's **Databases** page. It stays
   there until the date shown in **Kept until**.

While ZCP keeps it, you pay for no instance hours. You pay for its storage as backup storage. After
that date, ZCP deletes the backups and the data for good.

If the console cannot keep a final backup, it says so before you delete. For example, the region may
not offer it, or the database may be stopped or failed. Start a stopped database first. You can
delete a failed database only without a final backup. If you need a final backup and the console
cannot take one, contact support. Do this before you accept the permanent loss of the database and
its backups.

## Restore a Deleted Database

1. In the sidebar, under **Databases**, open **PostgreSQL** or **MySQL**, then **Databases**.
2. Under **Deleted databases**, select **Restore** next to the database.
3. Choose a backup to restore.
4. Enter a name for the new database, check who may connect, and select **Restore to a new
   database**.

Only an account owner can restore a deleted database.

## If the Final Backup Fails

If the final backup does not finish, ZCP does not delete the database. It is paused: it does not
run, accepts no connections and is not billed. Select **Delete again** to try another final backup,
or delete it without one.

## Troubleshooting

- **Deletion protection is on.** Turn it off in **Configuration** before deleting.
- **A backup of this database is running.** Try again when it finishes.
- **A restore from one of this database's backups is in progress.** Try again when it finishes.
- **A final backup needs a running database.** Start it first, or delete it without a final backup.
- The console says a final backup can't be kept in this region: delete without a final backup, or
  contact support first.
