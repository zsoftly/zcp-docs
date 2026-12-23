---
title: Connect With RDP
sidebar_position: 4
---

Remote Desktop Protocol (RDP) enables you to securely connect to and manage Windows VMs remotely.

## Get the Sign-In Details

1. Go to **Compute → Virtual machines → Instances** and open the Windows instance.
2. Under **Connection information**, note the **Public IPv4** address and the login user. The user
   for ZSoftly Windows images is `Administrator`.
3. Use the password that the console showed once, at creation or at the last password reset.

If you did not keep the password, stop the instance, click **Actions → Reset password**, then
**Reset the password**. Copy the new password and click **Start instance**.

## Launch the RDP Client

- **Windows**: Press Win+R, type `mstsc`, press Enter. Or search "Remote Desktop Connection" in the
  Start menu.
- **macOS**: Download **Microsoft Remote Desktop** from the Mac App Store.
- **Linux**: Install **Remmina** (`sudo apt install remmina` on Ubuntu/Debian). Open Remmina and
  select RDP.

## Connect

1. Enter the public IP address in the RDP client. With port forwarding, add the public port, for
   example `203.0.113.10:3390`.
2. Enter the username and password.
3. If a security warning appears, check the certificate details, then accept to continue.
4. Click **OK** or **Connect**.

## If RDP Does Not Connect

RDP listens on TCP port **3389** inside the instance. Traffic from the internet needs a public IP
and a rule that allows it:

- **Isolated network**: with [port forwarding](/public-cloud/compute/settings/port-forwarding/), map
  a public TCP port to port 3389 on the instance. Add a
  [firewall rule](/public-cloud/compute/settings/firewall/) on the public IP that allows that public
  port.
- **VPC tier**: a VPC public IP has no firewall rules. Add the port forwarding rule, then allow TCP
  3389 in the tier's network ACL. See the VPC tier steps in
  [Firewall](/public-cloud/compute/settings/firewall/).

If the rules are correct but the connection still fails, use
[Console Access](/public-cloud/compute/console-access/) to check the Windows guest. Open an
Administrator PowerShell window and run:

```powershell
Set-ItemProperty `
  -Path "HKLM:\System\CurrentControlSet\Control\Terminal Server" `
  -Name "fDenyTSConnections" `
  -Value 0

Enable-NetFirewallRule -Group "@FirewallAPI.dll,-28752"

Set-Service TermService -StartupType Automatic
Set-Service UmRdpService -StartupType Automatic
Start-Service TermService
Start-Service UmRdpService

$services = Get-Service -Name TermService,UmRdpService
$services | Select-Object Name,Status,StartType

$termServicePid = (Get-CimInstance Win32_Service -Filter "Name='TermService'").ProcessId
$listeners = Get-NetTCPConnection -LocalPort 3389 -State Listen
$listeners | Select-Object LocalAddress,LocalPort,OwningProcess

if ($services | Where-Object { $_.Status -ne 'Running' }) {
  throw "TermService and UmRdpService must both be Running"
}
if ($listeners.OwningProcess -notcontains $termServicePid) {
  throw "The port 3389 listener does not belong to TermService"
}
"RDP listener matches TermService PID $termServicePid"
```

Confirm that `TermService` and `UmRdpService` show `Running`, and that the listener check matches
the `TermService` PID. Then retry the RDP connection.

## See also

- [Connect With SSH](/public-cloud/compute/connect-ssh/)
- [Console Access](/public-cloud/compute/console-access/)
