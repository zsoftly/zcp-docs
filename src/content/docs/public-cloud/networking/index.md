---
title: Networking
description:
  Connect ZCP workloads with isolated networks, VPCs, public IP addresses, and VPN access.
---

Use [regional availability](/public-cloud/getting-started/regional-service-availability/) to check
networks, VPCs, IP addresses, firewalls, load balancers and VPNs before deploying. Compare the
network plans offered in the Console for the selected region.

Networking connects your ZCP workloads to the internet, to each other, and to external networks. Use
an isolated network for a single network with outbound internet access. Use a VPC when a workload
needs several subnets, access lists, or a site-to-site VPN.

These services belong to the Canal 47 networking family, with ZSoftly Virtual Private Cloud (VPC),
ZSoftly Load Balancer and ZSoftly VPN. See
[Product Names](/public-cloud/getting-started/product-names).

In the console, open the **Networking** section of the menu. It contains **Networks**, **Public
access**, **Network security**, **Load balancers**, and **VPN**. The region switcher in the header
sets the region for new networks and VPCs.

## Choose a Network Model

- **Isolated network**: one private subnet behind a network gateway, with outbound internet access,
  DHCP, DNS, and a firewall. Instances can have public IP addresses.
- **VPC**: several subnets (tiers) behind one gateway, with network ACLs, public IP addresses, and
  VPN access.

Start with [Create Isolated Network](/public-cloud/networking/public-network/create) or
[Create VPC](/public-cloud/networking/vpc/create-vpc), depending on the workload.

## Plan Access

Before deployment, decide which resources need public access, which stay private, and how users or
external systems connect. Then configure addresses, rules, and VPN access in the console.

## Next Steps

- [Network overview](/public-cloud/networking/public-network/overview)
- [Public IPs, firewall, port forwarding, and static NAT](/public-cloud/networking/public-network/public-ips)
- [Add a VPC tier](/public-cloud/networking/vpc/add-subnet)
- [Set up a load balancer](/public-cloud/load-balancer)
- [Set up a site-to-site VPN](/public-cloud/networking/vpc/site-vpn)
