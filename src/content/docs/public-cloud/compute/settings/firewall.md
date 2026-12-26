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

A VPC public IP has no firewall rules. The network ACL list of the tier decides which traffic gets
in. To allow a port:

1. Go to **Networking → VPCs**, open the VPC, and select the **Network ACLs** tab.
2. Under **ACL lists**, click **Show rules** on a list of this VPC. The platform lists cannot be
   changed. If the VPC has no list of its own, use **Create an ACL list** first. A new list blocks
   all incoming traffic until you add rules.
3. Under **Add a rule**, set **Traffic** to **Ingress**, **Action** to **Allow**, and **Protocol**
   to **TCP**. Enter the instance port in **Start port** and **End port**. With port forwarding,
   enter the private port. For example, if public port 8080 forwards to port 80, allow port 80.
   Enter the allowed sources in **CIDR list**.
4. Click **Add rule**.
5. If the tier uses another list, first add to the list from step 2 every rule the tier still needs,
   such as its current HTTP and HTTPS rules. Applying a list replaces the tier's current list. Then
   choose the tier and the list from step 2 under **Apply a list to a tier**, then click **Apply
   list**.

**Networking → Network security → Network ACLs** lists the ACL lists of all your VPCs.

For example, allow only TCP 22, 80, and 443. Use `0.0.0.0/0` as the source only for ports that must
be reachable from anywhere. For SSH, enter your own address range.

See also: [Networks](/public-cloud/compute/settings/networks),
[Port Forwarding](/public-cloud/compute/settings/port-forwarding)
