---
title: Console Access
sidebar_position: 5
---

**Connect** on an instance opens a browser-based **VNC** session. Use it to reach the operating
system without SSH or RDP. Watch the boot screen while you troubleshoot startup or network problems,
or recover an instance after you lock yourself out.

## Open the Console

1. Go to **Compute → Virtual machines → Instances**.
2. Click **Connect** in the instance's row, or open the instance and click **Connect**.

The console opens in a new browser tab. The instance must be running. If no tab opens, click **Open
the console in a new tab.** on the page. The link works for about a minute. If it expired, click
**Connect** again.

![The instance page shows the Connect button and the link Open the console in a new tab.](../../../../assets/compute/new-console/15-instance-console-access.webp)

## Sign In

Enter the username and password at the login prompt.

- **Username**: the login user under **Connection information**, for example `ubuntu` on Ubuntu or
  `Administrator` on Windows.
- **Password**: the password that the console showed once, at creation or at the last reset. If you
  do not have it, stop the instance, click **Actions → Reset password**, then **Reset the
  password**. Copy the new password, then start the instance.

![The browser console shows the login prompt of a Debian instance among boot messages.](../../../../assets/compute/new-console/18-instance-console.webp)

## Console Toolbar

A small toolbar sits on the left edge of the console:

- **Extra keys**: send keys the browser intercepts (see [Keyboard Shortcuts](#keyboard-shortcuts)).
- **Clipboard**: copy text between your machine and the instance.
- **Full screen**: expand the console to fill your screen.

### Keyboard Shortcuts

The **Extra keys** button opens these inputs:

- **Toggle Control (Ctrl)**: Simulates pressing the Control key.
- **Toggle Alt**: Simulates pressing the Alt key.
- **Toggle Shift**: Simulates pressing the Shift key.
- **Toggle Windows Key**: Simulates the Windows key.
- **Send Tab**: Sends a Tab key input.
- **Send Escape (Esc)**: Sends an Escape key input.
- **Send Ctrl+Alt+Delete**: Sends the Ctrl+Alt+Delete combination.
- **Clipboard**: Copies text between the local machine and the VM.
- **Full-Screen Mode**: Expands the VM console to full-screen.

## When to Use the Console

- Reach an instance before SSH or RDP is configured or reachable.
- Fix a broken network, firewall, or SSH setting that blocks remote access.
- Read kernel or login messages while the instance boots.
- Recover access after a lost key or password (reset the password from the console first).

## See also

- [Connect With SSH](/public-cloud/compute/connect-ssh)
- [Connect With RDP](/public-cloud/compute/connect-rdp)
- [Operating System Images](/public-cloud/operating-systems/)
