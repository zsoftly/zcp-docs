---
title: Paperclip
description: Open the Paperclip dashboard through SSH and claim your private workspace.
slug: v1/public-cloud/marketplace/paperclip
---

Paperclip runs on your Ubuntu VM. Use its dashboard to organize tasks and connect AI agents. The
dashboard accepts connections only from the VM itself.

## Open the dashboard

1. Choose a plan with enough disk space for your workspaces and uploads. Review the VM and storage
   costs before deploying.

2. Select your SSH key. Allow SSH only from your trusted network.

3. From your computer, replace `VM_ADDRESS` with the VM's reachable address and open a tunnel.

   ```bash
   ssh -L 3100:127.0.0.1:3100 ubuntu@VM_ADDRESS
   ```

4. Keep the SSH session open and visit `http://localhost:3100`. Create the first account and claim
   the instance before connecting a provider. Keep port `3100` closed to the internet.

## Check startup and protect your data

If the dashboard does not respond, run `sudo systemctl status paperclip-first-boot.service` on the
VM. Check the containers with `cd /opt/paperclip && sudo docker compose ps`.

Back up the `paperclip-data` volume and protect the runtime secrets before deleting the VM. See
[Paperclip setup and recovery](/v1/tutorials/paperclip-on-zcp/) for the backup procedure.
