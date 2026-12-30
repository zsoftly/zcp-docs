---
title: Compute
description: Deploy and manage virtual machines in ZCP.
---

Compare [regional availability](/public-cloud/getting-started/regional-service-availability/) for VM
families, images and storage. The account and region selected in the Console determine which plans
you can order.

Compute provides virtual machines for applications, development environments, and workloads that
need dedicated resources. Launch an instance, choose its operating system and instance type, then
connect through SSH, RDP, or the browser console.

ZSoftly Compute is part of the Orbit 62 compute family. See
[Product Names](/public-cloud/getting-started/product-names).

## Where to Find Compute

The console menu has a **Compute** section:

- **Virtual machines**: **Instances**, **Metrics**, and **Affinity groups**. Affinity groups appear
  only for accounts that are offered them.
- **Templates & ISOs**: your own images.

SSH key pairs are under **Security → Access keys → SSH key pairs**.

The console shows one region at a time. Choose the region in the page header before you create or
look for a resource.

## Choose Your Instance

When you launch an instance, you choose:

- A name
- An operating system image or your own image
- An instance type (vCPU and memory)
- A key pair for SSH sign-in
- A network
- A root disk tier and size

See [Create Instance](/public-cloud/compute/create-instance) for every field. See
[Instance Types](/public-cloud/compute/instance-types) to compare plans.

## Operate Your Instance

Open an instance to see its addresses, resource usage, and protection. From its page you can
connect, start, stop, reboot, resize, reinstall, and delete it. See
[Instance Overview](/public-cloud/compute/instance-overview).

## Next Steps

- [Create an instance](/public-cloud/compute/create-instance)
- [Choose an operating system image](/public-cloud/operating-systems)
- [Register templates and ISOs](/public-cloud/compute/templates-and-isos)
- [Connect with SSH](/public-cloud/compute/connect-ssh)
- [Configure instance settings](/public-cloud/compute/settings/networks)
