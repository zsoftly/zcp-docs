---
title: VPN Gateway
sidebar_position: 6
---

Check [regional availability](/public-cloud/getting-started/regional-service-availability/) and
confirm that your **VPC type** supports site-to-site VPN. Configure the VPN in the VPC's region.

A site-to-site VPN connects a VPC to another network, such as your office, over an encrypted IPsec
tunnel. You add a customer gateway for the far end, create a VPN gateway for the VPC, then connect
them.

Open **Networking**, then **VPN**. The **Site-to-site VPN** and **Customer gateways** pages appear
when your account role allows them.

## 1. Add a Customer Gateway

1. Open **Customer gateways** and click **Add customer gateway**.
2. Enter a unique **Name**.
3. Enter the **Gateway address**: the public IPv4 address or host name of the far end.
4. Enter the **Remote networks (CIDR)**, separated by commas. They must not overlap the VPC.
5. Enter the **Pre-shared key**. It is not shown again after you save it.
6. Set the IKE and ESP values to match the far end. The form starts with AES 128, SHA-1, IKE group 2
   (MODP 1024), automatic IKE version, and PFS group 5 (MODP 1536). Lifetimes are 86400 seconds for
   IKE and 3600 seconds for ESP. Use stronger algorithms and groups when the far end supports them.
7. Optionally select **Dead peer detection**, **Force UDP encapsulation (NAT traversal)**, or
   **Split connections** (IKEv2 only).
8. Click **Review customer gateway**, then **Add customer gateway**.

![The Customer gateways tab shows an empty list and the Add customer gateway button.](../../../../../assets/networking/new-console/17-vpn-customer-gateways.webp)

## 2. Create the VPN Gateway

Open **Site-to-site VPN**, or the **Site-to-site VPN** tab of your VPC. In the VPN gateways table,
click **Create VPN gateway** for the VPC. Give the far end the gateway's **Public IP**.

## 3. Add the Connection

1. Under **Add VPN connection**, choose the **VPC** and the **Customer gateway**.
2. Select **Passive: wait for the far end to start the tunnel** only if the far end starts the
   connection.
3. Click **Create connection**.

![The Site-to-site VPN tab shows the VPN gateways table, the VPN connections table, and the Add VPN connection form.](../../../../../assets/networking/new-console/11-site-to-site-vpn.webp)

Configure the far end with the same settings. The connection table shows the **State**.

## Reset or Delete

- Click **Reset** and confirm to set up the tunnel again. Traffic stops until it is back.
- Click **Delete** and confirm to remove a connection.
- Delete the connections before you delete the VPN gateway or customer gateway.

See also: [Create VPC](/public-cloud/networking/vpc/create-vpc),
[VPN Users](/public-cloud/networking/vpc/vpn-users)
