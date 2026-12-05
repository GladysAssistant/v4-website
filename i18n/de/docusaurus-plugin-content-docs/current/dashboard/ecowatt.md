---
id: ecowatt
title: "Ecowatt-Widget (Frankreich)"
description: "Verfolge den Zustand des französischen Stromnetzes im Gladys-Assistant-Dashboard mit dem Ecowatt-Widget: stündliche Vorhersage für heute und die nächsten Tage, von RTE."
sidebar_label: Ecowatt
---

Das Widget „Ecowatt (Frankreich)“ zeigt den Zustand des französischen Stromnetzes, gemäß den von RTE veröffentlichten Ecowatt-Signalen. Es sagt dir, wann das Netz angespannt ist, damit du deinen Verbrauch verschieben kannst.

Das Widget zeigt zwei Blöcke:

- „Tagesvorhersagen“: die nächsten 8 Stunden, eine Zelle pro Stunde, nach Stufe eingefärbt;
- „Vorhersagen für die nächsten Tage“: eine Zeile pro kommendem Tag, mit seiner Stufe.

Die drei Stufen sind:

| Stufe | Bezeichnung im Widget |
| --- | --- |
| 1 | „Netz in Ordnung“ |
| 2 | „Netzwarnung“ |
| 3 | „Netz kritisch“ |

Die Stundenzellen des ersten Blocks haben die Farbe der Stufe dieser Stunde. Bleiben heute weniger als 8 Stunden, läuft der Streifen mit den Stunden von morgen weiter.

![Das Ecowatt-Widget mit den nächsten Stunden und den nächsten Tagen](../../../../../static/img/docs/de/dashboard/ecowatt/ecowatt-widget.webp)

## Voraussetzungen

Die Signale werden über Gladys Plus abgerufen: Dein Gladys muss mit einem [Gladys-Plus](/de/docs/plus/plans)-Konto verbunden sein. Das Widget betrifft nur Frankreich, da Ecowatt das Signal des französischen Netzes ist.

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Ecowatt (Frankreich)“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)).

Das Widget hat keine Option: Sein Editor zeigt nur eine kurze Beschreibung und einen Link „Mehr erfahren“ zu [monecowatt.fr](https://www.monecowatt.fr/). Klicke auf „Sichern“.

## Einschränkungen

- Können die Signale nicht abgerufen werden, zeigt das Widget „Das Abrufen der RTE API ist fehlgeschlagen. Bitte versuche es erneut.“
- Ohne Gladys Plus sind die Signale nicht verfügbar.

Um automatisch auf den Netzzustand zu reagieren, nutze die Ecowatt-Bedingung in den [Szenen](/de/docs/scenes/ecowatt-condition).
