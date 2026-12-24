---
title: SSH Keys
sidebar_position: 10
slug: v1/public-cloud/compute/settings/ssh-keys
---

## SSH Key Access

SSH keys provide a secure, passwordless way to access your VM. This setting shows SSH public keys
authorized to log in to the VM. To add a key during instance creation, open **Server Settings** and
click **Add now** beside **Add SSH Key To Your Instance**. In the dialog, enter a key name and paste
your public key, or select an existing key. See
[Create Instance](/v1/public-cloud/compute/create-instance) for the full workflow.

- Go to **VM Settings** → **SSH Keys** to view authorized keys.

:::caution You need to stop the Instance before performing a reset SSH Key operation. :::

![SSH key access settings](../../../../../../assets/compute/settings/v1/ssh-keys-ssh-key-access.webp)

See also: [Connect With SSH](/v1/public-cloud/compute/connect-ssh)
