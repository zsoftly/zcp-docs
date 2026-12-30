---
title: Regions
description: ZSoftly Cloud Platform regions (YOW and YUL) and what each offers.
---

ZCP runs in two Canadian regions. You pick a region when you create a resource (instance, network,
volume, cluster). Resources are region-scoped: a VM uses networks and volumes in the same region.

| Location | Region code | Core catalogue code | Legacy CLI, API and Terraform slug |
| -------- | ----------- | ------------------- | ---------------------------------- |
| Montréal | `YUL`       | `YUL1`              | `yul-1`                            |
| Ottawa   | `YOW`       | `YOW1`              | `yow-1`                            |

See [Regional Service Availability](/public-cloud/getting-started/regional-service-availability/) to
compare new deployments in the two cities. Check the plans and options in the Console for your
account. To list slugs for the legacy CLI, run `zcp region list`.

Published compute plan names encode the region (`1` = YOW, `2` = YUL). See
[Plan Names](/public-cloud/compute/plan-names) for the naming scheme and
[Instance Types](/public-cloud/compute/instance-types) for the specs and storage tiers available in
each region.

## Choosing a region

- **Workload type:** choose a region that offers the services, plans and recovery options your
  workload requires. Managed services and local storage have different regional options.
- **Latency:** pick the region closest to your users.
- **Processor:** check the processor listed on the plan you select.
- **Storage:** check the default root disk tier and the other tiers offered for your plan and
  region. See [Instance Types](/public-cloud/compute/instance-types#storage-tiers).
- **Data residency:** both regions are in Canada.

## See also

- [Create an Instance](/public-cloud/compute/create-instance)
- [Instance Types](/public-cloud/compute/instance-types)
