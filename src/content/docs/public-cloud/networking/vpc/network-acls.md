---
title: Network ACLs
sidebar_position: 4
---

A network ACL controls inbound and outbound traffic for the tiers of a VPC. Each tier uses one ACL
list.

Open the VPC and select the **Network ACLs** tab. You can also open **Networking**, then **Network
security**, then **Network ACLs** to find the lists across your VPCs.

## Platform Lists

- **Allow outbound traffic**: allows all traffic. Instances can reach the internet, and internet
  traffic reaches any static NAT or port forwarding rule.
- **Restrict outbound traffic**: blocks traffic in and out of the tier.

You cannot change or delete these two lists.

## Create a List

1. Under **Create an ACL list**, enter a **Name** and an optional **Description**.
2. Click **Create list**.

A new list has no rules. A tier that uses a list with no inbound rules blocks all inbound traffic.
Outbound traffic stays open until you add an egress rule.

:::caution

An ACL list does not limit a load balancer. A load balancer rule on a VPC address opens its public
port to the internet, whatever the tier's list allows. To close the port, delete the rule. See
[Load Balancer](/public-cloud/load-balancer). Static NAT and port forwarding follow the list.

:::

## Add Rules

1. In the list table, click **Show rules** for your list.
2. Under **Add a rule**, choose **Traffic** (**Ingress** or **Egress**), **Action** (**Allow** or
   **Deny**), and **Protocol** (**TCP**, **UDP**, **ICMP**, or **All**).
3. For TCP or UDP, enter the **Start port** and, for a range, the **End port**. For ICMP, enter the
   **ICMP type** and **ICMP code**. The value -1 matches all.
4. Enter the **CIDR list**. Separate several blocks with commas.
5. Optionally enter a **Rule number (optional)** and a **Reason (optional)**. Rules apply in number
   order, lowest first.
6. Click **Add rule**.

To remove a rule, click **Delete**, then **Confirm delete rule**.

## Apply a List to a Tier

1. Under **Apply a list to a tier**, choose the **Tier** and the **ACL list**.
2. Click **Apply list**. The tier uses the new list when the job finishes.

You cannot delete a list while a tier or private gateway uses it. Move them to another list first,
then click **Delete list**.

See also: [Add a Tier](/public-cloud/networking/vpc/add-subnet),
[Create VPC](/public-cloud/networking/vpc/create-vpc)
