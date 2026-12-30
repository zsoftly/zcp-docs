---
title: VM Snapshots
sidebar_position: 1
---

A VM snapshot captures every disk of an instance at one moment, and its memory when you include it.
Use it before a risky change or for testing. For a copy kept apart from the instance, use
[backups](/public-cloud/backups-snapshots/backups). VM snapshots are billed by the hour while you
keep them.

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) and the
instance's console actions for snapshot support. A snapshot does not guarantee cross-region
recovery.

## Take a VM Snapshot

The instance must be running or stopped.

1. In the sidebar, open **Compute → Virtual machines → Instances** and select the instance.
2. Select the **Snapshots** tab.
3. Under **Take a VM snapshot**, optionally enter a **Snapshot name** and a **Description**. Each
   can have at most 255 characters.
4. Optionally select **Include memory**. This is available only while the instance is running.
5. Optionally select **Quiesce the instance** to pause writes to its file systems during the
   snapshot.
6. Click **Review VM snapshot**, then **Take this snapshot**.

## View VM Snapshots

Open **Backup & recovery → Snapshots → VM snapshots** to see the VM snapshots of every instance. To
take a new one, open the instance.

## Revert an Instance

Reverting overwrites the disks of the instance with the snapshot. Data written after the snapshot is
lost and cannot be recovered. The instance also returns to the compute offering it had when the
snapshot was taken.

- For a snapshot without memory, stop the instance first.
- For a snapshot with memory, the instance must be running.

1. On the snapshot row, click **Revert**.
2. Type the name or ID shown in the prompt to confirm.
3. Click **Revert this instance**.

## Delete a VM Snapshot

Click **Delete** on the snapshot row, then **Delete this VM snapshot**. You cannot undo this. The
instance does not change.

See also: [Volume Snapshots](/public-cloud/storage/block-storage/snapshots),
[Backups](/public-cloud/backups-snapshots/backups)
