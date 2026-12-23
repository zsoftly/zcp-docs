---
title: Quickstart
sidebar_position: 4
description:
  Create your first instance in the ZCP console, connect to it with SSH, and attach a block storage
  volume.
---

Create an instance, allow SSH traffic to it, connect from your computer, then attach a volume. Every
step uses the new console at [cloud.zsoftly.ca](https://cloud.zsoftly.ca).

## Prerequisites

- A ZCP account. See [Account Signup](/public-cloud/getting-started/account-signup).
- An account that can create resources. A new account starts on the Free Plan, which lists only the
  sizes it includes. Other sizes show as unavailable until you activate your paid plan. See
  [Billing](/public-cloud/billing).
- An SSH client: Terminal on macOS and Linux, or PowerShell or Windows Terminal on Windows.

If an account cannot use the cloud yet, the pages that need it stay unavailable. Hover over the page
name in the navigation to read the reason.

## Step 1: Choose a Region

Select **Region** in the header and choose the region for your instance. Everything you create in
this guide goes in that region. See [Regions](/public-cloud/getting-started/regions).

## Step 2: Add an SSH Key

The platform keeps only the public key. Add it before you create the instance so you can pick it in
the wizard.

If you already have a key pair, import its public key:

1. Display your public key. For an Ed25519 key, run:

   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

   If you have no key yet, create one with `ssh-keygen -t ed25519`.

2. Open **SSH keys**. Under **Import key pair**, enter a name.
3. Paste the key on a single line in **Public key**. It starts with `ssh-ed25519`.
4. Select **Import key pair**.

You can also let the console create the key pair. Under **Create key pair**, enter a **Key pair
name** and select **Create key pair**. The page shows the **New private key** once. Select
**Download private key**, store it safely, then select **I saved the key**. The console cannot show
the private key again.

## Step 3: Create a Network

1. Open **Network** and select **Create network**. The console creates an **Isolated network**: a
   private subnet behind a virtual router, with source NAT, DHCP, DNS and a firewall.
2. Choose a **Zone** and a **Network offering**.
3. Leave **Allow all outbound traffic** selected so the instance can reach the internet. Outbound
   email on port 25 stays blocked unless support enables it for you.
4. Select **Review network**, check the summary, then select **Create this network**.

## Step 4: Create an Instance

1. Open **Create instance**. The wizard has four steps, and you can go back to change a choice.
2. **Image**: choose the operating system image, such as Ubuntu.
3. **Compute**: choose the compute offering. It sets the number of vCPUs and the memory. The root
   disk uses the size and defaults of the image.
4. **Configure**: enter a name, then choose the network from Step 3 and the SSH key from Step 2. A
   name has 1 to 63 letters, digits or hyphens. It starts with a letter and ends with a letter or a
   digit.
5. **Review**: check your choices under **Review deployment**, then select **Create instance**.

The console follows the job and opens the new instance when the job completes.

If the job fails, or the console cannot confirm its status, check **Compute** before you try again.
Do not submit the same request twice. **Check this job again** asks for the status of the same job.
Use **Start new attempt** only after you confirm that the job created no instance.

## Step 5: Allow SSH Traffic to the Instance

Internet traffic needs two rules to reach an instance. A firewall rule on a public IP allows the
traffic. A port forwarding rule sends the port to the instance.

1. Open **Public access**. Under **Public IP addresses**, find the address of your network and
   select **Manage rules**. To use a separate address, select **Acquire a public IP** first.
2. Under **Firewall rules**, select **Add firewall rule**. Choose the TCP **Protocol**. Enter `22`
   as the **Start port** and **End port**. In **Source CIDR**, enter the addresses allowed to
   connect, such as your own public address.
3. Under **Port forwarding rules**, select **Add port forwarding**. Choose your **Instance**, and
   enter `22` as the **Public port** and the **Private port**.

To add both rules in one action, select **Also open the firewall for this port** when you add the
port forwarding rule.

## Step 6: Connect With SSH

Connect from your terminal with the key you chose for the instance. For an Ubuntu image, run:

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@203.0.113.10
```

Replace `~/.ssh/id_ed25519` with the path to the private key of the key you chose, such as the file
the console downloaded. Put the path in quotes if it contains spaces. On macOS and Linux, run
`chmod 600` on a downloaded key first, or SSH refuses to use it. Replace `203.0.113.10` with the
public IP address from **Public access**. Ubuntu images use `ubuntu` as the default user. For other
images, see [Connect With SSH](/public-cloud/compute/connect-ssh).

If SSH does not connect, check that the instance is Running on **Compute**, and that the firewall
and port forwarding rules use TCP port 22. To reach the screen of the instance without SSH, select
**Open console** on its row in **Compute**.

## Step 7: Attach a Volume (Optional)

A volume adds storage that is separate from the root disk.

1. Open **Storage** and select **Create volume**.
2. Enter a **Volume name** of 1 to 255 characters.
3. Choose a **Storage type**. Where you choose the size, enter a whole number of GiB within the
   range shown below the field.
4. Select **Review volume creation**, check the summary, then select **Confirm storage operation**.
5. Open the actions of the new volume and select **Attach volume**. Choose your instance, review the
   change and confirm.

The instance must be Running or Stopped and in the same region as the volume. After you attach the
volume, partition, format and mount it inside the operating system of the instance. Do not format a
disk based only on a transient device name. If you cannot match the volume to a device, see
[Create and Attach a Volume](/public-cloud/storage/block-storage/create-volume).

## Clean Up

You pay for what you keep until you delete it. ZSoftly invoices usage monthly in arrears.

1. On the instance page, select **Destroy instance**.
2. Type the name of the instance, then select **Destroy this instance**.

The console keeps attached data volumes by default. Select a volume in the confirmation only if you
want to delete it. Volumes you keep stay under **Storage**, and you keep paying for their storage.
If the instance is the only one on its network, you can also select **Also delete the network**.

## Next Steps

- [Instances](/public-cloud/compute): manage, resize and destroy instances.
- [Networking](/public-cloud/networking): networks, public IP addresses and rules.
- [Block storage](/public-cloud/storage/block-storage/create-volume): volumes and snapshots.
- [Profile Setup](/public-cloud/getting-started/profile-setup): sign-in methods and account limits.
