---
title: Cluster Overview
sidebar_position: 2
---

## Open a Cluster

1. Go to **Containers → Kubernetes → Clusters**. The list shows each cluster with its **Engine**,
   **State**, **Version**, **Zone** and **Nodes**.
2. Select a cluster name. The cluster's page opens.

Every member of the account can see the clusters and their pages.

## Cluster State

The state at the top of the page is one of **Creating**, **Running**, **Scaling**, **Needs
attention**, **Failed** or **Deleting**. A short reason appears under the state when there is one.
The page updates by itself during creation, scaling and deletion.

## Cluster Details

- **Engine**: Managed Kubernetes.
- **Region**: where the cluster runs.
- **Kubernetes version**: the version you chose when you created the cluster.
- **Control plane** and **Workers**: the number of nodes, how many are ready, and the plan. For
  example, `3 nodes, 3 ready · <plan>`.
- **API endpoint**: the address `kubectl` connects to.
- **Created**: the cluster's creation date.
- **ID**: the cluster's ID. Copy it with the copy button, for example to send it to support.

## Kubernetes Version

You choose the Kubernetes version when you create the cluster. To move to a newer version, create a
new cluster on that version and move your workloads to it.

## Scale Workers

Only the workers scale. The control plane keeps the size you chose when you created the cluster.

1. Under **Scale workers**, enter the new **Worker count**, from 1 to the maximum the account
   allows.
2. Click **Scale workers**.

The cluster shows **Scaling** until the new workers are ready. You can scale while the cluster is
**Running**, **Scaling** or **Needs attention**. While the account is suspended, you can only remove
workers.

## Download the kubeconfig

Under **Kubeconfig**, click **Download kubeconfig**. See
[kubectl Access](/public-cloud/kubernetes/kubectl-access) for the steps and how to use the file.

## Delete a Cluster

Deleting a cluster removes its nodes, its network and its public address. You cannot undo it.

1. Under **Delete**, click **Delete cluster**. The **Delete Kubernetes cluster** review shows the
   version and the number of nodes.
2. Type the cluster name to confirm.
3. Click **Delete this cluster**, or **Keep the cluster** to cancel.

The cluster shows **Deleting** until ZSoftly Cloud has removed it.

## Who Can Change a Cluster

Only the account owner can scale or delete a cluster, or download its kubeconfig.

See also: [Create Cluster](/public-cloud/kubernetes/create-cluster),
[kubectl Access](/public-cloud/kubernetes/kubectl-access)
