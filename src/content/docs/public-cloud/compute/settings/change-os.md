---
title: Change OS
sidebar_position: 4
---

## Reinstall From an Image

Reinstalling replaces the instance's root disk with a fresh copy of an image. Data disks stay
attached. You can choose the current image or another one.

:::danger

Everything on the root disk is lost and cannot be recovered. Back up your data first.

:::

Before you start:

- The instance must be running or stopped.
- Delete its VM snapshots. The platform refuses a reinstall while they exist.
- Only an account owner or member can reinstall.

Steps:

1. Open the instance, click **Actions**, then **Reinstall**. This opens the **Settings** tab.
2. Under **Reinstall from an image**, choose the **Image**.
3. Click **Review reinstall**.
4. Check the **Current image** and **New image**.
5. Type the instance name, then click **Reinstall this instance**.

A reinstall does not show a new password. If the image uses one, stop the instance, use **Reset
password**, copy the new password, then start the instance.

Some images need an order first. Order them from the Store or the Marketplace and deploy a new
instance.

See also: [Create Instance](/public-cloud/compute/create-instance)
