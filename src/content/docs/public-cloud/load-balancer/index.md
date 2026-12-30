---
title: Load Balancer
---

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) and the
selected network's supported services before adding a load balancer. Manage it in the region of its
network.

A network load balancer spreads traffic that arrives on a public port across several instances. You
create it on a public IP address of an isolated network or a VPC.

Open **Networking**, then **Load balancers**, then **Network load balancers** to see the load
balancers in the current region. **Create on a public IP** opens the address list.

:::caution

The new console does not offer health checks, internal load balancers, or changing the algorithm of
an existing load balancer yet.

:::

## Create a Load Balancer

1. Open **Networking**, then **Public access**, then **Public IPs**. Click the address. For a VPC,
   you can also open the VPC and select the **Public IPs** tab. To get another address, see
   [Acquire a Public IP](/public-cloud/networking/public-network/public-ips#acquire-a-public-ip).
2. Select the **Load balancing** tab. An address with static NAT cannot also take load balancer
   rules.
3. Under **Add load balancer rule**, enter a **Name**.
4. Choose the **Algorithm**: **Round robin**, **Least connections**, or **Source address**.
5. Choose the **Protocol**: tcp or udp. HTTPS/TLS rules are not available yet.
6. Enter the **Public port** and the **Private port**.
7. On an isolated network, keep **Also open the firewall for this port** selected to allow traffic
   from the internet. In a VPC, choose the **Tier** whose instances receive the traffic. It must be
   a public tier, because a private tier has outbound access only. The tier's
   [network ACL](/public-cloud/networking/vpc/network-acls) does not limit who reaches a load
   balancer: the rule opens its public port to the internet.
8. Click **Review load balancer rule**, then **Create this rule**.

![The Load balancing tab shows the Add load balancer rule form with the Name, Algorithm, Protocol, Public port, and Private port fields.](../../../../assets/load-balancer/new-console/04-public-ip-load-balancing.webp)

## Add Instances

1. In the rule table, click **Manage instances**.
2. Under **Add an instance**, choose an instance on the same network.
3. Click **Review instance**, then **Add this instance**.

To remove one, click **Remove instance**, then **Confirm remove**. The instance itself is not
changed.

## Session Stickiness

Below the instance list, choose a **Method** and a **Name**, then click **Turn on stickiness**.

- **Cookie-based**: for HTTP web traffic.
- **Source-based (client IP address)**: for any protocol.

To remove it, click **Turn off stickiness**, then **Confirm turn off**. Some accounts do not offer
stickiness.

## Delete a Load Balancer

Click **Delete rule**, then **Confirm delete**.

:::caution

The new console does not offer Terraform management of load balancers yet.

:::

See also: [Create Isolated Network](/public-cloud/networking/public-network/create),
[Public IPs](/public-cloud/networking/public-network/public-ips)
