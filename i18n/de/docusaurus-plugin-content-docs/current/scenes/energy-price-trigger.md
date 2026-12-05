---
id: energy-price-trigger
title: Auslöser „Strompreis geändert“
description: "Starte eine Gladys-Assistant-Szene, wenn sich der kWh-Preis oder die Tarifstufe eines Stromzählers ändert, zum Beispiel zu Beginn von Hoch- oder Niedertarif."
sidebar_label: Strompreis geändert
---

Der Auslöser „Strompreis geändert“ startet eine Szene, wenn sich der aktuelle kWh-Preis (oder die Tarifstufe, etwa Hoch- oder Niedertarif) eines Stromzählers ändert.

Er eignet sich, um ein großes Gerät zu starten, wenn der Preis fällt, oder um nicht notwendige Verbraucher abzuschalten, wenn er steigt.

Du findest ihn in der Kategorie „Energie“ der Auslöser-Auswahl.

## Voraussetzungen

Dein Stromzähler und sein Energievertrag müssen im [Energiemonitoring](/de/docs/integrations/energy-monitoring) eingerichtet sein. Gladys verfolgt den Preis des Vertrags, der auf dem Zähler aktiv ist.

## Einstellungen

- **Stromzähler**: der zu überwachende Zähler. Wähle „Jeder Zähler“, damit die Szene für einen beliebigen deiner Zähler läuft.

Der Auslöser folgt dem aktiven Vertrag des Zählers: Ändert sich dein Tarif, funktioniert die Szene ohne Anpassung weiter.

## Wann läuft die Szene?

Gladys vergleicht den aktuellen Preis und die Tarifstufe jedes Zählers mit den zuletzt gesehenen Werten. Die Szene läuft, wenn sich einer davon unterscheidet.

- Die Prüfung läuft alle 30 Minuten und zu den Viertelstunden für Verträge, deren Tarif zu diesen Zeiten wechselt.
- Der erste für einen Zähler gesehene Wert wird nur gespeichert. Ein Neustart von Gladys führt die Szene nie aus.

Siehe auch die [Bedingung zum Strompreis](/de/docs/scenes/energy-price-condition), um den Preis mitten in einer Szene zu prüfen, und das [Strompreis-Widget](/de/docs/dashboard/energy-price).
