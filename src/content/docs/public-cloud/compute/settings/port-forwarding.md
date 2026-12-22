---
title: Port Forwarding
sidebar_position: 8
---

Port forwarding sends traffic from a port on a public IP to a port on an instance. For example,
forward public port 8080 to port 80 for a web server.

1. Go to **Networking → Public access → Public IPs** and open the public IP.
2. Select the **Port forwarding** tab.
3. Under **Add port forwarding**, set the **Protocol**, **Public port**, **Private port**, and
   **Instance**.
4. Click **Add port forwarding**.

On an isolated network, also add a [firewall rule](/public-cloud/compute/settings/firewall) for the
public port. In a VPC, allow the traffic in the
[network ACL](/public-cloud/networking/vpc/network-acls).

**Networking → Public access → Port forwarding** lists the rules of all public IPs.
