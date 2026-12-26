---
title: Regions
description:
  ZSoftly Cloud Platform regions (YOW and YUL), what each offers, and how to switch region in the
  console.
---

ZCP runs in two Canadian regions.

| Code  | Location | Role                                          | Processors |
| ----- | -------- | --------------------------------------------- | ---------- |
| `YUL` | Montreal | Recommended for all production workloads      | Intel, AMD |
| `YOW` | Ottawa   | Development, testing, and private cloud demos | Intel, AMD |

## Switch Region in the Console

The console works in one region at a time. The **Region** button in the header shows the current
region.

1. Select **Region** in the header.
2. Choose a region in the list. The console shows the resources of that region.

The pages for instances, volumes, object storage and Kubernetes show what your account has in the
selected region. The console creates new instances and volumes in the selected region.

Two items belong to the whole account and do not change with the region:

- Your compute and Kubernetes limits. Container apps and jobs have separate limits in each region.
  See [Profile Setup](/public-cloud/getting-started/profile-setup).
- Your SSH key pairs.

An instance uses networks and volumes in its own region. A volume attaches only to an instance in
the same region.

## Choosing a Region

- **Workload type:** run production and business-critical workloads in YUL. Use YOW for development,
  testing, and private cloud demos.
- **Latency:** pick the region closest to your users.
- **Processor:** both YOW and YUL offer Intel and AMD.
- **Storage:** the **Storage types** tab of the **Storage** page lists the storage types of the
  selected region. Pick any type the console lists.
- **Sizes and prices:** if the console says a plan is not sold in the region, switch to another
  region to order it.
- **Data residency:** both regions are in Canada.

## See Also

- [Quickstart](/public-cloud/getting-started/quickstart)
- [Instance Types](/public-cloud/compute/instance-types)
