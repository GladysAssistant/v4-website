---
id: integration-actions
title: Actions provided by integrations
description: "Use the scene actions that community integrations add to Gladys Assistant: where to find them, how their fields work, how to read their results, and what happens when an integration is removed."
sidebar_label: Integration actions
---

Community integrations can add their own actions to the scene editor, for example "Take a snapshot" for a camera integration or "Clean these rooms" for a vacuum cleaner. They work like the built-in actions, and are available since Gladys 5.1.

## Where to find them

In the action picker, the actions provided by installed integrations are listed in an "Integrations" category, next to the built-in categories. The category is only shown when at least one installed integration provides an action. It is not offered inside the conditions of an "If... Then... Else" block or of a loop, which only accept built-in conditions.

To get more actions, install an integration from the [community integrations catalog](/docs/integrations/community-integrations). For the triggers they provide, see [Triggers provided by integrations](/docs/scenes/integration-triggers).

## Fields

The fields are declared by the integration, so they differ from one action to another. They are shown with the labels and the help texts of the integration, in your language when it is translated. Required fields are marked with a star.

- **Text fields** accept [variables](/docs/scenes/variables): type `{{` to insert the information of the trigger or the results of the previous actions.
- **Choice lists** can offer the devices of the integration or the houses of Gladys.
- Numbers, switches and other choices work like in the settings of an integration.

If a required field is left empty, the scene cannot be saved: Gladys names the field and the action.

## Results

Some actions return values. They are listed under the action as "Results available to the following steps", and you can use them in the next actions like any other [variable](/docs/scenes/variables): type `{{` and pick them. If the action runs again in the same scene (in a loop, for example), its results are replaced, never merged.

## What happens when the scene runs

Gladys sends the action, with the values of its fields, to the integration, and waits for its answer. If the integration does not answer in time or reports a failure, only this action fails.

## If the integration is removed or stopped

The scene keeps the action, but:

- integration not installed any more: the action is flagged "This action is provided by an integration that is no longer installed. It will fail until the integration is installed again.";
- integration stopped: "The integration is stopped: this action will fail until it runs.";
- the installed version no longer provides the action: "This action is no longer declared by the installed version of the integration. It will fail when the scene runs."

In all three cases, the action fails when the scene runs. Reinstall or start the integration, or replace the action.

## Limits

- Fields and results depend on the integration: read its page for the details.
- Results are simple values (an identifier, a number, a short text), never an image or a file.
