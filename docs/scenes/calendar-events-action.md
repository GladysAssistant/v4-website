---
id: calendar-events-action
title: Get calendar events
description: "Use the Get calendar events action in a Gladys Assistant scene to fetch the events of today, tomorrow or the next hours and reuse them in a message."
sidebar_label: Calendar events
---

This action fetches the events of your shared calendars over a time range, and hands them to the next actions of the scene as variables: a ready-to-use sentence, a detailed list, the number of events and the raw list. It is perfect for a morning announcement on a speaker. It is available since Gladys 4.86.

You can find it in the action picker, in the "Advanced" category, under the name "Get calendar events".

## Fields

- **Look in the following shared calendars**: the calendars to search. Only shared calendars are listed. See [Calendar](/docs/using-gladys/calendar).
- **Get events**: the time range.
  - "Today": from the start to the end of the current day.
  - "Tomorrow": from the start to the end of tomorrow.
  - "In the next X hours": from now, for the number of hours you enter in "Number of hours" (a whole number, at least 1).
- **If no event is found**: "Continue the scene" (the default) or "Stop the scene".

An event is returned if it **starts** inside the range: an event that started before the beginning of the range is not returned. The days are computed in the time zone configured in Gladys.

## Variables produced

| Variable | Content |
| --- | --- |
| Events summary sentence | The events separated by commas, with their start time, for example `Dentist at 2:30 PM, Meeting at 4:00 PM`. Full-day events only show their name. |
| Detailed list of events (one line per event) | One line per event, starting with `- `, with the location in brackets when there is one. |
| Number of events | The number of events found. |
| Raw list of events | The list of events as data (name, location, description, start, end). Not readable in a message: use the other variables to write a message. |

The times in the sentences are written in the language of the user who created the calendar.

See [scene variables](/docs/scenes/variables) to insert them in the next actions.

## Example: announce the day on a speaker every morning

1. Trigger: a time trigger, every weekday at 7:30. See [Scheduled trigger](/docs/scenes/scheduled-trigger).
2. Add a "Get calendar events" action, on your shared calendar, for "Today", with "If no event is found" set to "Stop the scene".
3. Add a "Talk on a speaker" action with a text such as "You have" + the "Number of events" variable + "events today:" + the "Events summary sentence" variable. Press `{{` in the text field to insert the variables. See [Talk on a speaker](/docs/scenes/play-notification-action).

You can also use this action as a condition in a ["Condition: If...then...else..."](/docs/scenes/if-then-else-action) block: with "Stop the scene" selected, the "Else..." branch runs when there is no event.

## Limits

- Only the **shared** calendars are available in the list.
- Events that started before the range (for example a meeting already running) are not returned. To test whether an event is running right now, see [Condition on calendar events](/docs/scenes/calendar-event-is-running-condition).
- "Stop the scene" with no event stops the whole scene (outside of an "If... Then... Else..." block).
