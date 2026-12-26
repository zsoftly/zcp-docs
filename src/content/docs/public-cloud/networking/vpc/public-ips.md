---
title: Public IP Addresses
sidebar_position: 5
---

Public IP addresses let resources in a VPC communicate with the internet.

## Acquire a Public IP

Acquiring an address may be billed.

1. Open the VPC and select the **Public IPs** tab.
2. Under **Acquire a public IP**, click **Acquire IP**.
3. Click **Confirm acquire**.

The table shows each address, its state, its kind, and its tier. The default public IP belongs to
the VPC and is released with it. To release another address, click **Release**, check the rules that
are removed with it, then confirm.

![The Public IP addresses table of a VPC shows the Default public IP above the Acquire IP button.](../../../../../assets/networking/new-console/15-vpc-public-ips.webp)

## Forward a Port or Use Static NAT

Open **Networking**, then **Public access**, then **Public IPs**, and click the VPC address.

- **Port forwarding**: choose a public **VPC tier**, the **Instance**, the **Protocol**, the
  **Public port**, and the **Private port**. Click **Add port forwarding**. A private tier has
  outbound access only.
- **Static NAT**: choose the **VPC tier**, the **Instance**, and the **Guest IP**. Click **Review
  static NAT**, then **Enable static NAT**. A default public IP does not support static NAT. Delete
  the address's port forwarding and load balancer rules first. If the tier's ACL list allows all
  inbound traffic, the console warns you, because every port of the instance would be reachable.

VPC addresses have no firewall rules. The tier's
[network ACL](/public-cloud/networking/vpc/network-acls) must allow the private port.

See also: [Create VPC](/public-cloud/networking/vpc/create-vpc),
[Public IP Addresses](/public-cloud/networking/public-network/public-ips)
