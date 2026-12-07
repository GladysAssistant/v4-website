---
id: ask-ai-action
title: Ask AI
description: "Use the Ask AI action in a Gladys Assistant scene to send a question, with an optional camera image, to the AI and reuse its answer in the next actions."
sidebar_label: Ask AI
---

This action sends a question to the AI of Gladys, and replies to a user with the answer as a message. If you attach a camera image, the AI can see what is on it and even take action accordingly. The answer is also available as a variable for the next actions of the scene.

You can find it in the action picker, in the "Advanced" category, under the name "Ask AI".

## What you need

The action uses the AI provider of your Gladys instance:

- **[Gladys Plus](/docs/plus/intro)** (the default), or
- an **AI provider integration** (since Gladys 5.3), selected in `Integrations / Artificial Intelligence`, in the "AI provider" section. With your own provider, the action works without a Gladys Plus subscription.

See [Artificial Intelligence](/docs/integrations/openai) for the details. If no provider is available, the editor shows an invitation to subscribe to Gladys Plus.

## Fields

- **My question for the AI** (required): the text sent to the AI. You can insert variables: press `{{` in the field, to insert a variable produced by an action placed before this one or by the trigger of the scene.
- **Gladys will respond to** (required): the user who receives the answer. By default, the first user of the list.
- **Send through**: where the answer is delivered. The answer always stays in the Gladys conversation. "All configured services" (the default) also sends it to every messaging service configured by the user, "Gladys conversation only" keeps it in Gladys, or you can pick a single messaging service.
- **Attach a camera image (optional)**: a camera whose latest image is sent along with the question. The AI can analyze it.

## Variable produced

| Variable | Content |
| --- | --- |
| AI answer | The text of the answer of the AI |

Use it in the next actions of the scene, for example in a "Send Message" or a "Talk on a speaker" action, or in a "Condition on variables". See [scene variables](/docs/scenes/variables).

## Example: check the front door camera

1. Trigger: the front door sensor opens.
2. Add an "Ask AI" action with the question "Is there someone at the door? Answer in one short sentence.", and attach the front door camera.
3. Add a "Talk on a speaker" action with the "AI answer" variable as text, to hear the answer in the living room. See [Talk on a speaker](/docs/scenes/play-notification-action).

## Limits

- The scene only hands the AI the question and the image, not the other variables of the scene. Put in the question everything it needs to know, using variables.
- If the request fails (provider unavailable, timeout, no usable answer), the scene stops after the action.
- With Gladys Plus, requests are limited to 3,000 text requests and 500 image requests per month per account. Your usage appears on the Artificial Intelligence integration page.
- With an external AI provider, the provider sees the question and the image. Choose it carefully.
