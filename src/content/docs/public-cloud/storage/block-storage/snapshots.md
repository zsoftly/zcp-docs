---
title: Volume Snapshots
sidebar_position: 3
---

A volume snapshot is a point-in-time copy of a block storage volume. It is kept on the same storage
as the volume. Use it to recover from accidental deletion or corruption of data. For a copy kept
apart from the instance, use [backups](/public-cloud/backups-snapshots/backups).

Each snapshot is stored and billed by the hour at the snapshot rate until you delete it. The volume
must be **Ready** to take a snapshot.

## Take a Snapshot

1. In the sidebar, open **Storage → Block storage → Volumes**.
2. Click **Create snapshot** on the volume row menu or on the volume page.
3. Check the review, then click **Confirm storage operation**.

The console names the snapshot. There is no name field.

To snapshot several volumes, select them in the list, click **Snapshot N volumes** (N is the number
selected), review, and click **Take N snapshots**. The console skips volumes that it cannot snapshot
now.

## Schedule Snapshots

1. Open the volume page and select the **Schedule** tab.
2. Under **Add a snapshot schedule**, choose the **Interval**: **Hourly**, **Daily**, **Weekly**, or
   **Monthly**.
3. Enter **Minute (0–59)**. For daily, weekly, and monthly schedules, also enter **Hour (0–23)**.
4. For a weekly schedule, choose the **Day of the week**. For a monthly schedule, enter the **Day of
   the month (1–28)**.
5. Enter the **Time zone**, for example `America/Toronto`, and **Snapshots kept**.
6. Click **Review schedule**, then **Save this schedule**.

![The Schedule tab of a volume shows the Add a snapshot schedule form with Interval, Time zone, and Snapshots kept.](../../../../../assets/storage/new-console/04-volume-snapshot-schedule.webp)

A volume has one schedule per interval. Saving a schedule for the same interval replaces it. When
you reach the number you keep, the platform deletes the oldest snapshots. The platform refuses a
number above its limit. To remove a schedule, click **Delete** on its row, then **Confirm delete**.
Snapshots already taken stay.

## View Snapshots

Open **Backup & recovery → Snapshots → Volume snapshots** to see the volume snapshots in the region.
**Snapshot schedules** lists every schedule. The **Snapshots** tab of a volume page lists the
snapshots of that volume.

![The Volume snapshots tab lists a snapshot with its volume, state, interval, and creation date.](../../../../../assets/storage/new-console/03-volume-snapshots.webp)

![The Snapshot schedules tab shows the columns Volume, Interval, When, Time zone, and Snapshots kept, with no schedule yet.](../../../../../assets/storage/new-console/05-snapshot-schedules.webp)

## Revert a Volume

Reverting replaces the current data of the volume with the data of the snapshot. You cannot undo
this. The snapshot must be **Backed up** and the volume **Ready**. If the volume is attached, stop
the instance first.

1. On the **Volume snapshots** tab, open the row menu and click **Revert snapshot**.
2. Check the review and type the name shown in the prompt to confirm.
3. Click **Revert the volume**.

You cannot revert a volume to some snapshots. Restore their data into a new volume instead.

## Create a Volume or Template from a Snapshot

1. Open the volume page and select the **Snapshots** tab.
2. Click **New volume** on the snapshot row. Enter a **Volume name**, click **Review new volume**,
   then **Create this volume**. The new volume is in the same region and is not attached.
3. To make a private template instead, click **New template**. Enter a **Name**, choose the **OS
   type**, click **Review new template**, then **Create this template**.

A template made from a data disk snapshot holds data only and might not start an instance.

## Delete a Snapshot

On the **Volume snapshots** tab, open the row menu, click **Delete snapshot**, and confirm. The
snapshot must be **Backed up** or in **Error**. You cannot undo this.

See also: [Create and Manage Volumes](/public-cloud/storage/block-storage/create-volume),
[VM Snapshots](/public-cloud/backups-snapshots/vm-snapshots)
