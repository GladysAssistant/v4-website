---
id: sessions
title: "Sessions: devices signed in to Gladys"
description: "The Sessions page lists the devices signed in to your Gladys account and your API keys, and lets you revoke one to sign a device out or cut an API key."
sidebar_label: Sessions
---

The **Sessions** page lists everything that is signed in to your Gladys account: the browsers and phones where you signed in, and the API keys created for your user. It is where you cut access you no longer want. Every user sees their own sessions.

You find it in `Settings / Sessions`.

![The list of sessions in the settings](../../static/img/docs/en/using-gladys/sessions/sessions-settings.webp)

## The list

Each line shows:

- the device: a name built from its browser and system, or "Unknown device" when Gladys cannot tell. API keys are named "API Key".
- when it was registered ("Registered: 3 days ago").

On a phone, the list is split in "This device", "Other devices" and "API keys".

## Revoke a session

Click "Revoke" (the trash icon) on a line and confirm.

- For a device, the device is signed out of Gladys. It will have to sign in again.
- For an API key, whatever uses it can no longer reach Gladys: see [HTTP API](/docs/api/rest-api).
- If you revoke the session of the device you are using, you are signed out.

Revoke a session you do not recognize, or when a phone is lost. If you think someone knows your password, change it too: see [Profile](/docs/using-gladys/profile). With Gladys Plus, add [two-factor authentication](/docs/plus/two-factor-authentication).

## Related pages

- [Profile](/docs/using-gladys/profile)
- [Users](/docs/using-gladys/users)
- [HTTP API](/docs/api/rest-api)
