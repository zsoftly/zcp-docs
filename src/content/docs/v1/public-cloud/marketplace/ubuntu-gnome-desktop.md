---
title: Ubuntu GNOME
description: Connect to GNOME Remote Login and sign in to your Ubuntu desktop.
slug: v1/public-cloud/marketplace/ubuntu-gnome-desktop
---

Ubuntu GNOME provides a graphical desktop on your VM. GNOME Remote Login accepts an RDP connection
and then opens the Ubuntu sign-in screen. Each step uses a separate password.

## Prepare the VM

- Choose at least 2 vCPUs, 2 GB of memory and 20 GB of storage. Review the price before deploying.
- Select an SSH key. Restrict SSH and RDP access to your trusted network.
- Keep the desktop password from deployment in a password manager.

## Connect to the desktop

1. Connect by SSH as `ubuntu`. Read the Remote Login credentials in
   `/etc/ubuntugnome/credentials.env` with administrator privileges. Keep the file private.
2. Open an RDP client and connect to the VM on TCP port `3389`. Enter the Remote Login credentials.
3. At the GNOME sign-in screen, enter your desktop credentials. The default user is `ubuntu`. The
   file omits the default password when the platform supplies it at deployment.

If the connection fails, check the network rules and run
`sudo systemctl status gnome-remote-desktop.service` on the VM. Save a copy of your desktop files
before deleting the VM.
