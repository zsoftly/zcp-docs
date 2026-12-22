---
title: Firewall
sidebar_position: 7
---

## Firewall Rules

You set firewall rules on the network or VPC, not on the instance.

**Isolated network**

1. Go to **Networking → Public access → Public IPs** and open the public IP.
2. Select the **Firewall** tab.
3. Under **Add firewall rule**, set the **Protocol**, **Start port**, **End port**, and **Source
   CIDR**.
4. Click **Add firewall rule**.

You can also start from the instance: on the **Network** tab, open the network in the **Network**
column.

**VPC tier**

Use a [network ACL](/public-cloud/networking/vpc/network-acls), under **Networking → Network
security → Network ACLs**.

For example, allow only TCP 22, 80, and 443. Use `0.0.0.0/0` as the source only for ports that must
be reachable from anywhere. For SSH, enter your own address range.

See also: [Networks](/public-cloud/compute/settings/networks),
[Port Forwarding](/public-cloud/compute/settings/port-forwarding)
