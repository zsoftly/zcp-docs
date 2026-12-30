---
title: Create VPC
sidebar_position: 1
---

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) before
choosing a region.

A Virtual Private Cloud (VPC) holds several subnets, called tiers, behind one network gateway. It
has network ACLs on each tier, public IP addresses, and private network options.

## Create a VPC

1. Choose the region in the region switcher in the header. A VPC and its resources live in one
   region.
2. Open **Networking**, then **Networks**, then **VPCs**.
3. Click **Create VPC**.
4. Enter a **Name** of up to 255 characters. **Description** is optional.
5. Enter the **IPv4 CIDR**. Use a private block from /8 to /28 that starts on its first address, for
   example `10.0.0.0/16`.
6. Choose the **VPC type**. The type determines the services the VPC gateway provides. The form
   shows a note below the field when the selected type supports dual stack.
7. **DNS domain** is optional. It is the DNS suffix that instances in the VPC receive.
8. Click **Review VPC**, then **Create this VPC**.

![The Create a VPC page shows the Name, Description, IPv4 CIDR, VPC type, DNS domain, and Region fields.](../../../../../assets/networking/new-console/12-vpc-create.webp)

The console opens the new VPC when it is ready. If you reached your VPC quota, the form says so.
Delete a VPC or request a higher limit.

:::note

A new VPC has no tier and cannot host an instance yet. Add a tier next.

:::

## Open and Manage a VPC

The VPC page shows **State**, **IPv4 CIDR**, **Region**, **VPC type**, **DNS domain**, and **ID**.
Its tabs are **Tiers**, **Network ACLs**, **Public IPs**, **Private gateways**, **Site-to-site
VPN**, and **Instances**. Private gateways are not available yet.

![The VPC page shows the VPC facts and the Rename, Restart, and Delete VPC buttons.](../../../../../assets/networking/new-console/13-vpc-overview.webp)

- **Rename**: change the name and description, then click **Save name**.
- **Restart**: applies the configuration again. Traffic through the gateway stops briefly. Click
  **Restart this VPC**.
- **Delete VPC**: delete all tiers first. Deleting a VPC releases its public IPs and removes its ACL
  lists. You cannot undo this.

See also: [Add a Tier](/public-cloud/networking/vpc/add-subnet),
[Network ACLs](/public-cloud/networking/vpc/network-acls),
[Site-to-Site VPN](/public-cloud/networking/vpc/site-vpn)
