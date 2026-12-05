---
id: devices
title: Geräte auf dem Dashboard anzeigen
description: "Steuere deine Geräte und sieh dir Sensorwerte direkt auf dem Dashboard von Gladys Assistant an – mit dem Widget „Geräte“."
sidebar_label: Geräte
---

In Gladys Assistant kannst du deine Geräte direkt über das Dashboard steuern und die Werte deiner Sensoren in der Oberfläche anzeigen.

## Voraussetzungen

Du musst mindestens ein paar Geräte zu Gladys hinzugefügt haben (ohne Geräte ist es deutlich weniger spannend 😄).

## Konfiguration

Öffne das Dashboard und [füge ein Widget hinzu](/de/docs/dashboard/intro#das-dashboard-bearbeiten).

Wähle das Widget „Geräte“:

![Widget „Geräte“ hinzufügen](../../../../../static/img/docs/en/dashboard/devices/select-widget.png)

Wähle die Geräte aus, die du anzeigen möchtest. Ein neues Widget „Geräte“ öffnet sich direkt in der Geräteauswahl:

- Suche nach Namen und Filter nach Raum;
- die Geräte sind nach Raum aufgelistet, zuerst mit Vorschlägen: Geräte derselben Art wie die bereits im Widget enthaltenen sowie die wichtigsten Merkmale der Geräte, die du in den letzten 7 Tagen hinzugefügt hast;
- ein Licht ist eine einzige Zeile. Wenn du es ankreuzt, nimmst du das ganze Licht.

Merkmale, die schon im Widget sind, sind angekreuzt: Du kannst Geräte in einem Schritt hinzufügen und entfernen und dann bestätigen.

Sind die Geräte gewählt, zeigen die Widget-Einstellungen sie als Liste. Klicke auf eine Zeile, um ihr einen Anzeigenamen zu geben (sonst verwendet Gladys einen Standardnamen), sie nach oben oder unten zu verschieben oder sie aus dem Widget zu entfernen. Die Zeilen sortierst du durch Ziehen am Griff. Nach dem Entfernen eines Geräts wird einige Sekunden lang „Rückgängig“ angeboten. Der Name des Widgets ist optional.

Klicke auf „Sichern“.

![Das Widget „Geräte“](../../../../../static/img/articles/gladys-assistant-5-3-3/01-devices-widget-de.webp)

## Verwendung

Jetzt siehst du deine Geräte auf dem Dashboard, kannst bei Sensoren ihre letzten Werte ablesen oder die Geräte direkt steuern.

![Widget „Geräte“](../../../../../static/img/docs/en/dashboard/devices/devices-with-value.png)

## Lichter

Die Bedienelemente desselben Lichts (Ein/Aus, Helligkeit, Farbe, Farbtemperatur) sind in einer einzigen Zeile zusammengefasst: Farbton der Lampe, Name, Zustand und ein Schalter. Klicke auf die Zeile, um das Lichtpanel zu öffnen: Ein/Aus, Helligkeit, Farbrad mit Voreinstellungen, Farbtemperatur. Die Farbe wird übernommen, wenn du den Finger vom Rad hebst.

Ein Licht, das nur ein Ein/Aus-Merkmal hat, behält einen einfachen Schalter.

## Einen Text über ein Gerät sprechen

Seit Gladys 5.3.5 hat ein Gerät, das einen Text vorlesen kann (zum Beispiel ein Lautsprecher), im Widget eine Schaltfläche „Durchsage…“. Klicke darauf, tippe den Text („Zu sprechender Text...“) und klicke auf „Senden“, oder drücke die Eingabetaste. Gladys bestätigt mit „Durchsage an ... gesendet.“.

Schlägt die Durchsage fehl, bleibt dein Text erhalten: Er wartet unter „Durchsage…“, damit du ihn erneut senden kannst. Die Stimme von Gladys Plus erfordert ein Abonnement: Wähle sonst in der Integration Künstliche Intelligenz eine andere Stimme.

## Wenn ein Befehl fehlschlägt

Wenn du ein Gerät steuerst, zeigt das Widget sofort den neuen Wert. Kann Gladys den Befehl nicht senden, nennt eine Meldung das Gerät und den Grund (zum Beispiel ist das Gerät womöglich nicht erreichbar oder seine Integration ist nicht konfiguriert), und das Widget kehrt zum tatsächlichen Zustand des Geräts zurück. Konnte Gladys selbst nicht erreicht werden, sagt die Meldung, dass der Befehl möglicherweise nicht gesendet wurde.

## Wenn kein Wert angezeigt wird

Zeigen deine Geräte „kein aktueller Wert“ an, bedeutet das, dass das Gerät in letzter Zeit keine Werte gesendet hat.

![Geräte ohne aktuellen Wert](../../../../../static/img/docs/en/dashboard/devices/no-recent-value.png)

Standardmäßig liegt der Schwellenwert bei 48 Stunden ohne Werte. Du kannst ihn aber unter `Einstellungen` -> `System` -> `Ablaufzeit eines Zustands` ändern:

![Ablaufzeit eines Zustands](../../../../../static/img/docs/en/dashboard/devices/delay-before-expiring.png)
