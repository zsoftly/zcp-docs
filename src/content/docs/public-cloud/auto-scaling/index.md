---
title: Auto Scaling
---

An auto scaling group keeps a number of instances behind one load balancer rule. ZSoftly Cloud adds
an instance when the scale-up condition holds and removes one when the scale-down condition holds,
always between the minimum and the maximum you set.

Open **Compute**, then **Auto scaling**. If you don't see **Auto scaling**, your role does not allow
it. Ask an account owner.

## Before You Start

You need:

- An isolated network or a VPC tier whose network type offers load balancing with auto scaling.
- A load balancer rule on one of its public IP addresses, with no group on it and no instances
  assigned by hand.

If something is missing, the console says what and links to **Open networks** or **Open Public IPs &
access**.

## Create a Group

Select **Create auto scaling group**, then complete the four steps. Select **Next** after each one.

1. **Load balancer and limits:** choose the **Load balancer rule**, then enter the **Group name**,
   **Minimum instances** and **Maximum instances**.
2. **Instance profile:** choose the **Plan**, the **Image** and, if you want one, an **SSH key
   pair**. Every instance the group starts uses this profile.
3. **Scaling policies:** set one scale-up and one scale-down condition on the same **Metric**. For
   each, choose the **Condition** and the **Threshold**, then the **Duration (seconds)** and the
   **Quiet time (seconds)**. The duration must be at least the **Interval (seconds)**, which sets
   how often ZSoftly Cloud checks the conditions.
4. **Review:** check the summary, then select **Create auto scaling group**.

ZSoftly Cloud creates the group enabled and starts the minimum number of instances about 30 seconds
later. The **Instances** tab of the group refreshes every 5 seconds.

The metrics are average CPU use, average memory use, inbound and outbound traffic per instance, and
average connections per instance.

## Manage a Group

- **Group settings:** you can change the name and the instance limits at any time. To change the
  interval or a policy, select **Disable group** first, then **Enable group** when you are done.
- **Delete group:** a disabled group with no instances is removed, and its load balancer rule stays.
  If the group still has instances, deleting it destroys them. The console lists them before you
  confirm.
