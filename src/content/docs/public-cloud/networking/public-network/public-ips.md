---
title: Public IP Addresses
sidebar_position: 3
---

Public IP addresses let resources in a network communicate with the internet. All public IPs include
network-level DDoS mitigation, absorbing volumetric attacks before they reach your workload.

Open **Networking**, then **Public access**, then **Public IPs**. The list shows each address, its
network, its kind, its state, and its reverse DNS. A network's **Default public IP** belongs to the
network. Other addresses are **Additional**.

![The Public IPs tab lists a Default public IP with its network, state, and reverse DNS.](../../../../../assets/networking/new-console/03-public-ips.webp)

## Acquire a Public IP

Acquiring an address may be billed.

1. In the **Acquire a public IP** panel, choose a **Network**. Only isolated networks are listed.
   For a VPC, see [VPC Public IPs](/public-cloud/networking/vpc/public-ips).
2. Click **Review acquire**.
3. Click **Confirm acquire**.

![The Acquire a public IP panel shows the Network list and the Review acquire button.](../../../../../assets/networking/new-console/03b-acquire-public-ip.webp)

Click an address to open it. Its tabs are **Overview**, **Firewall**, **Port forwarding**, **Load
balancing**, **VPN**, and **Static NAT**.

## Add a Firewall Rule

Firewall rules allow inbound traffic to a public IP on an isolated network. VPC addresses use
[network ACLs](/public-cloud/networking/vpc/network-acls) instead.

1. Open the address and select **Firewall**.
2. Choose the **Protocol**: tcp, udp, or icmp.
3. For tcp or udp, enter the **Start port** and, for a range, the **End port**.
4. Enter the **Source CIDR**. The default, `0.0.0.0/0`, allows any source.
5. Click **Add firewall rule**.

![The Firewall rules panel of a public IP shows an empty rule list with the Protocol, Ports, Source, and State columns.](../../../../../assets/networking/new-console/06-public-ip-firewall.webp)

To remove a rule, click **Delete rule**, then **Confirm delete**. The traffic stops right away.

## Forward a Port

Port forwarding sends a public port on the address to one instance.

1. Open the address and select **Port forwarding**.
2. Under **Add port forwarding**, choose the **Instance** and the **Protocol** (tcp or udp).
3. Enter the **Public port** and the **Private port**.
4. Keep **Also open the firewall for this port** selected to allow the traffic. Clear it to manage
   the firewall rule yourself.
5. Click **Add port forwarding**.

![The Port forwarding tab shows the rule list above the Add firewall rule and Add port forwarding forms.](../../../../../assets/networking/new-console/05-public-ip-port-forwarding.webp)

To remove it, click **Delete rule**, then **Confirm delete**. The **Port forwarding** tab of
**Public access** lists every forwarding rule in your account.

## Turn On Static NAT

Static NAT sends all traffic for a public address to one instance. Firewall rules on the address
still decide which ports are open. You cannot use static NAT on a default public IP. An address with
port forwarding or load balancer rules must have them deleted first.

1. Open the address and select **Static NAT**.
2. Choose the **Instance**.
3. Choose the **Guest IP**, or keep the primary address.
4. Click **Review static NAT**, then **Enable static NAT**.

To turn it off, click **Disable static NAT**, then **Confirm disable**. This also removes the
firewall rules on the address. The instance keeps its private address.

## Set Reverse DNS

First, add an A record that points the name to the address. Then click **Edit** in the **Reverse
DNS** column of the address list, enter the name, and click **Save**. **Reset to generic** restores
the generic name. Some address ranges do not offer this.

## Release a Public IP

1. Open the address. On **Overview**, click **Release IP**.
2. Read the list of rules that are removed with the address.
3. Click **Confirm release**.

Firewall, port forwarding, and load balancer rules are removed with the address. Instances reached
through it lose that public address. You cannot release a default public IP. It is removed when you
delete the network.

See also: [Network Overview](/public-cloud/networking/public-network/overview),
[Load Balancer](/public-cloud/load-balancer)
