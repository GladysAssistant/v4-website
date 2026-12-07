---
id: map
title: "Karten und Zonen"
description: "Die Seite Karten zeigt Benutzer, Häuser und Zonen auf einer Karte. Erstelle Zonen, die Szenen auslösen, wenn jemand einen Ort betritt oder verlässt, am PC oder Handy."
sidebar_label: Karten und Zonen
---

Die Seite **Karten** zeigt, wo sich die Personen und Häuser deiner Gladys-Instanz befinden, und lässt dich **Zonen** zeichnen.

Du findest sie im Hauptmenü: `Karten`.

![Die Seite Karten mit zwei Zonen und den Personen darin](../../../../../static/img/docs/de/using-gladys/map/maps-page.webp)

## Was die Karte zeigt

- **Benutzer**: ein rundes Bild an der zuletzt bekannten Position jedes Benutzers. Die Position kommt von einer Integration, die Handys verfolgt, etwa [Owntracks](/de/docs/integrations/owntracks). Ein Benutzer ohne bekannte Position erscheint nicht.
- **Häuser**: eine Markierung an jedem [Haus](/de/docs/using-gladys/houses-and-rooms), das eine Position hat.
- **Zonen**: ein farbiger Kreis mit dem Namen der Zone.

Beim Öffnen wird die Karte so eingestellt, dass alle diese Elemente sichtbar sind.

## Was ist eine Zone?

Eine Zone ist ein Kreis auf der Karte, festgelegt durch einen Mittelpunkt und einen Radius. Gladys nutzt Zonen, um zu erkennen, wann ein Benutzer einen Ort betritt oder verlässt („Arbeit“, „Schule“, „Zuhause“). Auf dieses Ereignis kannst du dann eine Szene auslösen: siehe [Wenn ein Benutzer eine Zone betritt/verlässt](/de/docs/scenes/zone).

## Eine Zone erstellen

1. Klicke auf der Karte auf „Neue Zone erstellen“.
2. Gib einen „Name“ ein. Jede Zone braucht einen eigenen Namen.
3. Klicke auf die Karte, um den Mittelpunkt der Zone zu setzen.
4. Gib den „Radius (in Metern)“ ein: von 10 m bis 50 km.
5. Wähle eine „Farbe“.
6. Klicke auf „Zone erstellen“.

Fehlt ein Feld, sagt dir Gladys das, statt zu speichern.

## Eine Zone bearbeiten oder löschen

Klicke auf der Karte auf eine Zone, um sie zu öffnen. Ändere Name, Position, Radius oder Farbe und klicke dann auf „Zone aktualisieren“. „Zone löschen“ entfernt sie: Die von dieser Zone ausgelösten Szenen laufen nicht mehr, und das lässt sich nicht rückgängig machen.

## Auf dem Handy

Auf einem kleinen Bildschirm füllt die Zonenseite den Bildschirm, mit der Karte über einem Bedienfeld.

- Tippe auf die Karte, um die Zone zu setzen, ziehe den Kreis, um ihn zu verschieben, und ziehe den Griff an seinem Rand, um die Größe zu ändern.
- Zwei Schaltflächen setzen die Zone an deine Position („Zone an meinem Standort platzieren“) oder auf dein Haus („Zone auf mein Haus setzen“). Die Positionsschaltfläche setzt voraus, dass der Browser deinen Standort kennt, was nur über HTTPS funktioniert (zum Beispiel über [Gladys Plus](/de/docs/plus/intro)).
- Das Bedienfeld stellt Name, Farbe und Radius ein (ein Feld, ein Schieberegler sowie Minus- und Plus-Schaltflächen) und zeigt, was zum Speichern noch fehlt.
- Ein Tipp auf den Namen einer Zone auf der Karte öffnet diese Zone.

Die anderen mobilen Bildschirme findest du unter [Gladys auf deinem Handy](/de/docs/installation/phone).

## Verwandte Seiten

- [Wenn ein Benutzer eine Zone betritt/verlässt](/de/docs/scenes/zone)
- [Owntracks](/de/docs/integrations/owntracks)
- [Zuhause und Räume](/de/docs/using-gladys/houses-and-rooms)
