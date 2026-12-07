---
id: community-integrations
title: "Install and manage community integrations"
description: "Install, update and uninstall community integrations in Gladys Assistant: permissions requested at install, one-click updates, Supervision and Logs tabs."
sidebar_label: Community integrations
keywords:
  - gladys community integrations
  - install external integration
  - update integration
---

Community integrations are published by Gladys users, outside the Gladys core. Each one is a small program packaged as a Docker container, which Gladys runs in an isolated sandbox. The list is in [All integrations](/docs/integrations/), and you manage them from the **Integrations** screen of Gladys. If you want to build one, see the [developer guide](/docs/dev/external-integrations/).

Only an administrator can install, update and uninstall an integration.

## Install an integration

1. Open **Integrations**, find the integration in the catalog (community integrations carry a community badge) and click its card.
2. Read the install screen: it shows everything the integration declares and asks you to approve (see the next section).
3. Click "Install". Gladys pulls the Docker image, starts the container and generates the interface of the integration: its tabs for devices, discovery and configuration. The documentation of the integration is available from the "Documentation" link.

To install an integration that is not in the catalog yet, click the "Install from GitHub" card, paste the "GitHub repository URL" and click "Install". Gladys reads the manifest of the repository and installs it. If the manifest is invalid, the exact errors are listed.

If an integration looks like another instance of one that is already installed, Gladys warns you: two instances may fight over the same cloud account or the same devices.

:::warning

A community integration is not maintained by the Gladys team and is not reviewed. It runs in an isolated container, but it can still access the network: only install integrations you trust. Stars, age and last update of the repository are shown on the install screen.

:::

## Permissions requested at install

The install screen lists what the integration requests. Declared permissions are shown before the install, never after:

- **Additional containers**: some integrations run extra containers (a database, a bridge...). The screen lists their image, their limits and the ports they publish on your machine.
- **Hardware**: access to hardware of your machine, such as Coral accelerators, a GPU or video devices. For each one, the screen shows whether the hardware is "Detected" or "Not detected", and you grant or refuse each access. You can change it later in the "Supervision" tab, with "Save hardware": Gladys recreates the affected containers.
- **Network discovery requests**: the network announcements (mDNS, SSDP...) that Gladys captures on behalf of the integration. It cannot capture anything else.
- **Wake-on-LAN access**: permission to send Wake-on-LAN packets on your local network.
- **Location**: access to the coordinates (latitude and longitude) of the houses configured in Gladys.
- **Internet webhooks (Gladys Plus)**: the integration receives events from the Internet through the Gladys Plus relay. It requires a Gladys Plus subscription and an Open API key, which you enter in the integration.

Depending on the type of integration, the screen also says what it adds to Gladys: dashboard widgets, scene triggers and actions, energy contracts, a weather, calendar or voice provider, a messaging channel.

## Find your installed integrations

In **Integrations**, the "Installed" entry of the menu lists the community integrations installed on your instance, with their status. The status badge only shows on other views when something is worth spotting (error, stopped...).

## Update an integration

Gladys never updates an integration by itself: you decide when. The catalog is rebuilt every hour and cached for up to 30 minutes, so a new version can take up to 1h30 to be offered.

When an update is available:

- a counter appears next to **Integrations** in the header, and a "To update" entry appears in the menu of the catalog;
- the card of the integration shows the installed and the offered version, and an "Update" button. The update runs in place, and the card tells you the result;
- the "Supervision" tab of the integration shows a banner with the offered version.

Each version number links to the changelog of the integration on GitHub.

To update everything in one click, open "To update" and click "Update all". Integrations are updated one after the other: each container restarts on its new version. Keep the catalog open until the end (you can switch views, but leaving the catalog stops the remaining updates). If an update fails, the others continue, and the failed ones are listed so you can open them and read their logs.

If the new version requires a more recent Gladys, the card says "requires Gladys" with the version, and offers no "Update" button: update Gladys first. If an update cannot install the latest version (invalid manifest, image not published yet), Gladys tells you which version was skipped and why.

### Force update

If you know a version is published but it is not offered yet, open the "Supervision" tab and click "Force update". Gladys checks the latest published version, re-pulls the Docker image and recreates the container. It is also useful to unstick a broken container: when no newer version exists, the image of the installed version is pulled again.

## Supervision tab

The "Supervision" tab of an integration (administrators only) shows:

- the status of the container, and the connection status published by the integration;
- the installed version, the Docker image, the repository, and since when the container runs;
- "Start", "Stop" and "Restart" buttons;
- for integrations with additional containers: the state of each one, an "Open" link for each published port, and the "Hardware" section;
- "Update" or "Force update", and "Uninstall".

## Logs tab

Each integration runs in its own container and has its own logs, in the "Logs" tab: click "Refresh" to reload them, and use the "Container" selector to read the logs of an additional container. To send them for help, see [How to download Gladys Assistant logs](/docs/installation/logs/).

## Uninstall an integration

Open the "Supervision" tab, click "Uninstall" and confirm with "Yes, uninstall". The container and the configuration of the integration are removed. The devices it created stay in Gladys until you delete them.

Gladys warns you when uninstalling has other consequences: the calendars created by a calendar integration are deleted, energy contracts priced by the integration are no longer priced (their existing costs are kept), and the assistant switches back to Gladys Plus if the integration was its AI provider.
