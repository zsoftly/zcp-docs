---
title: Startup Scripts
sidebar_position: 6
---

## User Data

You pass startup scripts to an instance as **user data**, usually a cloud-init script. Use them to
install packages or configure an application.

To run a script at first boot, paste it in **First-boot user data** under **Advanced details** when
you [launch the instance](/public-cloud/compute/create-instance). The limit is 24 KiB.

To change the user data of an existing instance:

1. Open the instance and select the **Settings** tab.
2. Under **User data**, enter the new content.
3. Click **Save user data**.

Saving replaces the existing user data. The console does not show the previous content. Most
cloud-init steps run only on first boot, so a saved change might not run again.

:::caution

The instance can read its user data. Keep passwords and keys out of it.

:::
