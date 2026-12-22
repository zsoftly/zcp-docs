---
title: SSH Keys
sidebar_position: 10
---

## Manage Key Pairs

Go to **Security → Access keys → SSH key pairs**. The **SSH keys** page lists each key pair with its
fingerprint and the instances in the current region that use it.

![The SSH keys page lists a key pair next to the Create a key pair and Import a public key forms.](../../../../../assets/compute/new-console/10-ssh-key-pairs.webp)

### Create a Key Pair

1. Under **Create a key pair**, enter the **Key pair name**.
2. Click **Create key pair**.
3. Click **Download private key**, or copy it, then click **I saved the key**.

:::caution

The private key is shown once. It is not stored and cannot be shown again.

:::

### Import a Public Key

1. Under **Import a public key**, enter the **Key pair name**.
2. Paste one OpenSSH public key on a single line into **Public key**.
3. Click **Import key pair**.

### Delete a Key Pair

Click **Delete key pair**, then **Confirm delete**. Instances that already use the key keep their
copy of the public key. New instances cannot use it.

## Use a Key When You Launch

On the **Launch an instance** page, choose the key pair in **SSH key**. See
[Create Instance](/public-cloud/compute/create-instance).

## Reset the SSH Key of an Instance

1. Stop the instance.
2. Open it and select the **Settings** tab.
3. Under **Reset SSH key**, choose the **SSH key pair**.
4. Click **Review SSH key reset**, then **Reset the SSH key**.
5. Start the instance. It receives the key at its next start.

The panel also shows the key that is on the instance now.

![The Reset password and Reset SSH key panels show the key on the instance and the SSH key pair list.](../../../../../assets/compute/new-console/11-instance-reset-password-ssh-key.webp)

See also: [Connect With SSH](/public-cloud/compute/connect-ssh)
