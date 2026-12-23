---
title: Templates and ISOs
sidebar_position: 2
description: Register, copy, download, and delete your own templates and ISO images in ZCP.
---

A **template** is a bootable disk image that you can launch instances from. An **ISO** is a disc
image that you attach to an instance. Go to **Compute → Templates & ISOs**. The page has a
**Templates** tab and an **ISOs** tab, and shows your own images in the current region.

## Register a Template

1. Open the **Templates** tab and find **Register template**.
2. Enter a **Name**.
3. Enter the **URL**. Use a direct download URL that the platform can reach. Links that redirect
   fail.
4. Choose the **Format**: QCOW2, RAW, VHD, VHDX, OVA, or VMDK.
5. Choose the **OS type**.
6. Click **Review template**, then **Register this template**.

The platform downloads the file. Wait until the list shows **Ready** before you use it.

![The Templates tab shows the template list next to the Register template form.](../../../../assets/compute/new-console/06-templates-register.webp)

## Register an ISO

1. Open the **ISOs** tab and find **Register ISO**.
2. Enter a **Name**, **URL**, and **OS type**.
3. Click **Review ISO**, then **Register this ISO**.

![The ISOs tab shows the ISO list next to the Register ISO form.](../../../../assets/compute/new-console/07-isos-register.webp)

## Attach an ISO to an Instance

1. Open the instance, click **Actions**, then **Attach ISO**.
2. In the **ISO** panel, choose an ISO and click **Attach ISO**. The instance can be running or
   stopped.
3. To remove it, click **Eject ISO**.

The list offers ready ISOs in the instance's region.

## Edit, Copy, and Download

Click an image name to open its page.

- **Edit**: change the name, description, OS type, and instance options, then click **Save
  changes**.
- **Copy to another region**: choose the target regions, click **Review copy**, then **Copy this
  image**. The copy uses storage in each target region.
- **Download**: get a download link for the image in one region. The link is shown once and expires.

## Delete an Image

In the list, click **Delete image**, then **Confirm delete**. Instances that already use the image
keep running.

You cannot delete an ISO attached to an instance, even if the instance is stopped. The platform
refuses the request. Click **Eject ISO** on each instance first.

## See Also

- [Create Instance](/public-cloud/compute/create-instance)
- [Operating System Images](/public-cloud/operating-systems)
