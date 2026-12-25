---
title: Add Subnet
sidebar_position: 3
---

A subnet in a VPC is called a tier in the console.

## Add a Tier

1. Open the VPC and select the **Tiers** tab.
2. Under **Add a tier**, enter a **Name**.
3. Enter the **Tier CIDR**, from /16 to /29. It must sit inside the VPC CIDR and overlap no other
   tier. The console suggests a free block and shows the gateway and netmask for your value.
4. Choose a **Subnet type**. A public subnet can hold public IPs, port forwarding, and a load
   balancer. A private subnet has outbound access only.
5. Choose the **Network ACL (advanced)** list. The default is **Deny inbound from the internet
   (recommended)**. It allows all outbound traffic and traffic between the VPC's tiers. It refuses
   new connections from the internet through static NAT or port forwarding until you add an allow
   rule. A load balancer rule opens its port to the internet whatever the list allows. **Allow all
   traffic, inbound and outbound** lets the internet reach every port a public IP rule opens.
   **Block all traffic, inbound and outbound** stops traffic both ways.
6. Click **Add tier**.

![The Add a tier form shows the Name, Tier CIDR, Subnet type, and Network ACL (advanced) fields.](../../../../../assets/networking/new-console/14-vpc-add-tier.webp)

The tier appears in the table with its CIDR, gateway, state, ACL list, and subnet type.

![The Tiers table lists a tier with its IPv4 CIDR, gateway, state, ACL list, and subnet type.](../../../../../assets/networking/new-console/14b-vpc-tiers.webp)

## Delete a Tier

Remove its instances first. In the tier table, click **Delete**, then confirm.

See also: [Network ACLs](/public-cloud/networking/vpc/network-acls),
[Create VPC](/public-cloud/networking/vpc/create-vpc)
