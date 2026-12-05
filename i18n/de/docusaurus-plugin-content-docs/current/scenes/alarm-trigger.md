---
id: alarm-trigger
title: Alarm-Auslöser
description: "Starte Gladys-Assistant-Szenen bei den sechs Alarmereignissen eines Zuhauses: Scharfschalten, scharf, teilweise scharf, unscharf, Panik und zu viele ungültige Codes."
sidebar_label: Alarmanlage
---

Die Alarmanlage eines Zuhauses in Gladys sendet Ereignisse, die eine Szene starten können. Es gibt sechs Alarm-Auslöser in der Kategorie „Alarmanlage“ der Auslöser-Auswahl. Alle haben nur eine Einstellung: das betroffene **Haus**.

Wie du die Alarmanlage selbst einrichtest (Modi, Code, Verzögerung, Tablet-Modus), steht auf [der Alarm-Seite](/de/docs/dashboard/alarm).

## Die sechs Auslöser

- **Der Alarm wird scharf geschaltet**: Die Alarmanlage soll scharf geschaltet werden. Ist für das Zuhause eine Verzögerung vor dem Scharfschalten eingestellt, läuft die Szene zu Beginn dieser Verzögerung, du kannst also zum Beispiel einen Ton abspielen, der dich ans Verlassen des Hauses erinnert. Ohne Verzögerung läuft sie direkt vor „Der Alarm ist scharf geschaltet“.
- **Der Alarm ist scharf geschaltet**: Die Alarmanlage ist scharf, nach der Verzögerung, falls es eine gibt.
- **Der Alarm ist teilweise scharf geschaltet**: Die Alarmanlage wechselt in den Teilmodus (Nacht).
- **Der Alarm ist deaktiviert**: Die Alarmanlage wird unscharf geschaltet.
- **Der Alarm befindet sich im Panikmodus**: Der Panikmodus wird ausgelöst.
- **Zu viele Fehlversuche bei Eingabe des Alarmcodes**: Jemand hat zu oft einen falschen Alarmcode eingegeben. Die Szene läuft bei jedem Fehlversuch ab dem dritten, während die Tastatur gesperrt ist.

## Beispiele

- Wenn der Alarm scharf geschaltet ist, alle Lichter ausschalten und dir eine Nachricht schicken.
- Wenn der Panikmodus ausgelöst wird, ein Kamerabild an einen Angehörigen senden und die Sirene ertönen lassen.
- Bei zu vielen ungültigen Codes dir eine Nachricht schicken: Jemand versucht, die Alarmanlage über ein Wandtablet zu entsperren.

Um den aktuellen Modus in einer Szene zu prüfen oder zu ändern, siehe die [Alarmanlagen-Aktionen](/de/docs/scenes/alarm-actions).
