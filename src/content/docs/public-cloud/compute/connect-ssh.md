---
title: Connect With SSH
sidebar_position: 3
---

Manage your instance using a terminal and SSH for secure remote access.

## Prerequisites

Before connecting, ensure you have:

- **IP address**: shown under **Connection information** on the instance page.
- **Login user**: shown in the same section. It depends on the image. See the table below.
- **Authentication**: an SSH key (recommended) or the instance password (see below).
- **Network access**: from the internet, a public IP and rules that allow TCP 22. See
  [Create Instance](/public-cloud/compute/create-instance). From a computer connected to the network
  through a remote access VPN, use the instance's private IP instead. You do not need a public IP.

The **SSH** row under **Connection information** gives a command that you can copy. It uses the
public IP when the instance has one, and the private IP otherwise. Over the remote access VPN,
replace the address in the command with the instance's private IP.

The table below lists common default usernames. It is not an availability catalog.

### Default Username by OS

| OS image     | Default username |
| ------------ | ---------------- |
| Ubuntu       | `ubuntu`         |
| Debian       | `debian`         |
| Rocky Linux  | `rocky`          |
| AlmaLinux    | `almalinux`      |
| CentOS       | `centos`         |
| Oracle Linux | `cloud-user`     |
| Fedora       | `fedora`         |

If an image has no distribution-specific user, it may use `root`. For your own templates, use the
user that the template defines. Windows instances use [RDP](/public-cloud/compute/connect-rdp), not
SSH.

### Where to Find the Password

The console shows a generated password once: on the instance page right after creation, and after a
password reset. It is not stored and cannot be shown again.

If you no longer have it:

1. Stop the instance.
2. Click **Actions → Reset password**, then **Reset the password**.
3. Copy the new password.
4. Click **Start instance**. The new password applies at the next start.

**Reset password** is available only for images that support passwords. An instance created before
October 11, 2026 keeps its original six-character password until you reset it.

## Generate an SSH Key Pair

An SSH key pair has a private key you keep secret and a public key you provide when you create an
instance. Create one in your terminal.

On macOS and Linux:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

Press Enter to accept the default path (`~/.ssh/id_ed25519`), then set a passphrase when prompted.
On older systems without Ed25519 support, use RSA:

```bash
ssh-keygen -t rsa -b 4096 -C "you@example.com"
```

On Windows 10 and later, the same `ssh-keygen` command works in PowerShell. The keys land in
`%USERPROFILE%\.ssh\`.

Print the public key to copy it:

```bash
cat ~/.ssh/id_ed25519.pub
```

Add the public key to your account under **Security → Access keys → SSH key pairs**, with **Import a
public key**. Then choose it in **SSH key** when you launch the instance. See
[SSH Keys](/public-cloud/compute/settings/ssh-keys). Keep the private key (`~/.ssh/id_ed25519`)
private and never share it.

## Connecting

Open a terminal (Command Prompt/PowerShell on Windows, built-in terminal on macOS/Linux).

**With SSH Key:**

```bash
ssh -i /path/to/your/private/key username@ip_address
```

**With password:**

```bash
ssh username@ip_address
```

Example:

```bash
ssh ubuntu@203.0.113.10
```

Replace `203.0.113.10` with the public IP address from the console, or with the private IP if you
connect over the remote access VPN.

## See also

- [Connect With RDP](/public-cloud/compute/connect-rdp)
- [Console Access](/public-cloud/compute/console-access)
- [SSH Keys](/public-cloud/compute/settings/ssh-keys)
