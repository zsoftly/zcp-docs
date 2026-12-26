---
title: Power Management
sidebar_position: 6
---

Start, stop, and reboot an instance, by hand or on a schedule.

## Manual Power Actions

On the instance page:

- **Stop**: shuts down a running instance.
- **Start**: starts a stopped instance.
- **Actions → Reboot**: restarts a running instance.

The same actions are in the menu of each row in **Instances**. To act on several instances, select
them, click **Start**, **Stop**, or **Reboot**, and confirm.

## Scheduled Actions

1. Open the instance and select the **Schedules** tab.
2. Under **Add a schedule**, choose the **Action**: **Start**, **Stop**, **Reboot**, **Force stop**,
   or **Force reboot**. The force actions do not wait for the operating system to shut down.
3. Optionally, enter a **Description**.
4. In **Repeats**, choose **Every day**, **Weekdays (Monday to Friday)**, or **Custom cron
   expression**. Enter the **Time** or the **Cron expression**. A cron expression has five fields:
   minute, hour, day of month, month, and day of week.
5. Enter the **Time zone**, for example `America/Toronto`.
6. Optionally, set **Starts** and **Ends**.
7. Click **Add schedule**.

In the schedule list you can edit, disable, enable, or delete a schedule. To change the action of a
schedule, delete it and add a new one.

![The Schedules tab shows the Add a schedule form above the Schedules list.](../../../../assets/compute/new-console/12-instance-schedules.webp)

## See Also

- [Instance Overview](/public-cloud/compute/instance-overview)
- [Activity Logs](/public-cloud/compute/activity-logs)
- [Backups](/public-cloud/backups-snapshots/backups)
