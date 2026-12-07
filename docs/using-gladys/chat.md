---
id: chat
title: "Chat with Gladys"
description: "Talk to Gladys in natural language from the Chat page: send a message, pick the AI model, dictate with your voice and follow what the AI is doing."
sidebar_label: Chat
---

The **Chat** page is where you talk to Gladys in writing. You ask for something in your own words ("turn off the lights in the living room", "what is the temperature in the bedroom?") and Gladys answers. See the [AI page](/docs/integrations/openai) for what the AI can do.

You find it in the main menu: `Chat`.

![The Chat page, with a conversation with Gladys](../../static/img/docs/en/using-gladys/chat/chat-page.webp)

## Before you start

The chat needs an AI to answer. Two options:

- [Gladys Plus](/docs/plus/intro), on the [Plus plan](/docs/plus/plans): the AI is included.
- An external AI provider, selected in the AI integration (see the [AI page](/docs/integrations/openai)).

Without either, the Chat page shows a short presentation of Gladys Plus instead of the conversation.

## Send a message

Type your message in the field at the bottom, then press Enter or click the send button. Press Shift + Enter to add a line break. The field grows with your text, up to about 11 lines.

The send button stays disabled while the field is empty. While a message is being sent, "Sending..." is displayed.

When the AI uses a tool to answer (for example to read a device or create a scene), a small card appears in the conversation with the tool name and a status, "Used" or "Error". Click "Show details" to see the details, "Hide details" to fold them.

## "Gladys is thinking" indicator

While the AI works on an answer, Gladys' avatar spins under the last message and a short phrase changes every few seconds ("Thinking…", "Pondering…"). After a few seconds, an elapsed-time counter appears. A long answer, with several tool calls or a scene to create, never looks like a frozen chat. The indicator also shows up when a scene asks the AI a question (see the [Ask AI action](/docs/scenes/ask-ai-action)).

## Choose the AI model

With the Plus plan of Gladys Plus and no external AI provider, an "AI model" selector appears above the message field.

- "Auto" lets Gladys pick the model. This is the default.
- Each other model is listed with a price level: "€ cheap · €€ mid · €€€ premium".

The choice applies to the messages you send from this page, and goes back to "Auto" when you reload it. With an external AI provider, the selector is hidden: the provider uses its own model.

## Dictate a message

With Gladys Plus configured on the Plus plan, and a browser that can record from the microphone, a microphone button appears in the message field.

1. Click the button ("Dictate a message") and speak. Gladys records until you stop speaking.
2. Click the button again ("Stop dictation") to end the recording yourself, or cancel it ("Cancel dictation").
3. The transcription is added to the field. It is not sent automatically: read it, fix it if needed, then send.

The field is read-only during the dictation. If something goes wrong, an error message tells you why (microphone denied, no microphone, no voice detected, Gladys Plus not connected or suspended).

Your browser asks for microphone access the first time. Voice recording only works on a secure connection (HTTPS or localhost): [Gladys Plus](/docs/plus/intro) gives you one.

## Related pages

- [AI](/docs/integrations/openai)
- [Voice assistant widget](/docs/dashboard/voice-assistant)
- [Activity](/docs/using-gladys/activity)
