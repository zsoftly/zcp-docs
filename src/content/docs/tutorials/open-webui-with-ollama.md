---
title: 'Run Open WebUI With Ollama on ZCP'
description:
  Add Open WebUI to an Ollama instance, connect the browser client to the host service, and keep
  access private with an encrypted SSH tunnel or authenticated HTTPS.
sidebar:
  label: 'Open WebUI With Ollama'
---

This tutorial adds Open WebUI to an instance that already runs Ollama. Open WebUI and Ollama run on
the same instance. The container provides the browser interface, while Ollama loads and runs the
model.

This is the developer and DIY operator guide for adding the browser layer, exposing it safely, and
cleaning up the deployment.

```mermaid
flowchart LR
    W["Workstation / Poste de travail"] -->|Encrypted SSH tunnel / Tunnel SSH chiffré| U["Open WebUI"]
    U -->|Local connection / Connexion locale| O["Ollama at 127.0.0.1:11434"]
    O --> M["Selected model / Modèle sélectionné"]
    P["Optional shared access / Accès partagé optionnel"] -->|HTTPS + authentication / HTTPS + authentification| U
```

Complete [Run Ollama Chat and Inference on ZCP](/tutorials/ollama-chat-and-inference) first.

Version française : [Exécuter Open WebUI avec Ollama sur ZCP](/fr/tutorials/open-webui-with-ollama)

:::caution

Ollama has no built-in authentication. Do not expose port 11434 to the public internet when the
browser UI is enough. Expose only the Open WebUI port and restrict its source CIDR.

:::

## 1. Install Docker

Run these commands inside the Ollama instance:

```bash
sudo apt-get update
sudo apt-get install -y docker.io openssl
sudo systemctl enable --now docker
sudo systemctl is-active docker
```

## 2. Start Open WebUI

The host-network mode makes Ollama available at 127.0.0.1:11434 inside the container. Open WebUI
listens on host port 8080.

The example pins Open WebUI to the `v0.11.0` release. The `main` tag is a rolling development target
and is not suitable for a reproducible deployment. Review the release notes before upgrading.

```bash
sudo install -d -m 0750 /etc/open-webui
if [ ! -s /etc/open-webui/secret ]; then
  openssl rand -hex 32 | sudo tee /etc/open-webui/secret >/dev/null
  sudo chmod 600 /etc/open-webui/secret
fi
WEBUI_SECRET_KEY="$(sudo cat /etc/open-webui/secret)"
sudo docker run -d \
  --network=host \
  -v open-webui:/app/backend/data \
  -e OLLAMA_BASE_URL=http://127.0.0.1:11434 \
  -e WEBUI_SECRET_KEY="$WEBUI_SECRET_KEY" \
  --name open-webui \
  --restart always \
  ghcr.io/open-webui/open-webui:v0.11.0
```

Check the container and local UI:

```bash
sudo docker ps --filter name=open-webui
sudo docker inspect --format '{{.State.Health.Status}}' open-webui || true
curl -sS -I http://127.0.0.1:8080/
```

The first browser visit creates the Open WebUI administrator account. The named Docker volume keeps
the account and application data across container restarts.

Open WebUI runs on the same instance as Ollama, so it adds no instance charge.

## 3. Prepare Secure Access

The SSH tunnel in the next step does not need a guest firewall rule for port 8080 or a second port
forwarding rule. Keep Open WebUI private on the instance and reuse the restricted SSH access from
the Ollama tutorial.

Do not share a plain-HTTP public login URL. For shared public access, terminate TLS at an HTTPS
reverse proxy on port 443, require authentication, and proxy internally to `127.0.0.1:8080`. Publish
only the HTTPS firewall rule and port forwarding rule. Do not publish port 8080, or a remapped
browser port such as 3000, over plain HTTP.

## 4. Open WebUI Through an Encrypted SSH Tunnel

Run this command on your workstation. Replace `<public-ip>` with the default public IP of the
instance's network:

```bash
ssh -i ~/.ssh/id_ed25519 \
  -N \
  -L 3000:127.0.0.1:8080 \
  ubuntu@<public-ip>
```

Leave the SSH session running and open this local address in your browser:

```text
http://127.0.0.1:3000/
```

The browser connection is local, and SSH encrypts the traffic between your workstation and the
instance. After signing in, select llama3.1:8b for interactive chat. Select llama3.3:70b only for
slow CPU quality tests. Open WebUI does not change the model's compute path.

## 5. Keep Ollama Private

Open WebUI does not require public access to port 11434 or port 8080. The SSH tunnel keeps both
services private.

If another application needs the API, run it on the same instance at `http://127.0.0.1:11434` or
place an authenticated reverse proxy on a private network. Do not add a public unauthenticated port
forward.

## 6. Cleanup

Remove Open WebUI before you destroy the instance:

```bash
sudo docker rm -f open-webui
sudo docker volume rm open-webui
```

Remove every rule on the default public IP that this test added:

1. Open **Public access**. On the default public IP, select **Manage rules**.
2. Under **Firewall rules** and **Port forwarding rules**, select **Delete rule** on each rule you
   added, and confirm. This includes the SSH rules from the Ollama tutorial, and the HTTPS rules if
   you set up a TLS reverse proxy.

Destroy the instance:

1. Open the instance from **Compute** and select **Destroy instance**.
2. Choose a reason, choose **Immediately**, and type the instance name to confirm.
3. If you created a network only for this test, and the instance is the only one on it, select
   **Also delete the network**. Deleting the network also releases its public IP and rules. Leave
   **Also delete the network** cleared for the **Default network**. Never delete a network that
   other instances use.
4. Select **Destroy this instance**.

If you imported an SSH key only for this test, open **SSH keys** and select **Delete key pair** on
its row.

## References

- [Ollama Marketplace reference](/public-cloud/marketplace/ollama)
- [Open WebUI documentation](https://docs.openwebui.com/)
- [Move to the New Console](/public-cloud/getting-started/new-console)
