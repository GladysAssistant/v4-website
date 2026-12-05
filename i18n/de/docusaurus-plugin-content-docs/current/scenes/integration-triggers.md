---
id: integration-triggers
title: Auslöser von Integrationen
description: "Nutze die Szenen-Auslöser, die Community-Integrationen in Gladys Assistant hinzufügen: wo du sie findest, wie du Ereignisse filterst und deren Details verwendest."
sidebar_label: Integrations-Auslöser
---

Seit Gladys 5.1 können [Community-Integrationen](/de/docs/integrations/community-integrations) dem Szenen-Editor eigene Auslöser hinzufügen, für Ereignisse, die kein Gerätestatus sind: ein von einer Kamera erkanntes Objekt, eine gedrückte Türklingel, ein gescanntes Tag …

## Im Editor finden

Wenn du einer Szene einen Auslöser hinzufügst, zeigt die Auswahl eine Kategorie **Integrationen**. Sie listet die Auslöser auf, die von den installierten Integrationen deklariert werden. Ein Auslöser erscheint dort unter dem Namen, den seine Integration vergeben hat, und seine Karte zeigt die Beschreibung der Integration.

## Filter

Ein Auslöser kann Felder haben. Das sind Filter: Die Szene läuft nur für Ereignisse, die dazu passen. Ein Auslöser „Objekt erkannt“ kann zum Beispiel eine Kamera und die Objekttypen abfragen, auf die reagiert werden soll.

- Ein leer gelassenes Feld akzeptiert jeden Wert.
- Ein Feld mit mehreren Auswahlmöglichkeiten akzeptiert jede der ausgewählten.
- Pflichtfelder dürfen nicht leer bleiben.

Die Geräteauswahl in einem Feld stammt von den Geräten der Integration.

## Details des Ereignisses verwenden

Manche Auslöser geben Details an die Aktionen der Szene weiter. Die Karte listet sie unter „Informationen, die an die Aktionen der Szene weitergegeben werden“ auf. Um sie in einem Textfeld einer Aktion zu verwenden, tippe `{{` und wähle das Detail in der Liste aus. Siehe [Szenenvariablen](/de/docs/scenes/variables).

Eine durch eine Kameraerkennung ausgelöste Szene kann dir zum Beispiel eine Nachricht mit Objekttyp und Zone schicken.

## Wenn ein Auslöser nicht laufen kann

Die Karte eines Auslösers zeigt eine Warnung, wenn er nicht auslösen kann:

- Die Integration ist gestoppt: Der Auslöser funktioniert wieder, sobald die Integration läuft.
- Die Integration ist nicht mehr installiert: Installiere sie erneut, damit der Auslöser auslöst.
- Die installierte Version der Integration stellt diesen Auslöser nicht mehr bereit.

Gladys entfernt einen solchen Auslöser nie von selbst aus deiner Szene: Du entscheidest, ob du ihn löschst oder behältst.

## Eigene erstellen

Entwickler können in ihrer Integration Auslöser und Aktionen deklarieren, siehe [Eine externe Integration erstellen](/de/docs/dev/external-integrations). Die von Integrationen bereitgestellten Aktionen sind unter [Aktionen von Integrationen](/de/docs/scenes/integration-actions) beschrieben.
