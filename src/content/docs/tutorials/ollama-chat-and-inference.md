---
title: 'Run Ollama Chat and Inference on ZCP'
description:
  Deploy the Ollama Marketplace image from the ZCP console and use a local model from the Ollama CLI
  and REST API.
sidebar:
  label: 'Ollama Chat and Inference'
---

This tutorial deploys Ollama on a ZCP instance and shows two direct usage patterns:

- Chat with a model from the Ollama CLI and the `/api/chat` endpoint.
- Run one-shot inference with the `/api/generate` endpoint.

This is the developer and DIY operator guide. It covers the console steps, network rules,
measurements, and cleanup needed to reproduce the deployment.

The reference run used an Intel instance with 16 vCPUs and 64 GiB of memory in the Montreal region.
It was a bounded validation test. We deleted the instance when it ended.

Version française :
[Exécuter Ollama pour le chat et l'inférence sur ZCP](/fr/tutorials/ollama-chat-and-inference)

:::caution

Ollama has no built-in authentication. Keep port 11434 private when possible. Use an SSH tunnel for
workstation access during initial testing.

:::

## Before You Start

You need:

- Access to the ZCP console at `https://console.zcp.zsoftly.ca`, with permission to create
  instances.
- An Ed25519 SSH key pair on your workstation.
- A workstation with `ssh`, `curl`, and `date`.
- Enough memory and disk for every model you plan to keep.
- Your workstation's public IP address, to limit SSH access to it.

A 70B Q4 model uses about 42 GB of disk and needs most of 64 GiB of memory while it runs. Plan for
an instance type with 16 vCPUs and 64 GiB of memory, and a root disk of at least 320 GiB. If you run
only the 8B model, a smaller instance type is enough. See the
[Ollama Marketplace reference](/public-cloud/marketplace/ollama) for sizing.

The console shows the price of the instance type and root disk in the **Summary** before you launch.
ZSoftly invoices usage monthly, in arrears. Delete the instance and its rules when the test ends.

## 1. Create the Instance

1. If the account has no key pair yet, open **SSH keys**. Under **Import key pair**, enter a **Key
   pair name**, paste the contents of `~/.ssh/id_ed25519.pub` into **Public key**, then select
   **Import key pair**.
2. Open **Compute** and select **Create instance**. The **Launch an instance** page opens.
3. Under **Name and tags**, enter a name such as `ollama-test`.
4. Under **Application and OS images**, search for `Ollama` and choose the Ollama image under
   **Marketplace apps**. You can also open the Ollama listing in **Marketplace** and select **Deploy
   Ollama**.
5. Under **Instance type**, choose a type with 16 vCPUs and 64 GiB of memory.
6. Under **Key pair (login)**, choose your key in **SSH key**.
7. Under **Network settings**, choose the **Network**. The **Default network** works for this test.
8. Under **Configure storage**, choose a **Root disk tier**. If the tier lets you set the size,
   enter at least `320` in **Root disk size (GiB)**.
9. Check the **Summary**, then select **Launch instance**.

Keep the page open while the job runs. When the job completes, the console opens the instance page.
If the job fails, check **Compute** before you try again.

## 2. Open SSH

The instance gets a private address on its network. Reach it through the network's default public
IP, with a firewall rule and a port forwarding rule.

1. Open **Public access**. Find the **Default public IP** of the instance's network and select
   **Manage rules**.
2. Under **Port forwarding rules**, select **Add port forwarding**.
3. Choose the **Instance**. Enter `22` as the **Public port** and the **Private port**.
4. Select **Also open the firewall for this port**. Choose `TCP` as the **Protocol**, and enter your
   workstation's public IP with a `/32` suffix as the **Source CIDR**.
5. Confirm the rule.

If another instance on the same network already uses public port 22, choose another public port,
such as `2222`, and add `-p 2222` to the `ssh` commands below.

Connect to the instance and confirm the service. Replace `<public-ip>` with the default public IP:

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@<public-ip>
hostname
systemctl is-active ollama
systemctl is-active ollama-first-boot.service || true
free -h
df -h /
```

Before pulling a model, bind Ollama to the loopback interface and remove any broad guest firewall
rule for its API. This keeps the unauthenticated API private. Open WebUI on the same instance can
still reach it at `127.0.0.1:11434`.

```bash
sudo install -d -m 0750 /etc/systemd/system/ollama.service.d
printf '[Service]\nEnvironment="OLLAMA_HOST=127.0.0.1:11434"\n' | sudo tee /etc/systemd/system/ollama.service.d/override.conf >/dev/null
sudo systemctl daemon-reload
sudo systemctl restart ollama
sudo ufw delete allow 11434/tcp || true
sudo ss -ltnp | grep 11434
```

## 3. Pull a Model

Start with the 8B model for an interactive CPU test:

```bash
pull_start=$(date +%s)
date -Is
ollama pull llama3.1:8b
pull_end=$(date +%s)
printf 'pull_elapsed_seconds=%s\n' "$((pull_end - pull_start))"
date -Is
ollama list
```

The 8B model is about 4.9 GB. The reference run also pulled llama3.3:70b. The 70B pull took about 31
minutes and occupied 42 GB. If disk space or download time is a concern, pull only the model you
plan to test.

## 4. Chat With Ollama

Use the Ollama CLI for a short interactive chat:

```bash
ollama run llama3.1:8b
```

Type a question at the prompt. Press Ctrl-D to exit.

For an application, use the chat endpoint:

```bash
curl -sS http://127.0.0.1:11434/api/chat \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "llama3.1:8b",
    "stream": false,
    "messages": [
      {"role": "user", "content": "What is a safe way to expose an Ollama API?"}
    ],
    "options": {
      "num_ctx": 2048,
      "num_predict": 128,
      "temperature": 0
    }
  }'
