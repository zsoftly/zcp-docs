---
title: Backups
sidebar_position: 3
---

A backup is a copy of an instance kept apart from it, made through a backup offering. Use backups to
recover from accidental deletion, software failure, or security incidents. You can take a backup at
any time or on a schedule.

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) for
backup plans and restore targets. A restore that creates a new instance also needs an eligible
compute plan in the destination region.

## Billing

Each backup is billed for the storage it occupies, until you delete it or retention removes it. Cost
depends on the stored size and on how many backups you keep. Deleting a schedule stops new backups.
Existing backups continue to incur storage charges until you delete them.

## Before You Start

In the sidebar, open **Backup & recovery → Backups**. The page has these tabs:

- **Protected instances**: each instance, its backup offering, and a link to manage its backups.
- **All backups**: every backup in the account, including backups of deleted instances.
- **Backup plans**: the plans the region offers, and whether they allow manual backups.

![The Protected instances tab lists an instance that is Not protected, with a link to manage its backups.](../../../../assets/backups-snapshots/new-console/06-backups-protected-instances.webp)

If a region offers no plan, you cannot protect instances there. Contact
[support](/troubleshooting#contact-support).

## Protect an Instance

An instance can be backed up only when it has a backup offering.

1. On the **Protected instances** tab, click **Manage backups** for the instance. You can also open
   the instance and select its **Backups** tab.
2. Choose a **Backup offering**.
3. Click **Review protection**, then **Protect this instance**.

To stop protection, click **Remove from backup offering**, then **Remove protection**. The instance
stops being backed up and its schedules are removed. The offering decides what happens to existing
backups.

## Back Up Now

1. On the instance **Backups** tab, under **Back up now**, optionally enter a **Backup name** of up
   to 100 characters.
2. Click **Review backup**, then **Create this backup**.

The backup runs as a job and appears in the list when it finishes. Some offerings do not let you
create backups or schedules.

## Schedule Backups

1. Under **Schedules**, choose **Repeats**: **Hourly**, **Daily**, **Weekly**, or **Monthly**.
2. Enter **Minute (0 to 59)**. For daily, weekly, and monthly schedules, also enter **Hour (0
   to 23)**.
3. For a weekly schedule, enter **Day of the week (1 to 7)**, where 1 is Sunday. For a monthly
   schedule, enter **Day of the month (1 to 28)**.
4. Enter the **Time zone**, for example `America/Toronto`.
5. Enter **Backups to keep**, from 1 to 365. Leave it empty to keep all backups.
6. Click **Review schedule**, then **Create this schedule**.

To stop automatic backups, click **Delete schedule** and confirm. Backups already taken are kept.

:::caution

The new console does not offer pausing, resuming, editing, or running a backup schedule yet. To
change a schedule, delete it and create a new one.

:::

## Restore

Restore from a backup that shows the status `BackedUp`, on the **All backups** tab or the instance
**Backups** tab. Each restore opens a review first.

- **Restore instance**: replaces the disks of a stopped or deleted instance. Stop the instance
  first. Data written after the backup is lost.
- **Restore volume**: creates a volume from one backed-up disk and attaches it to an instance you
  choose. That instance must be stopped and have no backup offering. Existing volumes do not change.
- **Restore as new instance**: creates and starts a new, billable instance. Enter a **New instance
  name** and choose a **Network**. Use this for an instance that was deleted and expunged.

The name must start with a letter, contain only letters, digits, and hyphens, end with a letter or
digit, and have at most 63 characters.

If a restore check pauses, click **Retry reconciliation**. Do not start the restore again. If the
console says a restore failed but created an instance, check that instance before you retry.

## Delete a Backup

Click **Delete backup**, then **Delete this backup**. You cannot restore a deleted backup.

See also: [VM Snapshots](/public-cloud/backups-snapshots/vm-snapshots),
[Volume Snapshots](/public-cloud/storage/block-storage/snapshots)
