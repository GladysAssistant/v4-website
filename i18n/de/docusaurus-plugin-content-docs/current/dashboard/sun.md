---
id: sun
title: "Sonne-Widget"
description: "Zeige Sonnenaufgang, Sonnenuntergang, Dämmerung, Sonnenhöchststand und die Position der Sonne über deinem Zuhause im Gladys-Assistant-Dashboard als Horizontkurve."
sidebar_label: Sonne
---

Das Widget „Sonne“ zeigt die Position der Sonne im Verlauf des Tages, für eines deiner Zuhause. Gladys berechnet sie aus Breiten- und Längengrad des Zuhauses: Es sind weder eine Wetter-Integration noch ein Internetdienst nötig.

![Das Sonne-Widget neben dem Wetter-Widget auf einem Dashboard](../../../../../static/img/articles/gladys-4-86-biggest-release/02-weather-sun-widgets-en.png)

Seit Gladys 4.86 zeigt es:

- die Zeiten von „Sonnenaufgang“ und „Sonnenuntergang“, groß;
- eine Kurve der Sonnenhöhe im Tagesverlauf, um den Horizont gezeichnet, mit einer Sonne an der aktuellen Position;
- die Zeiten von „Morgendämmerung“, „Sonnenhöchststand“ und „Abenddämmerung“;
- den aktuellen „Azimut“ und die „Höhe“ der Sonne, in Grad.

Das Widget aktualisiert sich jede Minute.

## Voraussetzungen

Dein Zuhause muss einen Standort haben. Öffne das Zuhause in den Einstellungen und platziere es auf der Karte, damit es Koordinaten hat (siehe das [Wetter-Widget](/de/docs/dashboard/weather), das dasselbe braucht).

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Sonne“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)).

Das Widget hat nur eine Option: „Wähle ein Zuhause aus. Ich werde seine Breiten- und Längengrade verwenden, um die Sonnenposition zu berechnen.“ Wähle dein Zuhause in der Liste und klicke auf „Sichern“.

## Einschränkungen

- Ohne ausgewähltes Zuhause zeigt das Widget „Bitte wähle ein Zuhause in den Widget-Einstellungen aus.“
- Hat das Zuhause keine Koordinaten: „Dieses Zuhause hat keine Koordinaten. Bitte konfiguriere zuerst seinen Standort.“
- Bei einem anderen Fehler: „Beim Abrufen der Sonnendaten ist ein Fehler aufgetreten. Bitte versuche es erneut.“
- In einer Polarregion, wenn die Sonne an einem Tag den Horizont nicht überquert, werden die nicht berechenbaren Zeiten als „--:--“ angezeigt.