```

Keep the API on 127.0.0.1 while testing. An SSH tunnel lets your workstation use the API without an
inbound Ollama firewall rule:

```bash
ssh -i ~/.ssh/id_ed25519 \
  -L 11434:127.0.0.1:11434 \
  ubuntu@<public-ip>
```

In a second workstation terminal, send requests to `http://127.0.0.1:11434`.

## 5. Run One Inference Request

The generate endpoint is useful for one prompt and one output:

```bash
request_start=$(date +%s)
curl -sS --max-time 900 \
  http://127.0.0.1:11434/api/generate \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "llama3.1:8b",
    "prompt": "Give one short sentence describing this cloud VM.",
    "stream": false,
    "options": {
      "num_ctx": 2048,
      "num_predict": 64,
      "temperature": 0
    }
  }'
request_end=$(date +%s)
printf 'request_elapsed_seconds=%s\n' "$((request_end - request_start))"
```

Use `ollama ps` after the request to see the loaded model and processor:

```bash
ollama ps
```

## 6. Understand CPU-Only Performance

The reference instance had no NVIDIA GPU. Both models ran on CPU. Smaller models respond sooner
because they require fewer computations. A supported GPU reduces latency, especially for larger
models.

| Test                             | Result                                          |
| -------------------------------- | ----------------------------------------------- |
| llama3.3:70b first short request | 117 seconds                                     |
| Two concurrent 70B requests      | 137 and 154 seconds                             |
| Active 70B process               | About 43 GB RSS and up to 99.5% CPU             |
| llama3.1:8b first short request  | 10.96 seconds, including 9.2 seconds of loading |

Use llama3.1:8b for interactive CPU chat. Use llama3.3:70b for quality testing when the longer
response time is acceptable.

## 7. Run Bounded Tests

Install the test tools only during the test window:

```bash
sudo apt-get update
sudo apt-get install -y stress-ng fio
```

Run a fixed 120-second CPU test. The log uses a generated path under `/tmp`, and the command fails
if `stress-ng` returns a non-zero status:

```bash
stress_log=$(mktemp /tmp/zcp-stress-ng.XXXXXX)
stress_status=0
sudo stress-ng --cpu 0 --timeout 120s --metrics-brief --verify >"$stress_log" 2>&1 || stress_status=$?
cat "$stress_log"
if [ "$stress_status" -ne 0 ]; then
  echo "stress-ng failed with status $stress_status" >&2
  rm -f "$stress_log"
  exit 1
fi
rm -f "$stress_log"
```

Run a fixed 120-second filesystem test against a newly generated 1 GiB file under `/tmp`. The CRC
verification and exit-status check make I/O failures visible. The commands remove the temporary
directory after the test:

```bash
fio_dir=$(mktemp -d /tmp/zcp-fio.XXXXXX)
fio_log="$fio_dir/fio.log"
fio_file="$fio_dir/testfile"
fio_status=0
fio --name=zcp-nvme \
  --filename="$fio_file" \
  --size=1G \
  --rw=randrw \
  --rwmixread=70 \
  --bs=4k \
  --iodepth=16 \
  --numjobs=1 \
  --runtime=120 \
  --time_based \
  --direct=1 \
  --group_reporting \
  --verify=crc32c \
  --do_verify=1 >"$fio_log" 2>&1 || fio_status=$?
cat "$fio_log"
if [ "$fio_status" -ne 0 ]; then
  echo "fio failed with status $fio_status" >&2
  rm -rf "$fio_dir"
  exit 1
fi
rm -rf "$fio_dir"
```

## Cleanup

If you added Open WebUI, follow the cleanup in
[Run Open WebUI With Ollama on ZCP](/tutorials/open-webui-with-ollama) first. Then remove the rules
and destroy the instance:

1. Open **Public access**. On the default public IP, select **Manage rules**.
2. Select **Delete rule** on the SSH port forwarding rule and on its firewall rule. Confirm each
   deletion.
3. Open the instance from **Compute** and select **Destroy instance**.
4. Choose a reason, choose **Immediately**, and type the instance name to confirm.
5. If you created a network only for this test, and the instance is the only one on it, select
   **Also delete the network**. Leave it cleared for the **Default network**.
6. Select **Destroy this instance**.

Destroying the instance also deletes its root disk.

## Next Steps

- [Run Open WebUI With Ollama on ZCP](/tutorials/open-webui-with-ollama)
- [Ollama Marketplace reference](/public-cloud/marketplace/ollama)
- [Ollama API reference](https://docs.ollama.com/api)
