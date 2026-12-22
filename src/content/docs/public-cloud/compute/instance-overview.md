---
title: Instance Overview
sidebar_position: 2
---

The instance page shows the state, addresses, resource usage, and protection of one virtual machine,
with its actions.

## The Instances List

Go to **Compute → Virtual machines → Instances**. The top of the page counts the instances in the
current region: **Total instances**, **Running**, **Stopped**, and **Failed**. The table lists the
instances. You can search, filter by status, network, and image, and sort.

Each row has **Connect** and a menu of other actions. To act on several instances, select them and
use **Start**, **Stop**, or **Reboot**. The console asks you to confirm.

Click an instance name to open its page.

![The Virtual machines page shows the instance counts, the search and filters, and one running instance with its Connect button.](../../../../assets/compute/new-console/04-instance-list.webp)

## Header and Actions

The header shows the name, status, plan, image, and region.

- **Connect**: opens the browser console. The instance must be running.
- **Start** or **Stop**.
- **Actions**: **Reboot**, **Resize**, **Rename**, **Reset password** (only for images that support
  passwords), **Reinstall**, **Attach ISO** or **Detach ISO**, **Create snapshot**, **Create
  backup**, and **Delete**.

An action that cannot run now is disabled and says why.

## Tabs

| Tab       | What it holds                                                        |
| --------- | -------------------------------------------------------------------- |
| Overview  | Resources, instance information, connection, utilization, protection |
| Network   | Network interfaces, secondary IPs, names and addresses               |
| Storage   | Attached disks with type, size, and state                            |
| Backups   | Backups of this instance                                             |
| Snapshots | VM snapshots of this instance                                        |
| Affinity  | Affinity groups of this instance                                     |
| Settings  | Resize, ISO, name, high availability, user data, reinstall, resets   |
| Schedules | Timed start, stop, and reboot                                        |
| Activity  | History of actions                                                   |
| Metrics   | Usage over 1 hour, 6 hours, 24 hours, or 7 days                      |

![The Overview tab shows Instance information, Connection information, Resource utilization, Protection, and Billing and usage.](../../../../assets/compute/new-console/05-instance-overview.webp)

The **Settings** tab shows the instance's tags. The console cannot add or edit tags yet.

## High Availability

In **Settings → High availability**, tick **Restart this instance on another host if its host
fails** and click **Save high availability**. The change is accepted only if the instance type
offers high availability.

![The Settings tab shows the ISO, Name, High availability, User data, Reinstall from an image, Reset password, Reset SSH key, and Tags panels.](../../../../assets/compute/new-console/13-instance-settings.webp)

## Delete an Instance

1. Open the instance, click **Actions**, then **Delete**. The **Destroy instance** panel opens.
2. Choose a **Reason for destroying**. **Other** also requires **Tell us more**.
3. Choose **When to destroy**: **Immediately**, or **At the end of the billing period**.
4. Check the data volumes. They are kept unless you tick them. Tick each data volume you want to
   delete with the instance.
5. With **Immediately**, you can also tick an isolated network to delete it.
6. Type the instance name to confirm.
7. Click **Destroy this instance** or **Schedule the destroy**.

:::danger

A destroyed instance and its root disk cannot be recovered. A volume you keep continues to be billed
at the storage rate.

:::

To cancel a scheduled destroy, click **Cancel scheduled destroy** on the instance page. Billing
continues until the instance is removed. A billing administrator cannot destroy instances.

## See Also

- [Create Instance](/public-cloud/compute/create-instance)
- [Power Management](/public-cloud/compute/power-management)
- [Console Access](/public-cloud/compute/console-access)
- [Activity Logs](/public-cloud/compute/activity-logs)
