---
title: Create and Manage Volumes
sidebar_position: 1
---

Block storage volumes add persistent disks to virtual machines. A root disk is created and deleted
with its instance. You can attach, detach, resize, and delete a data volume. This page covers data
volumes and the volume page in the console.

Before you start, choose a [storage type](/public-cloud/storage/block-storage/storage-types). Choose
the region with the region switcher in the console header. The volume is created in that region.

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) for the
storage type you need. Choose the VM's region if you plan to attach the volume.

## Create a Volume

1. In the sidebar, open **Storage → Block storage → Volumes**.
2. Click **Create volume**.
3. Enter a **Volume name** of 1 to 255 characters. **Region** is already set from the header.
4. Select a **Storage type**. Each choice shows its code, description, capacity, and price.
5. If the storage type lets you choose the size, enter **Size (GiB)** within the range shown below
   the field. Other storage types set the size.
6. Optionally, under **Attach to an instance**, select a running or stopped instance in the same
   region. The default is **Do not attach**.
7. Click **Review volume creation**. Check the summary and the price estimate.
8. Click **Confirm storage operation**.

![The Create volume panel shows the Volume name, Region, Storage type, Size (GiB), and Attach to an instance fields.](../../../../../assets/storage/new-console/02-create-volume-panel.webp)

The **Storage job** panel shows the progress. A new volume that is not attached shows the state
**Not attached**. Its storage is set aside when you attach it. If you chose an instance, the console
creates the volume first and then attaches it. Keep a Block storage page open until both steps
finish.

:::note

The create form shows **Encrypt this volume** as unavailable when no storage type in the region
offers volume encryption.

:::

## Find a Volume

The **Volumes** list shows every volume in the region. You can search by name and filter by volume
type, storage tier, encryption, attachment, owner, or resource ID. Click a volume name to open its
page. Use the menu on a row for **Open details**, **Attach volume**, **Detach volume**, **Create
snapshot**, **Resize**, and **Delete volume**.

![The Volumes tab of the Block storage page lists a root volume and a data volume attached to an instance.](../../../../../assets/storage/new-console/01-volume-list.webp)

The volume page has the tabs **Overview**, **Snapshots**, **Schedule**, **Activity**, and
**Metrics**. Change a disk managed by a service, such as a Kubernetes node disk, through that
service.

## Attach a Volume

The volume must be a data volume that is **Ready**, **Not attached**, or **Uploaded**. The instance
must be **Running** or **Stopped** and in the same region.

1. On the volume row menu, or the **Actions** menu of the volume page, click **Attach volume**.
2. Choose the **Target instance**.
3. Click **Review attachment change**, then **Confirm storage operation**.

The console does not format or mount the disk. Do not format a disk based only on a transient device
name or a manual selection. If you cannot match the volume to a device inside the instance, contact
[support](/troubleshooting#contact-support). Include the region, the volume name, and the exact
error message. Do not include secrets.

## Detach a Volume

Unmount the volume inside the instance first. The volume must be **Ready**, and the instance must be
running, stopped, or destroyed.

1. Click **Detach volume** on the row menu or the **Actions** menu.
2. Click **Review attachment change**, then **Confirm storage operation**.

## Resize a Volume

You can only grow a volume. The volume must be **Ready** or **Not attached**.

1. Click **Resize** on the row menu or the **Actions** menu.
2. For a data volume, select the **Storage type**. A root disk keeps its storage type.
3. If the form asks for it, enter **New size (GiB)**.
4. Click **Review resize**, then **Resize this volume**.

After the resize, extend the file system from inside the instance.

## Download a Volume

The volume must be **Ready**. If it is attached, stop the instance first.

1. On the volume page, open the **Actions** menu and click **Get download link**.
2. Click **Get download link** in the panel.
3. Copy the link. It is shown once and expires.

## Delete a Volume

Deleting a volume removes its data. You cannot undo this. Detach the volume first. It must be
**Ready**, **Not attached**, or **Uploaded**.

1. Click **Delete volume** on the row menu or the **Actions** menu.
2. Type the volume name to confirm.
3. Click **Confirm storage operation**.

See also: [Storage Types and Resilience](/public-cloud/storage/block-storage/storage-types),
[Volume Snapshots](/public-cloud/storage/block-storage/snapshots),
[VM Snapshots](/public-cloud/backups-snapshots/vm-snapshots)
