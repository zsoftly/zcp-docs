---
title: kubectl Access
sidebar_position: 3
---

`kubectl` is the Kubernetes command-line tool. Use it to inspect, manage, and troubleshoot resources
in your cluster.

### Download your kubeconfig

1. Go to **Containers → Kubernetes → Clusters** and select the cluster name.
2. Under **Kubeconfig**, click **Download kubeconfig**.
3. If the console asks for a recent sign-in with your second factor, click **Sign in again** and
   sign in. Then click **Download kubeconfig** again.

The browser saves the file as `<cluster-name>-kubeconfig.yaml`. The console keeps no copy. The file
is the cluster's admin credential. Anyone who holds it controls the whole cluster. Keep it private
and do not share it. Only the account owner can download it.

### Download kubectl

The cluster's page shows its version as **Kubernetes version**.

Install the latest stable `kubectl` release, and keep the client within one minor version of your
cluster. See the [version skew policy](https://kubernetes.io/releases/version-skew-policy/) for
details.

**Linux / macOS:**

```bash
curl -LO "https://dl.k8s.io/release/$(curl -Ls https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/kubectl
kubectl version --client
```

For macOS, replace `linux` with `darwin` in the URL above. On Apple Silicon, also replace `amd64`
with `arm64`.

**Windows (PowerShell):**

```powershell
$version = (Invoke-WebRequest -Uri "https://dl.k8s.io/release/stable.txt" -UseBasicParsing).Content.Trim()
curl.exe -LO "https://dl.k8s.io/release/$version/bin/windows/amd64/kubectl.exe"
```

Move `kubectl.exe` to a folder that is in your `PATH`.

If your cluster runs an older minor version, replace the fetched version with a release from the
matching minor line. See the upstream install guides for full instructions per platform:
[Linux](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/),
[macOS](https://kubernetes.io/docs/tasks/tools/install-kubectl-macos/), and
[Windows](https://kubernetes.io/docs/tasks/tools/install-kubectl-windows/).

**Or use a package manager:**

```bash
# macOS
brew install kubectl

# Linux (snap)
snap install kubectl --classic

# Windows (winget)
winget install Kubernetes.kubectl
```

The latest version from a package manager does not always match your cluster's minor version. Check
the [version lifecycle](/public-cloud/kubernetes/create-cluster#version-lifecycle) and Kubernetes
[version-skew guidance](https://kubernetes.io/releases/version-skew-policy/) before installing one.

See the [official kubectl install guide](https://kubernetes.io/docs/tasks/tools/) for all options.

### Use kubectl with your kubeconfig

On Linux or macOS, restrict access to the file to your user. Replace the path with the location of
the downloaded file, and keep the quotes if the path contains spaces:

```bash
chmod 600 "$HOME/Downloads/<cluster-name>-kubeconfig.yaml"
```

```bash
# List all pods
kubectl --kubeconfig "$HOME/Downloads/<cluster-name>-kubeconfig.yaml" get pods --all-namespaces

# List nodes
kubectl --kubeconfig "$HOME/Downloads/<cluster-name>-kubeconfig.yaml" get nodes

# List services
kubectl --kubeconfig "$HOME/Downloads/<cluster-name>-kubeconfig.yaml" get services --all-namespaces
```

To avoid specifying `--kubeconfig` every time:

```bash
export KUBECONFIG="$HOME/Downloads/<cluster-name>-kubeconfig.yaml"
kubectl get nodes
```

In PowerShell:

```powershell
$env:KUBECONFIG = "$HOME\Downloads\<cluster-name>-kubeconfig.yaml"
kubectl get nodes
```

### Kubernetes Dashboard

To use the Kubernetes Dashboard, install it in your cluster by following the
[Kubernetes Dashboard documentation](https://kubernetes.io/docs/tasks/access-application-cluster/web-ui-dashboard/).

See also: [Create Cluster](/public-cloud/kubernetes/create-cluster),
[Cluster Overview](/public-cloud/kubernetes/cluster-overview)
