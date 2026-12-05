---
id: thermostat
title: "Thermostat-Widget"
description: "Füge dem Gladys Assistant Dashboard das Thermostat-Widget hinzu, um die Raumtemperatur zu lesen, den Sollwert zu ändern, eine Voreinstellung zu wählen und dem Zeitplan zu folgen."
sidebar_label: Thermostat
---

Das Widget „Thermostat“ zeigt ein mit [der Thermostat-Integration](/de/docs/integrations/thermostat) erstelltes Thermostat an und steuert es. Seit Gladys 5.2.

![Das Thermostat-Widget: Raumtemperatur, Sollwert, aktuelles Zeitfenster und Voreinstellungen](../../../../../static/img/docs/en/configuration/thermostat/thermostat-widget.webp)

## Was das Widget anzeigt

- Die **Raumtemperatur** (und die Luftfeuchtigkeit, wenn das Thermostat einen Feuchtigkeitssensor hat) und den **Sollwert** auf einem Drehregler. Ein Leuchten zeigt, dass das Gerät heizt.
- Ein **Banner**, das sagt, was das Thermostat gerade tut: das aktuelle Zeitfenster seines Zeitplans („Komfort bis 22:30“), „Manueller Modus“ für eine von Hand eingestellte Temperatur oder „Fenster offen — Heizung ausgesetzt“, wenn ein Fenster offen ist.
- Eine Leiste mit **Voreinstellungen** unten: Aus, Frostschutz, Abwesend, Eco, Nacht und Komfort.

## Was du tun kannst

- Den Regler drehen oder **+** und **−** nutzen, um den Sollwert zu ändern. Das ist eine manuelle Änderung, die bis zu dem am Thermostat konfigurierten Ende gilt.
- Eine **Voreinstellung** wählen. Bei einem Thermostat mit Zeitplan gilt die Voreinstellung bis zum nächsten Zeitfenster, danach übernimmt der Zeitplan wieder.
- Den manuellen Modus mit dem Kreuz im Banner oder mit „Zurück zum Zeitplan“ beenden.
- Ist das Thermostat gestoppt („Aus“), startet „Thermostat starten“ es wieder. Eine zwischenzeitlich gewählte Voreinstellung wird beim Neustart angewendet.

Wie Zeitpläne, Voreinstellungen und der manuelle Modus funktionieren, ist auf [der Thermostat-Seite](/de/docs/integrations/thermostat) beschrieben.

## Voraussetzungen

Du musst unter `Integrationen / Thermostat` ein Thermostat erstellt haben, virtuell (Gladys regelt) oder echt (das Gerät regelt selbst).

## Konfiguration

Öffne das Dashboard, wechsle in den Bearbeitungsmodus und füge das Widget „Thermostat“ hinzu. Der allgemeine Ablauf der Bearbeitung ist auf [der Dashboard-Seite](/de/docs/dashboard/intro) beschrieben.

Das Widget hat diese Optionen:

- **Widget-Name (optional)**: der Titel des Widgets. Standardmäßig „Thermostat“.
- **Thermostat-Funktion (Sollwert)**: das anzuzeigende Thermostat (erforderlich). Wähle den Sollwert eines deiner Thermostate: „Wähle die Funktion, die die Zieltemperatur steuert.“

Klicke auf „Speichern“, um zu übernehmen. Wird das Thermostat später gelöscht, zeigt das Widget „Dieses Thermostat existiert nicht mehr. Bearbeite dieses Widget, um ein Thermostat auszuwählen.“

## Heizkörper mit Pilotdraht

Ein Heizkörper mit Pilotdraht hat keinen Temperatur-Sollwert, nur einen Befehl (Komfort, Eco, Frostschutz, Aus...). Regelt sich der Heizkörper selbst, hat das Widget keinen Sollwert zum Drehen:

- der Regler lässt sich nicht drehen und zeigt in der Mitte die Raumtemperatur. Sein Ring nimmt die Farbe des Befehls an, den der Heizkörper trägt;
- ein Banner zeigt den Befehl: „Befehl: Eco“. Solange ein Befehl unterwegs ist, zeigt es „Befehl Eco wird gesendet…“;
- die Voreinstellungen funktionieren weiterhin: Jede sendet den dafür konfigurierten Befehl.

Regelt Gladys den Pilotdraht-Heizkörper anhand eines Raumtemperatursensors, funktioniert der Regler wie gewohnt, und ein Banner zeigt „Heizt“ oder „Bereitschaft: Sollwert erreicht“.

Zur Einrichtung von Pilotdraht-Heizkörpern siehe [die Pilotdraht-Seite](/de/docs/integrations/pilot-wire).
