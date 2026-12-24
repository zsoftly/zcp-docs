---
title: Kubernetes
description: Create and operate Managed Kubernetes clusters in ZCP.
---

ZCP Managed Kubernetes runs standard Kubernetes clusters for containerized applications. ZSoftly
Cloud builds the network and the nodes, keeps the cluster running and replaces lost nodes. You
deploy and operate your workloads with `kubectl` and Helm.

Managed Kubernetes is part of **ZSoftly Bloc 67**, the product name for our container and Kubernetes
services. The console and these guides keep the descriptive service names, such as Kubernetes. See
[Product Names](/public-cloud/getting-started/product-names).

## What a New Cluster Includes

A new cluster includes CoreDNS, kube-proxy and the Calico network plugin. You cannot choose another
network plugin.

A new cluster does not include the components below. To use the features that depend on one, first
install a component that provides it:

- **Storage driver**: PersistentVolumeClaims do not provision volumes.
- **Cloud controller**: Services of type `LoadBalancer` do not get an address.
- **metrics-server**: `kubectl top` and Horizontal Pod Autoscaling on CPU or memory do not work. You
  can install [metrics-server](https://github.com/kubernetes-sigs/metrics-server) yourself.
- **Kubernetes Dashboard**: see
  [kubectl Access](/public-cloud/kubernetes/kubectl-access#kubernetes-dashboard) to install it.

## Plan Your Cluster

Before you create a cluster, decide on:

- the region, which you choose in the page header
- the Kubernetes version, from the versions offered in that region
- 1 control plane node, or 3 for high availability, and their plan
- the number of workers and their plan
- an optional SSH key pair for access to the nodes

Consider the capacity your application pods need. You can change the number of workers later. An
account can have up to 10 clusters.

Use [Create Cluster](/public-cloud/kubernetes/create-cluster) for the console steps.

## Operate Your Cluster

Go to **Containers → Kubernetes → Clusters** and select a cluster name to open its page. The page
shows the cluster's state and details. From it you can scale the workers, download the `kubeconfig`
file to connect with `kubectl`, and delete the cluster.

## Next Steps

- [Create a cluster](/public-cloud/kubernetes/create-cluster)
- [Review cluster details](/public-cloud/kubernetes/cluster-overview)
- [Connect with kubectl](/public-cloud/kubernetes/kubectl-access)
