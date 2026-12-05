---
id: set-variable-action
title: Set a variable
description: "Use the Set a variable action in a Gladys Assistant scene to store a text or a calculated value and reuse it in the following actions."
sidebar_label: Set a variable
---

This action defines a variable, that you can then reuse in the next actions of the scene. It is useful to compute a value once and use it in several places, or to give a readable name to a value. It is available since Gladys 4.86.

You can find it in the action picker, in the "Advanced" category, under the name "Set a variable".

## Fields

- **Variable name**: the name under which the variable appears in the variable picker of the next actions (for example "waiting time"). If you leave it empty, the variable is called "Variable".
- **Value type**: "Text" or "Computed". Switching from one to the other clears the value of the other type.
  - **Text**: the value is a text. It can contain other variables: press `{{` to insert one, coming from an action placed before this one or from the trigger of the scene. If the text is a plain number (for example `123`), it is stored as a number, so it can be compared with other numbers in a "Condition on variables".
  - **Computed**: the value is the result of a calculation, for example `2 * 3`. You can insert variables in it and use the [math functions](/docs/scenes/math-functions).

## Variable produced

The action produces one variable, named as you chose. Use it in the next actions of the scene, in the same way as any other variable: see [scene variables](/docs/scenes/variables).

## Example: a waiting time computed once

You want to wait 5 minutes before turning off a light, and to say it in the message sent to your phone.

1. Add a "Set a variable" action, named "waiting time", of type "Computed", with the value `5 * 60` (seconds).
2. Add a "Wait" action with a calculated duration, and insert the "waiting time" variable.
3. Add a "Send Message" action whose text contains the "waiting time" variable.
4. Add a "Turn Off the Lights" action.

To change the delay later, you only modify the first action.

## Limits

- A "Computed" value must give a number. If the calculation fails or does not return a number, the scene stops with an error.
- A text that cannot be rendered also stops the scene.
- The variable only exists during the run of the scene, for the actions that come after the "Set a variable" action. It is not stored between two runs.
