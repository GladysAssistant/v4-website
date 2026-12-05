---
id: weather-alert-trigger
title: Auslöser für Wetterwarnungen
description: "Starte eine Gladys-Assistant-Szene, wenn für dein Zuhause eine Wetterwarnung ausgelöst wird oder endet: Wind, Regen, Gewitter, Hitzewelle, mit Mindestschwere."
sidebar_label: Wetterwarnung
---

Zwei Auslöser lassen eine Szene auf Wetterwarnungen (Gewitter, Starkwind, Hitzewelle …) für dein Zuhause reagieren:

- **Wetterwarnung ausgelöst**: wenn eine Wetterwarnung beginnt oder sich verschärft.
- **Wetterwarnung beendet**: wenn eine Wetterwarnung endet.

Du findest sie in der Kategorie „Wetter“ der Auslöser-Auswahl.

## Voraussetzungen

- Eine installierte und konfigurierte Wetter-Integration, die Warnungen liefert. Siehe das [Wetter-Widget](/de/docs/dashboard/weather).
- Dein Haus braucht einen Standort (Breiten- und Längengrad). Gladys prüft nur die Warnungen von Häusern, die einen haben.

## Einstellungen

- **Haus**: das Haus, dessen Wetterwarnungen du verfolgen willst.
- **Warnungstyp**: „Alle Warnungstypen“ oder einer der folgenden: „Starker Wind“, „Starkregen“, „Hochwasser“, „Gewitter“, „Schnee und Glätte“, „Hitzewelle“, „Extreme Kälte“, „Lawinen“, „Sturmflut“, „Nebel“.
- **Minimale Schwere**: Die Szene läuft nur für Warnungen, die mindestens so schwer sind wie diese Stufe: „Gering (blau)“, „Mäßig (gelb)“, „Schwer (orange)“ oder „Extrem (rot)“. Standard ist „Gering (blau)“, also passen alle Warnungen.

## Wann läuft die Szene?

Gladys prüft das Wetter deiner Häuser alle 30 Minuten oder sobald die Wetter-Integration eine Änderung meldet.

- „Wetterwarnung ausgelöst“ läuft, wenn eine neue Warnung erscheint oder eine bestehende Warnung schwerer wird.
- „Wetterwarnung beendet“ läuft, wenn eine Warnung nicht mehr im Wetter enthalten ist.
- Wird eine Warnung nur weniger schwer, ohne zu verschwinden, läuft nichts.

Gut zu wissen:

- Die erste Prüfung nach dem Start von Gladys merkt sich nur die aktuellen Warnungen. Startet Gladys während einer laufenden Warnung neu, wird die Szene nicht erneut ausgeführt.
- Ist keine Wetter-Integration verfügbar oder ist sie ausgefallen, läuft nichts und der vorherige Stand bleibt erhalten.
- Gladys fragt das Wetter für Warnungen nur ab, wenn mindestens eine aktive Szene einen dieser Auslöser verwendet.

## Beispiel

Um die Rollläden herunterzufahren, wenn eine schwere Windwarnung beginnt, erstelle eine Szene mit dem Auslöser „Wetterwarnung ausgelöst“, wähle dein Haus, „Starker Wind“ und „Schwer (orange)“ und füge dann die Aktionen hinzu, die die Rollläden schließen. Eine zweite Szene mit dem Auslöser „Wetterwarnung beendet“ kann sie wieder öffnen.
