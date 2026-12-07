---
id: send-camera-image-action
title: Send a camera image
description: "Send the current image of a camera with a text to a Gladys user from a scene, for example when a door opens or a motion sensor triggers."
sidebar_label: Send a camera image
---

This action takes a picture with one of your cameras when the scene runs, and sends it to a user together with a text. Typical uses: see who rang the doorbell, get a picture when a motion sensor triggers while you are away.

In the action picker, it is in the "Messages & notifications" category under the name "Send a camera image".

## What you need

- A camera added to Gladys, see the [camera integration](/docs/integrations/camera).
- To receive the image outside the Gladys conversation, a messaging integration configured for the user (Telegram, for example).

## Fields

- **User** (required): the user who receives the message. The first user of the list is selected by default.
- **Camera** (required): the camera to take the image from. The first camera is selected by default.
- **Send through**: where the message is delivered. "All configured services" (the default) sends it to every messaging service configured by the user. "Gladys conversation only" keeps it in the Gladys conversation. You can also pick a single messaging service. The message always stays in the Gladys conversation.
- **Message** (required): the text sent with the image. Type `{{` to insert [variables](/docs/scenes/variables) from the trigger or from the previous actions.

The action does not produce any variable.

## Example

A "Front door opened" scene, triggered by the state change of a door sensor, with a "Send a camera image" action: user "Alice", camera "Entrance", message "The front door was just opened".

## Limits

- The image is the live image of the camera at the moment the action runs: it is not a recording of what happened before.
- For a text message without an image, use [Send a message](/docs/scenes/send-a-message-action).
