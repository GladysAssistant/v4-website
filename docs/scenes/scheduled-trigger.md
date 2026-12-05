---
id: scheduled-trigger
title: Scheduled Trigger
description: "Schedule Gladys Assistant scenes to run every month, week, day, at intervals or on a specific day for fully time-based home automation."
sidebar_label: Scheduled Trigger
---

It is common in home automation to want to schedule a scene: every day? Once a day? once a week? Once a month? Every 15 minutes?

Gladys offers a trigger that allows you to schedule the execution of a scene.

There are 6 types of scheduling possible:

- Every month
- Every week
- Everyday
- At intervals
- On a specific day
- Time ranges

Let's run throug the different options available:

## Every month

This trigger allows you to schedule the execution of a scene, every month on a specific day of the month.

This is useful if, for example, you want to run a scene every 1st of the month.

![Scene scheduled every month](../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-month.jpg)

## Every week

This trigger lets you schedule a scene to run on certain days of the week at a specific time.

It is probably the most used trigger because it allows you to set any "daily routine" elements up.

If you want to wake up to a custom scene, every day of the week (Monday-Friday) at 7am, this is what your scene will look like:

![Scene scheduled every week](../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-week.jpg)

## Everyday

This trigger allows you to trigger a scene every day at a specific time.

Useful for all recurring tasks that occur every day of the week.

![Scene scheduled every day](../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-every-day.jpg)

## Interval

This trigger is special. It allows you to program a scene, not by "day" but at a particular interval (ie: every 30 seconds, every 15 minutes, every hour).

Example:

![Scene scheduled at interval](../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-interval.jpg)

## On a specific date

This trigger allows you to schedule your scene on a specific day and at a specific time.

Example: June 4, 2020 at 2:00 p.m.

![Scene scheduled every day](../../static/img/docs/en/scenes/scheduled-trigger/scheduled-trigger-specific-day.jpg)

## Time ranges

Since Gladys 5.3.1, this trigger runs the scene **at the start and at the end of each range** of a weekly planning. A single scene is enough to turn a device on in the morning and off in the evening, instead of two scenes kept in sync by hand.

![The "Time ranges" trigger](../../static/img/articles/gladys-assistant-5-3-1/04-time-ranges-en.webp)

- **Days**: tick the days of the week the planning applies to. At least one day must stay selected. The days are shared by all the ranges of the trigger: for different days (weekdays and weekend), add a second "Time ranges" trigger to the scene.
- **Time ranges**: use "Add a range", then set the "Start" and the "End". The "Duration" is computed for you. A range that ends before it starts crosses midnight and shows "+1d": the days apply to its start, so a range set on Monday from 22:00 to 06:00 runs until Tuesday 06:00.
- **Re-evaluate when Gladys starts**: when checked, the scene also runs once when Gladys starts, with the real state of the planning. After a power cut, your devices go back to the right state.

A range is active from its start included to its end excluded, so two consecutive ranges (10:00 to 12:00, then 12:00 to 14:00) do not leave a gap. Gladys refuses to save the scene if a range is incomplete, if it starts and ends at the same time, or if the trigger has no range at all.

The scene runs at each boundary, but it has to know which one: use the [Time planning condition](/docs/scenes/time-range-condition) in an "If… Then… Else" block. "We are inside a time range" is true at a start, so "Then" turns the device on, and "Else" turns it off at the end.
