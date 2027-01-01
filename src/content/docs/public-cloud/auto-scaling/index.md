---
title: Auto Scaling
---

Auto-scaling automatically adjusts the number of VM instances in response to real-time demand,
ensuring availability while minimizing costs.

:::caution

Before you begin, you need an existing **[Load Balancer](/public-cloud/load-balancer)** with a
load-balancing rule that has **no instances attached**. An autoscaling group attaches to that rule
to distribute traffic, and user-bound VMs cannot coexist with an autoscale group on the same rule.

:::

### Create an Auto-Scaling Group

- From the left-hand menu, click **Auto-Scaling**.
- Click **Create New**.

![Create an Auto-Scaling Group form](../../../../assets/auto-scaling/auto-scaling-create-an-auto-scaling-group.webp)

### Steps

1. **Project**: select the project.
2. **Location**: select the data center.
3. **Network**: select or create a network.
4. **Load Balancer**: select an existing load balancer.
5. **Rule**: select a load-balancing rule with no instances attached.
6. **Image**: select the OS (Linux or Windows) and version.
7. **Storage Type**: select the storage type (for example, `b2.g1` or `b2.g2`).
8. **VM Autoscale Plan**: select an autoscale plan.
9. **Plan**: select a compute plan.
10. **Server Settings**: add an SSH key and a startup script (both optional).
11. **Affinity Groups**: add the instances to an affinity group (optional).
12. **Capacity Planner**: set **Minimum Instances**, **Maximum Instances**, **Expunge VM Grace
    Period** (seconds), and **Polling Interval** (seconds).
13. **Scale Up Policy**: add at least one. Set a **Name**, **Duration** (seconds), and **Quiet
    Time** (seconds).
14. **Scale Down Policy**: add at least one. Set a **Name**, **Duration** (seconds), and **Quiet
    Time** (seconds).
15. **Name**: enter a unique name.
16. **Create**: select a billing cycle and click **Create**.

## API Workflow

Monitor autoscaling compute resources and active operations via the
[Core v2 Compute API](https://api.zcp.zsoftly.ca/v1/docs#tag/compute) and
[Operations API](https://api.zcp.zsoftly.ca/v1/docs#tag/operations) using a Console Session JWT
(`zcp_pat_*` tokens do not cover Auto Scaling; legacy `zcp-cli` and Terraform target CMP v1 only).

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Check in-progress scaling or provisioning operations
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/operations"
```

## Troubleshooting

- **Load balancer rule cannot be selected**: The target
  [Load Balancer](/public-cloud/load-balancer/) rule must have zero manually attached instances;
  detach user-bound VMs or create a dedicated rule.
- **Scale-out stops before Maximum Instances**: Check your account vCPU, RAM, and instance quotas
  under [Account Activity and Limits](/public-cloud/account/activity-and-limits/).
- **Rapid scale-up/scale-down flapping**: Increase **Duration** and **Quiet Time** on both Scale Up
  and Scale Down policies so transient spikes do not cycle instances unnecessarily.

See also: [Load Balancer](/public-cloud/load-balancer/), [Compute Overview](/public-cloud/compute/),
[Interactive API Explorer: Compute](https://api.zcp.zsoftly.ca/v1/docs#tag/compute).
