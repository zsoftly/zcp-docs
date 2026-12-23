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
public port. In a VPC, choose the **VPC tier** before the instance, then allow the private port in
the tier's network ACL. For example, if public port 8080 forwards to port 80, allow TCP 80. See the
VPC tier steps in [Firewall](/public-cloud/compute/settings/firewall).

**Networking → Public access → Port forwarding** lists the rules of all public IPs.
