---
title: Network Overview
sidebar_position: 2
---

Open **Networking**, then **Networks**, then **Isolated networks**. Click a network name to open it.

## Network Tabs

- **Overview**: network facts, addressing, and the **Manage network** actions.
- **Instances**: the instances on this network, with their private IP addresses and internal names.
- **Egress rules**: rules for outbound traffic. See
  [Egress Rules](/public-cloud/networking/public-network/egress-rules).
- **IPv6 firewall**: not available yet.
- **Public IPs**: the public addresses associated with this network. The network gets its default
  public IP when the first instance starts on it.

## Network Details

The **Overview** tab shows **State**, **Type**, **IPv4 CIDR**, **Gateway**, **Netmask**, **Region**,
**Network type**, **DNS domain**, **Default outbound traffic**, **Restart required**, **Created**,
and **ID**. The **Addressing** panel adds the DNS servers, the internal name pattern, and IPv6
details.

![The Overview tab of an isolated network shows the network facts, the Addressing panel, and the Manage network actions.](../../../../../assets/networking/new-console/01-network-overview.webp)

## Manage the Network

- **Rename**: change the name and description, then click **Save name**.
- **Restart network**: applies the network configuration again. Traffic through the gateway can stop
  briefly. Select **Clean up: replace the network gateway with a new one** only when the gateway
  misbehaves. Click **Restart this network**.
- **Delete network**: remove all instances from the network first. Click **Delete network**, then
  **Confirm delete network**. The network and its rules are removed.

See also: [Create Isolated Network](/public-cloud/networking/public-network/create),
[Public IPs](/public-cloud/networking/public-network/public-ips)
