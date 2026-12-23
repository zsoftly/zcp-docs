---
title: Detach Blocked by a VM Snapshot
description:
  Detaching a volume fails while its instance has VM snapshots. Delete the VM snapshots, then detach
  the volume again.
---

## Symptom

You select **Detach volume** on a data volume and confirm. The job fails, and the console shows:

```text
The change could not be completed. Try again in a few minutes. If it keeps failing, contact support.
```

Trying again gives the same result. The instance the volume is attached to has one or more VM
snapshots.

## Cause

A VM snapshot captures every disk of an instance at one moment. The platform does not detach a data
volume from an instance while that instance has VM snapshots, in any state. A VM snapshot in the
**Error** state blocks the detach too. A VM snapshot that fails partway through can stay in that
state.

## Resolution

Delete the VM snapshots of the instance, then detach the volume.

1. Open the instance the volume is attached to, then its **Snapshots** tab. The **VM snapshots**
   list shows every VM snapshot of the instance, with its **State**.
2. On a VM snapshot, select **Delete**, check the review, then select **Delete this VM snapshot**.
   You can delete a VM snapshot that is **Ready**, **Deleting** or **Error**.
3. Repeat for each VM snapshot of the instance. Wait for each job to finish.
4. Open **Storage**, open the actions of the volume and select **Detach volume** again.

Deleting a VM snapshot is permanent. The instance itself does not change. If you still need that
recovery point, back up the instance first. See [Backups](/public-cloud/backups-snapshots/backups/).

:::note

The console also lists the VM snapshots of every instance in your account under **Snapshots**, on
the **VM snapshots** page.

:::

## When to Contact Support

[Contact support](/troubleshooting#contact-support) if one of these happens:

- The **VM snapshots** list is empty, and the detach still fails.
- **Delete** stays unavailable on a VM snapshot, or the delete job fails.

Include the following in your request:

1. The instance name and the volume name.
2. The region the instance is in.
3. The **Support reference** from the failed job. Select **Copy the support reference** under
   **Details for support**.
4. The approximate date and time of your last try.

See also: [VM Snapshots](/public-cloud/backups-snapshots/vm-snapshots/),
[Storage](/public-cloud/storage/)
