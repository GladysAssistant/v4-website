---
id: system-settings
title: "System settings"
description: "The System settings page: Gladys status and updates, clock check, timezone, history retention, database cleaning, DuckDB migration, logs, system messages channel and host reboot."
sidebar_label: System settings
---

The **System** page shows the state of the machine running Gladys and groups the settings that affect the whole instance. Only administrators can open it.

You find it in `Settings / System`.

![The System tab of the settings](../../static/img/docs/en/using-gladys/system-settings/system-settings.webp)

## Status and updates

The top of the page shows the connection to Gladys, the disk usage, the IP address of the host, the uptime, the Gladys version and, when the machine exposes it, the CPU temperature.

In the "Operations" section:

- Gladys checks for new versions by itself. "Check for updates" checks right now.
- When a new version is available, "Update now" starts the update through Watchtower: it only updates the Gladys container, the other containers of the machine are left untouched. Gladys restarts and is unavailable for a few minutes. The "Watchtower messages" show the progress.
- If your container was created from an image pointing to a fixed version, Gladys cannot update itself: the page tells you which image to use to re-create the container. Your data is not stored in the container.
- If Gladys is not connected to Docker, the page says that Gladys must be started with the Docker socket volume (see [Docker installation](/docs/installation/docker)).

The "Containers" section lists the Docker containers of the machine with their status.

## Clock

Gladys relies on the clock of the machine it runs on for scheduled scenes, history and energy. If this clock is wrong, scheduled scenes run at the wrong time and states are saved with a wrong date.

Since Gladys 5.3.3, Gladys compares its clock with the clock of the device you are using. Beyond a 20-second gap, a warning "Gladys's clock is wrong" appears in the menu, with a "Check the clock" button, and the "Clock" card of this page shows the measured gap and the state of the machine's time synchronization. Gladys contacts no outside service for this check.

- If the automatic time synchronization of the machine is turned off, click "Turn on automatic time synchronization": the clock should be corrected within a few minutes.
- If the machine is already synchronized, the clock of the device you are using is probably the wrong one.
- For a container (LXC for example), the clock is the one of the hosting machine: check the time synchronization there.

Once the clock is corrected, restart Gladys so that scheduled scenes are computed again with the right time. Click "Check again" to measure the gap again.

## Time and network

- **Timezone**: used by scheduled scenes.
- **Local address (mDNS)**: Gladys advertises itself on the local network under a name, and the page shows the address where Gladys is reachable. Change the name if several Gladys instances run on your network. Use lowercase letters, digits and hyphens only, up to 63 characters. The change is applied immediately.

## Notifications

- **System messages channel**: Gladys sends its own messages to administrators (Gladys update, backup failure, low batteries, Gladys Plus subscription, weekly AI digest). Choose which messaging channel receives them. They always stay visible in the Gladys conversation, see [Chat](/docs/using-gladys/chat). Available since Gladys 5.2.
- **Battery level alert**: every Saturday at 9:00 am, Gladys sends a message to all administrators if the battery level of a device falls below the threshold you choose, in percent. You can turn the alert on or off.

## History and data

- **Keep Device State History**: how long Gladys keeps the states of your devices: 1 week, 1 month, 3 months, 6 months, 1 year, 2 years, or forever. Older states are deleted. This history feeds the charts, the [Activity](/docs/using-gladys/activity) page and the [CSV export](/docs/using-gladys/devices).
- **Time to expiry of a state**: number of hours after which the state of a sensor is considered "expired" and is no longer displayed on the dashboard.
- **SQLite Database cleaning**: "Start database cleaning" physically removes old deleted data from the SQLite database to free disk space. No data is deleted, but Gladys is unavailable until the cleaning is over.

### Migration to DuckDB

The states of your sensors are stored in a dedicated database, DuckDB, faster for history. Gladys migrates your old data automatically, and does not delete it from SQLite to avoid any loss. The "Migration to DuckDB" card shows the progress with the number of states in SQLite and in DuckDB. "Restart Migration" runs it again, and "Purge SQLite states" deletes the states from SQLite once the migration is done: run a database cleaning afterward to free the disk space. The migration, the cleaning of orphaned states and other long tasks show in [Background jobs](/docs/using-gladys/background-jobs).

## Maintenance

- **Download logs**: downloads a file with the latest logs of the Gladys container (the last 20 MB), useful for a support request. See [Logs](/docs/installation/logs).
- **Reboot / Shutdown host**: reboots or shuts down the machine hosting Gladys. Gladys and all your automations stop until the machine is powered back on after a shutdown. A confirmation is asked first. This is not available on every installation: the buttons are disabled when the host does not allow it.

## Related pages

- [Background jobs](/docs/using-gladys/background-jobs)
- [Backups](/docs/using-gladys/backups)
- [Troubleshooting](/docs/installation/troubleshooting)
