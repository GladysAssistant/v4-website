---
id: integration-triggers
title: Triggers provided by integrations
description: "Use the scene triggers added by community integrations in Gladys Assistant: where to find them, how to filter events and how to use the details they pass on."
sidebar_label: Integration triggers
---

Since Gladys 5.1, [community integrations](/docs/integrations/community-integrations) can add their own triggers to the scene editor, for events that are not a device state: an object detected by a camera, a doorbell pressed, a tag scanned…

## Find them in the editor

When you add a trigger to a scene, the picker shows an **Integrations** category. It lists the triggers declared by the integrations you installed. A trigger appears there under the name given by its integration, and its card shows the description written by the integration.

## Filters

A trigger can have fields. They are filters: the scene only runs for events that match them. For example, a "Object detected" trigger can ask for a camera and the object types to react to.

- A field left empty matches any value.
- A field with several choices matches any of the selected choices.
- Required fields cannot be left empty.

The choice of devices in a field comes from the devices of the integration.

## Use the details of the event

Some triggers pass details to the actions of the scene. The card lists them under "Information passed on to the scene actions". To use them in a text field of an action, type `{{` and pick the detail in the list. See [scene variables](/docs/scenes/variables).

For example, a scene triggered by a camera detection can send you a message with the object type and the zone.

## When a trigger cannot run

The card of a trigger shows a warning when it cannot fire:

- The integration is stopped: the trigger runs again when the integration is running.
- The integration is no longer installed: install it again for the trigger to fire.
- The installed version of the integration no longer provides this trigger.

Gladys never removes such a trigger from your scene by itself: you decide whether to delete or keep it.

## Build your own

Developers can declare triggers and actions in their integration, see [Building an external integration](/docs/dev/external-integrations#scene-triggers-and-actions). The actions provided by integrations are described in [Actions provided by integrations](/docs/scenes/integration-actions).
