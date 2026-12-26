---
title: Create Isolated Network
sidebar_position: 1
---

An isolated network is a private subnet behind a network gateway. It provides outbound internet
access, DHCP, DNS, and a firewall. Instances on it can have public IP addresses.

In the console, isolated networks are listed on the **Isolated networks** tab. The create form calls
this type a **Public network**. The **Public networks** tab is different: it lists shared networks
that ZSoftly Cloud provides. You can deploy instances into them, but you cannot create or change
one.

## Create the Network

1. Choose the region in the region switcher in the header.
2. Open **Networking**, then **Networks**, then **Isolated networks**.
3. In the **Create a network** panel, click **Create network**.
4. Under **Access**, keep **Public network**.
5. Enter a **Name** of up to 255 characters.
6. Check the **Region** field. It is read-only and follows the region switcher.
7. Choose a **Network type**. It sets the services the network provides. The form then shows the
   **Internet protocol**. A dual-stack type also gives the network an IPv6 prefix.
8. Review the outbound traffic option. If the network type blocks outbound traffic, **Allow all
   outbound traffic** is selected. Clear it to create the network with no egress rules. If the type
   already allows outbound traffic, the box cannot be changed.
9. Click **Review network**.
10. Check the values, then click **Create this network**.

![The network creation form shows the Name, Region, Network type, and Internet protocol fields and the Review network button.](../../../../../assets/networking/new-console/00-isolated-network-create.webp)

When the network is ready, the console shows a link to open it. The address range, gateway, and
netmask are assigned for you.

## If No Network Type Is Listed

The form explains why. The region can have no network type for your account, or no region can be
selected. Contact [support](/troubleshooting#contact-support) with the region and the message shown.

See also: [Network Overview](/public-cloud/networking/public-network/overview),
[Public IPs](/public-cloud/networking/public-network/public-ips),
[Egress Rules](/public-cloud/networking/public-network/egress-rules)
