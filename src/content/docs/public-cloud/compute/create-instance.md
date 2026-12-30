---
title: Compute Instance
sidebar_position: 1
---

Before you start, check
[regional availability](/public-cloud/getting-started/regional-service-availability/) for the VM
family, image and storage tier you need. Pick from the plans offered in your account and region.

A **Compute Instance** is a virtual server in the cloud. It has its own CPU, memory, and storage, so
you can install software, run applications, or host websites.

## Creating a Compute Instance

1. Choose the region in the page header. The instance is created in that region.
2. Go to **Compute → Virtual machines → Instances**.
3. Click **Create instance**. The **Launch an instance** page opens.

The page has the sections below and a **Summary** that shows your choices and the price before
anything is created.

![The Launch an instance page shows Name and tags and the Quick Start tiles under Application and OS images.](../../../../assets/compute/new-console/01-create-instance-top.webp)

## Name and Tags

In **Name**, enter 1 to 63 letters, digits, or hyphens. Start with a letter and end with a letter or
digit. For example, `web-server-1`.

## Application and OS Images

1. Pick a **Quick Start** tile (**All images** or one operating system), or use **Search images** to
   search by name, system, or version.
2. Select an image. Images marked **Verified by ZSoftly** are published by ZSoftly. Images marked
   **Your image** are your own templates.

The **Selected image** box shows the operating system, architecture, and default username.

![The Image list shows images marked Verified by ZSoftly and the Selected image box with Operating system, Architecture, and Default username.](../../../../assets/compute/new-console/08-os-image-list.webp)

The list contains the images ready in the current region. ISO images and data disk images cannot
launch an instance. To add your own image, see
[Templates and ISOs](/public-cloud/compute/templates-and-isos).

The **Marketplace apps** tiles open the Marketplace, which has its own deployment steps.

## Instance Type

Choose an image first. Then choose an entry in **Instance type**. Each entry shows the plan code,
name, size, and price. Click **Compare instance types** to search and compare them in a table, with
monthly and hourly prices.

![The Instance type section shows the selected plan with its monthly and hourly prices and the Compare instance types button.](../../../../assets/compute/new-console/02-create-instance-plan.webp)

Plans cover CPU and memory. The root disk is priced separately. See
[Instance Types](/public-cloud/compute/instance-types) and
[Plan Names](/public-cloud/compute/plan-names). Custom CPU and memory sizes are not offered.

## Key Pair (Login)

In **SSH key**, choose a key pair, or keep **No SSH key**. To add one, click **Create a key pair**.
See [SSH Keys](/public-cloud/compute/settings/ssh-keys).

## Network Settings

In **Network**, keep **Default network** or choose one of your networks.

- The instance gets a private address on the network. To reach it from the internet, use one of the
  network's public IPs. Set this up after launch.
- Firewall rules belong to the network. Click **Open Public access** to manage them.
- A network marked **Private network, no public IP** (L2) gives the instance no public IP and no
  address from the cloud. Set the address inside the instance. A key pair and user data might not
  reach the instance. Sign in through the browser console in that case.

## Configure Storage

1. Choose the **Root disk tier**. The list shows each tier's name and price. The console preselects
   a tier for some instance types. You can change it.
2. If the tier has a custom size, enter **Root disk size (GiB)**. It starts at the image size. The
   field shows the allowed range.

An instance type without a root disk of its own requires a tier. Add data volumes after launch on
the [Volumes page](/public-cloud/storage/block-storage/create-volume).

![The Key pair (login), Network settings, and Configure storage sections show the SSH key, Network, Root disk tier, and Root disk size (GiB) fields.](../../../../assets/compute/new-console/03-create-instance-disk-network.webp)

## Advanced Details (Optional)

- **First-boot user data**: paste a cloud-init script of up to 24 KiB. The instance can read it, so
  keep passwords and keys out of it.

You cannot choose the boot mode, boot type, or dynamic scaling. To add the instance to an
[affinity group](/public-cloud/affinity-groups), stop it after launch, then add it from its
**Affinity** tab.

## Review and Launch

1. Check the **Summary**. It shows one instance, its name, region, image, instance type, storage,
   network, firewall, key pair, and the price estimate. The estimate covers the instance type and
   root disk. Network, backup, data volume charges, and taxes are separate.
2. Click **Launch instance**, or **Cancel** to leave.

Keep the page open while the instance is created. The first start from an image can take several
minutes. The instance page opens when it is done.

:::caution

If the image supports passwords, the instance page shows the generated password once, in a
**Password for** panel. Copy it before you click **Dismiss**. The console does not keep it.

:::

If the console says it could not confirm the deployment, do not launch again. Check **Instances**
first.

## Connect to Your Instance

On the instance page, the **Connection information** section shows the private IPv4, public IPv4,
login user, and SSH command.

To reach the instance over SSH (port 22) from the internet, it needs a public IP **and** a rule that
allows the traffic. This is not opened automatically.

**Isolated network**

- Use the network's **Default public IP**, listed under **Networking → Public access → Public IPs**.
  To add another address, use **Acquire a public IP**: choose the network, click **Review acquire**,
  then **Confirm acquire**. An address may be billed, and your address limits apply.
- Add a [firewall](/public-cloud/compute/settings/firewall) rule for TCP **22** on the network's
  public IP.
- Add a [port forwarding](/public-cloud/compute/settings/port-forwarding) rule that maps public port
  22 to port 22 on the instance.

**VPC tier**

- Add a [port forwarding](/public-cloud/compute/settings/port-forwarding) rule for port 22 on a
  [VPC public IP](/public-cloud/networking/vpc/public-ips).
- Allow TCP 22 inbound in the tier's network ACL. See the VPC tier steps in
  [Firewall](/public-cloud/compute/settings/firewall).

Then connect:

- **SSH key**: use the private key of the key pair you chose.
- **Password**: use the password shown at creation (see
  [Connect With SSH](/public-cloud/compute/connect-ssh#where-to-find-the-password)).

[Console Access](/public-cloud/compute/console-access) needs no network rules. For Windows, see
[Connect With RDP](/public-cloud/compute/connect-rdp).

## See Also

- [Instance Overview](/public-cloud/compute/instance-overview)
- [Activity Logs](/public-cloud/compute/activity-logs)
