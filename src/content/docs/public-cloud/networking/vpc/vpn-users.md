---
title: VPN Users
sidebar_position: 7
---

Remote access VPN lets people connect to a network from outside with a VPN client. It is separate
from site-to-site VPN. It runs on the default public IP of an isolated network or a VPC.

## Turn On Remote Access VPN

1. Open **Networking**, then **Public access**, then **Public IPs**. Click the network's default
   public IP.
2. Select the **VPN** tab.
3. On an isolated network, keep **Also open the firewall for the VPN** selected, unless you manage
   the rules yourself. In a VPC, the option has no effect: remote access VPN uses the VPC's default
   public IP, and the router opens the VPN ports itself.
4. Click **Review VPN**. The console chooses a **Client address range** that does not overlap your
   network.
5. Click **Enable this VPN**.

![The Remote access VPN panel of a public IP shows the Also open the firewall for the VPN option and the Review VPN button.](../../../../../assets/networking/new-console/09-public-ip-vpn.webp)

The tab then shows the state, the client address range, and the hidden **Preshared key**. Click
**Show key** to read it.

## Add a VPN User

1. Open **Networking**, then **VPN**, then **VPN users**.
2. Enter a **User name**: 3 to 64 characters. Start with a letter or digit. You can also use
   `@ . _ -`.
3. Enter a **Password**: 8 to 32 characters. Start with a letter or digit. You can also use
   `@ + = . _ -`.
4. Click **Add VPN user**.

![The VPN users tab shows the user list and the User name and Password fields with the Add VPN user button.](../../../../../assets/networking/new-console/10-vpn-users.webp)

The password is not shown again. Give the user the public IP, preshared key, user name, and password
through a secure channel.

:::caution

The new console does not offer a downloadable VPN client configuration yet.

:::

## Remove Users or Turn Off the VPN

To remove a user, click **Remove user**, then **Confirm remove**. To turn off the VPN, open the
default public IP's **VPN** tab, click **Disable VPN**, then **Confirm disable**. Everyone using it
is disconnected.

See also: [Site-to-Site VPN](/public-cloud/networking/vpc/site-vpn),
[Create VPC](/public-cloud/networking/vpc/create-vpc)
