---
id: background-jobs
title: "Background tasks"
description: "The Tasks page lists what Gladys runs in the background (backups, data cleaning, migrations, energy calculations) with its status, progress and errors, to debug what happened."
sidebar_label: Background jobs
---

The **Background tasks** page lists what Gladys runs by itself in the background: backups, database cleaning, device migrations, energy cost calculations... It is a bit more technical than the rest of Gladys. Come here when something looks wrong and you want to know what happened.

You find it in `Settings / Tasks`. Only administrators can open it.

![The background tasks in the settings](../../static/img/docs/en/using-gladys/background-jobs/background-tasks-settings.webp)

## The list

Tasks are listed with the most recent first, 15 at a time: use "Previous" and "Next" to browse. Each line shows:

- the "Type" of the task, for example "Gladys Plus backup", "Database cleaning", "DuckDB migration", "Device migration", "Cleaning old device states", "Enedis data synchronization" or "AI weekly digest";
- details when the task has some: the device concerned, the number of states moved or deleted, the duration, the current step of a migration;
- the "Status": a green "Success", a red "Failure", or the progress in percent while the task is running.

A failed task shows its error message. A task purged with the message "Gladys Assistant restarted while this job was still running" did not necessarily fail: it was interrupted by a restart, which is normal.

## What you will see here

- **Gladys Plus backups**: one task per attempt, with the error of a failed backup. See [Backups](/docs/using-gladys/backups).
- **Cleaning and aggregation of device states**: the hourly, daily and monthly aggregation of sensors, the purge of states older than the retention you set in [System settings](/docs/using-gladys/system-settings), and the cleaning of orphaned states.
- **Database tasks**: the SQLite cleaning, the DuckDB migration and the purge of SQLite states, started from [System settings](/docs/using-gladys/system-settings).
- **Device migration**: the progress of a [device migration](/docs/using-gladys/devices), step by step ("Moving state history…", "Rewriting scenes…", "Deleting the old device…"). If your connection drops during a migration, it keeps running: follow it here.
- **Energy**: the calculation of energy cost, consumption and production.
- **Integrations**: for example the Zigbee2MQTT and Matter backups, the Zigbee2MQTT installation, or the Enedis synchronization.

## Related pages

- [System settings](/docs/using-gladys/system-settings)
- [Backups](/docs/using-gladys/backups)
- [Devices](/docs/using-gladys/devices)
