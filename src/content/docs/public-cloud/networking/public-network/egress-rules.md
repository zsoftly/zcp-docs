---
title: Egress Rules
sidebar_position: 4
---

Egress rules control outbound traffic from an isolated network. VPC tiers use
[network ACLs](/public-cloud/networking/vpc/network-acls) instead.

## Check the Default

Open the network's **Overview** tab and read **Default outbound traffic**.

- **Blocked until egress rules exist**: instances reach only the destinations your rules allow.
- **Allowed**: outbound traffic is open. The console does not offer to add rules on this network.

![The Egress rules tab of a network where outbound traffic is open by default shows an empty rule list.](../../../../../assets/networking/new-console/02-egress-rules.webp)

When you create a network that blocks outbound traffic, **Allow all outbound traffic** is selected
and adds one rule for all protocols. If you clear it, instances cannot reach package archives,
registries, or other internet hosts until you add rules.

## Add an Egress Rule

1. Open **Networking**, then **Network security**, then **Egress rules**. Choose a **Network**. You
   can also open the network and select its **Egress rules** tab.
2. Under **Add egress rule**, click a preset (**HTTPS (tcp 443)**, **HTTP (tcp 80)**, or **DNS
   (udp 53)**), or choose the **Protocol**: tcp, udp, or icmp.
3. For tcp or udp, enter the **Start port** and, for a range, the **End port**.
4. Enter the **Destination CIDR**. The default is `0.0.0.0/0`, which means any IPv4 destination.
5. Click **Add egress rule**.

The rule applies to all instances in the network's own CIDR. You do not enter a source.

## Delete an Egress Rule

Click **Delete rule**, then **Confirm delete**. The add form does not offer an all-protocols option.
If you delete the all-outbound rule, add separate tcp, udp, and icmp rules.

:::caution

Separate tcp, udp, and icmp rules do not replace the all-outbound rule. If you delete it, the
network blocks other IP protocols, such as ESP and GRE, which some VPN clients use.

:::

:::caution

The new console does not offer CLI or Terraform management of egress rules yet.

:::

Outbound TCP port 25 stays blocked. See
[SMTP Port 25](/public-cloud/networking/public-network/smtp-port-25).
