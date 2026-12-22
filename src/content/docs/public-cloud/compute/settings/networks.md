---
title: Networks
sidebar_position: 9
---

## Network Interfaces

The **Network** tab of an instance lists its network interfaces (NICs). Each NIC connects the
instance to one network. The default NIC carries the default route and primary address.

![The Network tab lists the default NIC with its IP address, gateway, MAC address, and the Add secondary IP button.](../../../../../assets/compute/new-console/16-instance-network.webp)

### Add a Network

1. Open the instance and select the **Network** tab.
2. Under **Add a network**, choose the **Network**. You can add a public or private (L2) network in
   the same region.
3. Click **Review new NIC**, then **Add this NIC**.

A running instance sees the new NIC at once. You might need to bring the interface up in the
operating system.

### Other Changes

- **Make default**: makes another NIC the default. The instance must be running or stopped.
- **Add secondary IP**: available on public and shared networks. Leave the address empty to get the
  next free one, then configure it in the operating system.
- **Remove NIC**: disconnects the instance from that network. You cannot remove the default NIC.
  Remove static NAT and port forwarding rules that point at the NIC first.

You cannot change NICs while the instance has VM snapshots.

See also: [Create VPC Networks](/public-cloud/networking/vpc/create-vpc),
[Create Public Networks](/public-cloud/networking/public-network/create)
