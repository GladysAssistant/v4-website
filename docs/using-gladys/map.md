---
id: map
title: "Map and zones"
description: "The Maps page shows your users, houses and zones on a map. Create zones to trigger scenes when someone enters or leaves a place, on desktop or phone."
sidebar_label: Map and zones
---

The **Maps** page shows where the people and the houses of your Gladys instance are, and lets you draw **zones**.

You find it in the main menu: `Maps`.

![The Maps page, with two zones and the people in them](../../static/img/docs/en/using-gladys/map/maps-page.webp)

## What the map shows

- **Users**: a round picture at the last position known for each user. The position comes from an integration that tracks phones, such as [Owntracks](/docs/integrations/owntracks). A user with no known position does not appear.
- **Houses**: a pin on each [house](/docs/using-gladys/houses-and-rooms) that has a position.
- **Zones**: a colored circle with the zone name.

On opening, the map zooms to fit all these elements.

## What is a zone?

A zone is a circle on the map, defined by a center and a radius. Gladys uses zones to know when a user enters or leaves a place ("Work", "School", "Home"). You can then trigger a scene on this event: see [When a user enters/leaves a zone](/docs/scenes/zone).

## Create a zone

1. On the map, click "Create new zone".
2. Enter a "Name". Each zone needs its own name.
3. Click on the map to place the center of the zone.
4. Enter the "Radius (in meter)": from 10 m to 50 km.
5. Pick a "Color".
6. Click "Create zone".

If a field is missing, Gladys tells you instead of saving.

## Edit or delete a zone

Click a zone on the map to open it. Change its name, position, radius or color, then click "Update zone". "Delete zone" removes it: the scenes triggered by this zone will no longer run, and this cannot be undone.

## On a phone

On a small screen, the zone page fills the screen with the map above a panel.

- Tap the map to place the zone, drag the circle to move it, drag the handle on its edge to resize it.
- Two buttons place the zone at your position ("Place the zone at my position") or on your house ("Place the zone at my house"). The position button needs the browser to know your location, which only works over HTTPS (for example through [Gladys Plus](/docs/plus/intro)).
- The panel sets the name, the color, and the radius (a field, a slider, and minus and plus buttons), and tells you what is still missing to save.
- Tapping a zone name on the map opens that zone.

See [Gladys on your phone](/docs/installation/phone) for the other mobile screens.

## Related pages

- [When a user enters/leaves a zone](/docs/scenes/zone)
- [Owntracks](/docs/integrations/owntracks)
- [Houses and rooms](/docs/using-gladys/houses-and-rooms)
