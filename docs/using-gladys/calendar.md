---
id: calendar
title: "Calendar"
description: "The Calendar page shows the events of the calendars connected to Gladys in month, week, day or agenda view. Learn how calendars get into Gladys and how to use them."
sidebar_label: Calendar
---

The **Calendar** page shows the events of your calendars (family agenda, school holidays, garbage collection...) in Gladys. Scenes can then react to these events.

You find it in the main menu: `Calendar`.

![The Calendar page, in the week view](../../static/img/docs/en/using-gladys/calendar/calendar-page.webp)

## Connect a calendar

Gladys does not hold calendars by itself: they come from integrations of the "calendar" type, such as the [CalDAV integration](/docs/integrations/external/caldav) (Google, iCloud, Nextcloud, Fastmail...) or an ICS feed. To see your events:

1. Install a calendar integration from the integration catalog (see [Community integrations](/docs/integrations/community-integrations)).
2. Open it and enable it for your account in its "My calendars" section.

Each user enables their own account. Another member of the household can also share one of their calendars: it then shows up on your page.

Until a calendar is connected, a "No calendar connected yet" notice at the top of the page explains the next step, with a link to the calendar integrations already installed, or to the catalog for administrators. A user who is not an administrator is told to ask one to install an integration.

## Browse your events

- Switch between "Month", "Week", "Day" and "Agenda" with the buttons at the top. Gladys remembers the last view you used.
- Use "Previous", "Next" and "Today" to move in time.
- Each event takes the color of its calendar. In the month view, click "+N more" to see every event of a busy day.
- The page refreshes by itself when a calendar is synchronized.

The Calendar page is a view only: events are created and edited in the calendar service itself (Google Calendar, Nextcloud...) and then synchronized.

## Use calendar events in scenes

- [Trigger a scene when a calendar event is coming](/docs/scenes/calendar-event-is-coming-trigger)
- [Condition in a scene on calendar event](/docs/scenes/calendar-event-is-running-condition)
- [Calendar events action](/docs/scenes/calendar-events-action)
