---
id: actions
title: "Schnellaktionen-Widget"
description: "Füge dem Gladys Assistant Dashboard Schnellaktionen hinzu, um eine Szene zu starten, einen Schalter umzuschalten oder Rollläden mit einem Tipp zu öffnen und zu schließen."
sidebar_label: Schnellaktionen
---

Das Widget „Schnellaktionen“ zeigt eine Reihe kompakter Buttons im Dashboard. Jeder Button macht beim Antippen eine Sache:

- **Szene starten**: Die Szene wird gestartet. Der Button zeigt kurz eine Bestätigung.
- **Gerät steuern**: Ein Schalter wird umgeschaltet (an wird aus, aus wird an), oder ein Rollladen bzw. Vorhang erhält einen Befehl: öffnen, stopp oder schließen.

Ein Button, der ein Gerät steuert, wird hervorgehoben, solange das Gerät eingeschaltet ist (oder der Rollladen im Zustand des Befehls ist), und aktualisiert sich live. Jeder Button zeigt ein Symbol, das aus der Szene oder dem Gerätetyp stammt. Seit Gladys 5.0.

Kann ein Befehl nicht gesendet werden, kehrt der Button zum zuletzt bekannten Zustand zurück und Gladys zeigt den Grund an.

![Ein Schnellaktionen-Widget mit Szenen, Lichtern und einem Rollladen](../../../../../static/img/docs/de/dashboard/actions/actions-widget.webp)

## Voraussetzungen

Du brauchst mindestens eine Szene oder ein Gerät, das ein- und ausgeschaltet werden kann (oder einen Rollladen/Vorhang).

## Konfiguration

Öffne das Dashboard, wechsle in den Bearbeitungsmodus und füge das Widget „Schnellaktionen“ hinzu. Der allgemeine Ablauf der Bearbeitung ist auf [der Dashboard-Seite](/de/docs/dashboard/intro) beschrieben.

Das Widget hat diese Optionen:

- **Widget-Name (optional)**: ein Titel über den Buttons (zum Beispiel „Rollläden“ oder „Lichter“).

Klicke dann für jeden Button auf „Aktion hinzufügen“. Jede Aktion hat:

- **Aktionstyp**: „Szene starten“ oder „Gerät steuern“.
- **Szene** (bei „Szene starten“): die zu startende Szene.
- **Gerätefunktion** (bei „Gerät steuern“): die zu steuernde Funktion. Es werden nur Funktionen angeboten, die Gladys steuern kann: beschreibbare Ein/Aus-Schalter sowie Zustände von Rollläden oder Vorhängen. Sensoren, Thermostate und Dimmer werden nicht angeboten.
- **Befehl** (bei Rollladen oder Vorhang): „Öffnen“, „Stopp“ oder „Schließen“. Füge pro Befehl eine Aktion hinzu, um drei Buttons zu erhalten.
- **Button-Beschriftung (optional)**: der Text des Buttons. Standardmäßig verwendet Gladys den Namen der Szene oder des Geräts.

Mit dem Papierkorb-Button einer Aktion entfernst du sie. Klicke auf „Speichern“, um zu übernehmen.

## Grenzen

Ein Widget fasst höchstens 20 Aktionen. Danach bittet dich der Editor, eine zu entfernen, bevor du eine neue hinzufügst.
