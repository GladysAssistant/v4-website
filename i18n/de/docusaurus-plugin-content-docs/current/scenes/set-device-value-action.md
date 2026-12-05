---
id: set-device-value-action
title: Gerätewert setzen
description: "Steuere jedes Gerät aus einer Gladys-Assistant-Szene: Sende einen festen Wert, eine Auswahl aus einer Liste, eine Farbe, einen Text oder einen berechneten Wert."
sidebar_label: Gerätewert setzen
---

Diese Aktion sendet einen Befehl an jedes steuerbare Gerät: einen Dimmer auf 40 % stellen, ein Thermostat auf 21 °C, einen Rollladen schließen, den Modus einer Klimaanlage wählen, einen Text auf einem Bildschirm anzeigen. In der Aktionsauswahl findest du sie in der Kategorie „Geräte & Lichter“ unter dem Namen „Gerätewert setzen“.

## Felder

- **Gerät** (Pflichtfeld): die Gerätefunktion, die gesteuert wird. Schreibgeschützte Funktionen (Sensoren) werden nicht angeboten.
- Tab **Einfach** oder **Berechnet**: wie der Wert angegeben wird. Beide Tabs sind bei einer Textfunktion ausgeblendet, die immer freien Text erhält.

### Einfacher Wert

Das Bedienelement hängt von der gewählten Funktion ab:

- ein Schalter für Ein/Aus-Funktionen (binärer Schalter, Boost eines Warmwasserspeichers usw.);
- eine Farbauswahl für die Farbe einer Lampe;
- Tasten für den Zustand eines Rollladens oder Vorhangs;
- eine eigene Liste für den Pilotdraht-Modus einer Heizung, den Modus eines Warmwasserspeichers sowie Modus und Einstellungen eines Ventilators;
- eine Liste benannter Werte für Funktionen mit bekannter Wertemenge (Schlosszustand, Modus eines Saugroboters, Sirenenmodus ...). Über den Link „Eigenen Wert eingeben“ kannst du einen anderen Wert tippen, und „Aus der Werteliste auswählen“ bringt die Liste zurück;
- sonst ein Feld für den Wert mit seiner Einheit und ein Schieberegler zwischen Minimum und Maximum der Funktion (Helligkeit, Temperatur, Lautstärke ...).

### Berechneter Wert

Gib statt eines festen Werts eine Berechnung auf Basis von [Szenenvariablen](/de/docs/scenes/variables) ein. Mit `{{` fügst du eine Variable ein, zum Beispiel die Temperatur, die eine Aktion „Gerätewert abrufen“ gelesen hat. Du kannst Operatoren und Funktionen verwenden: siehe [Verfügbare mathematische Funktionen](/de/docs/scenes/math-functions).

### Text

Gib bei einer Textfunktion (eine Meldung auf einem Fernseher, ein virtueller Textsensor ...) den Text ein und füge mit `{{` Variablen ein. Es wird nichts berechnet.

## Was passiert, wenn die Szene läuft

Der Wert wird an das Gerät gesendet. Ein berechneter Wert muss eine endliche Zahl ergeben: Kann die Formel nicht ausgewertet werden oder ergibt sie keine Zahl, wird die Szene abgebrochen, statt mit dem alten Wert weiterzumachen. Eine Textfunktion darf nicht leer sein, sonst wird die Szene ebenfalls abgebrochen.

Die Aktion erzeugt keine Variable.

## Beispiel

Die Helligkeit einer Wohnzimmerlampe aus dem Wert eines Sensors setzen:

1. Füge eine Aktion „Gerätewert abrufen“ für einen Helligkeitssensor hinzu.
2. Füge eine Aktion „Gerätewert setzen“ für die Helligkeit der Lampe hinzu, im Tab „Berechnet“, und gib den Wert des Sensors ein, zum Beispiel `round({{0.0.last_value}} / 2)`. Tippe `{{` in das Feld, um die genaue Variable auszuwählen.

## Grenzen

- Eine Aktion steuert eine einzelne Funktion. Um mehrere Lampen oder Steckdosen gleichzeitig zu steuern, siehe [Licht in einer Szene ein-/ausschalten](/de/docs/scenes/turn-on-off-the-lights-action) und [Funksteckdosen in einer Szene ein-/ausschalten](/de/docs/scenes/turn-on-off-the-switches-action).
- Um zu ändern, welchem Wochenzeitplan ein Thermostat folgt, nutze [Zeitplan der Thermostate ändern](/de/docs/scenes/thermostat-schedule-action).
