---
id: house-view
title: "Hausansicht-Widget"
description: "Zeige eine Illustration deines Zuhauses im Gladys Assistant Dashboard an, mit Live-Werten deiner Geräte genau dort, wo sie hingehören."
sidebar_label: Hausansicht
---

Das Widget „Hausansicht“ zeigt eine Illustration deines Zuhauses mit angehefteten Live-Werten: die Solarerzeugung auf dem Dach, die Temperatur im Wohnzimmer, den Zustand des Garagentors.

![Das Hausansicht-Widget oben im Dashboard](../../../../../static/img/articles/gladys-assistant-5/02-horizon-closeup-en.webp)

Jeder Pin zeigt ein Symbol (abgeleitet vom Typ der Gerätefunktion), eine optionale Beschriftung und den aktuellen Wert. Die Werte aktualisieren sich live, ohne die Seite neu zu laden. Verfügbar seit Gladys 5.0.

## Voraussetzungen

Du musst mindestens ein Gerät mit Gladys verbunden haben, um seine Werte auf dem Bild anzuheften.

## Konfiguration

Öffne das Dashboard, wechsle in den Bearbeitungsmodus und füge das Widget „Hausansicht“ hinzu. Der allgemeine Ablauf der Bearbeitung (Abschnitte, Spalten, Widget-Auswahl) ist auf [der Dashboard-Seite](/de/docs/dashboard/intro) beschrieben.

Das Widget hat diese Optionen:

- **Widget-Name (optional)**: ein Titel über dem Bild. Leer lassen, um keinen Titel anzuzeigen.
- **Illustration auswählen**: wähle eine der mit Gladys gelieferten Illustrationen (drei Häuser und ein Apartment).
- **Oder eigenes Bild hochladen**: verwende stattdessen dein eigenes Bild. Die Formate sind PNG, JPEG und WebP. Schlägt das Hochladen fehl, versuche ein kleineres Bild.
- **Live-Werte auf dem Bild**: sobald ein Bild gewählt ist, wird es im Editor angezeigt:
  - Klicke auf das Bild, um einen Pin zu setzen.
  - Ziehe einen Pin, um ihn zu verschieben, oder wähle ihn aus und nutze die Pfeiltasten (mit Umschalttaste für feinere Schritte).
  - Wähle für jeden Pin die anzuzeigende **Gerätefunktion** und optional eine **Beschriftung** (zum Beispiel „Solar“).
  - Mit dem Papierkorb-Button eines Pins entfernst du ihn.

Klicke auf „Speichern“, um zu übernehmen.

## Grenzen

- Ein Widget fasst höchstens 50 Pins. Danach bittet dich der Editor, einen zu entfernen, bevor du einen neuen setzt.
- Das Widget wird erst angezeigt, wenn eine Illustration oder ein Bild gewählt ist. Bis dahin zeigt es „Wählen Sie eine Illustration in den Widget-Einstellungen.“
