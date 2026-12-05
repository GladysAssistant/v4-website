---
title: "Gladys Assistant 5.3.7: Diagramme vergrößern und Szenen, die wissen, welches Gerät sie ausgelöst hat"
description: "Gladys 5.3.7 öffnet ein Dashboard-Diagramm in einer großen Ansicht mit Achsen, einer Tabelle mit Min / Durchschnitt / Max und Zoom, und gibt das Gerät, das eine Szene ausgelöst hat, an ihre Aktionen weiter. Der KI-Chat zeigt jetzt, wenn Gladys nachdenkt, und die veralteten nativen Integrationen drängen zum Wechsel auf ihren Ersatz, bevor sie Anfang 2027 entfernt werden."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-7-de.jpg
slug: gladys-5-3-7-enlarge-charts-scene-trigger-device
---

Hallo zusammen!

Heute gibt es eine neue Gladys-Version, die 5.3.7 🎉

Zwei Funktionen, die im Forum schon lange gewünscht wurden, kommen mit diesem Release: **ein Dashboard-Diagramm öffnet sich jetzt in einer großen Ansicht, um es genau zu lesen**, und **eine Szene weiß jetzt, welches Gerät sie ausgelöst hat**.

Der KI-Chat **zeigt außerdem, wenn Gladys nachdenkt**, und die veralteten nativen Integrationen drängen jetzt deutlich zum Wechsel auf ihren Ersatz, bevor sie Anfang 2027 entfernt werden.

![Ein vergrößertes Diagramm, die Auslöser-Variablen in einer Szene und Gladys beim Nachdenken im Chat, auf dem Smartphone](../../../static/img/articles/gladys-assistant-5-3-7/00-hero-de.webp)

{/* truncate */}

## Dashboard: ein Diagramm vergrößern

Ein Diagramm auf einem Dashboard ist für einen kurzen Blick gemacht: ein paar Zentimeter breit, oft ohne Achsen. Diagramm-Widgets haben jetzt einen Button **Diagramm vergrößern**, der dasselbe Diagramm in einer großen Ansicht über dem Dashboard öffnet.

- **Derselbe Zeitraum wie im Widget**: änderst du ihn in der großen Ansicht, behält das Widget ihn nach dem Schließen. Das Öffnen kostet keine neue Anfrage.
- **Die Achsen werden immer angezeigt**, und das Diagramm nimmt die ganze verfügbare Höhe ein.
- **Die Tabelle der Datenreihen ist die Legende**: Min, Durchschnitt, Max und letzter Wert für das, was gerade zu sehen ist. Ein Klick auf eine Zeile blendet ihre Datenreihe ein oder aus.
- **Zoomen**: mit der Maus einen Bereich aufziehen, oder am Smartphone mit zwei Fingern aufziehen. Tabelle und vertikale Achse folgen dem gezoomten Bereich, und ein Button setzt ihn zurück.
- Am Smartphone öffnet sich die Ansicht als Sheet vom unteren Bildschirmrand und schließt sich mit einem Wisch nach unten oder mit der „Zurück“-Taste.

![Das vergrößerte Diagramm am Computer, mit seinen Achsen und der Min- / Durchschnitt- / Max-Tabelle seiner beiden Datenreihen](../../../static/img/articles/gladys-assistant-5-3-7/01-chart-desktop-de.webp)

Danke an das Community-Mitglied, das [es im Forum gewünscht hat](https://community.gladysassistant.com/t/etre-capable-de-zoomer-sur-la-vue-graphique-du-dashboard-pour-lafficher-en-grand/7033)!

## Szenen: wissen, welches Gerät die Szene ausgelöst hat

Um zu wissen, welche Tür gerade geöffnet wurde, brauchtest du eine Szene pro Tür. Eine Szene, die durch den Auslöser **Änderung von Gerätestatus** startet, gibt jetzt vier Variablen an ihre Aktionen weiter:

| Variable | Was sie enthält |
|---|---|
| Name des auslösenden Geräts | der Name des Geräts, dessen Funktion sich geändert hat |
| Name der auslösenden Funktion | der Name dieser Funktion |
| Neuer Wert des Auslösers | der Wert, der die Szene ausgelöst hat |
| Vorheriger Wert des Auslösers | der Wert direkt davor |

Tippe `{{` in eine Nachricht, eine SMS, eine HTTP-Anfrage, eine MQTT-Nachricht, eine Aktion „Frage die KI“, eine Formel… und wähle sie aus der Liste. Eine einzige Szene, die alle deine Türen überwacht, schickt jetzt „Das Garagentor wurde gerade geöffnet“ 🎯

![Die Auslöser-Variablen in der Nachricht einer Szene](../../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-de.webp)

Auch die Hilfetexte des Szenen-Editors sagen es jetzt: eine Variable kommt aus einem Block vor der Aktion **oder vom Auslöser der Szene**. Danke an das Community-Mitglied, das [es im Forum gewünscht hat](https://community.gladysassistant.com/t/avoir-la-possibilite-de-recuperer-qui-a-declencher-la-scene/8534)!

## KI-Chat: sehen, dass Gladys nachdenkt

Wenn du der KI eine Frage gestellt hast, zeigte nur eine kleine graue Zeile, dass eine Anfrage lief, und sie verschwand, sobald die KI ein Werkzeug benutzte, obwohl sie noch arbeitete. Jetzt, solange Gladys an der Antwort arbeitet:

- **Eine Aura** in den Farben von Gladys dreht sich um ihren Avatar.
- **Ein kurzer Satz** wechselt alle paar Sekunden: „Ich denke nach …“, „Ich verbinde die Punkte …“, „Ich wärme meine Neuronen auf …“
- **Die Wartezeit** erscheint nach 3 Sekunden, sodass eine lange Antwort (mehrere Werkzeuge, eine Szene, die erstellt wird) nie wie ein eingefrorener Chat aussieht.
- **Den Chat verlassen und zurückkommen**, während Gladys arbeitet, behält die Anzeige.

![Gladys denkt im Chat nach, mit ihrer Aura, ihrem Satz und der Wartezeit](../../../static/img/articles/gladys-assistant-5-3-7/03-chat-thinking-de.webp)

Die Antworten kommen auch schneller: die kleine zufällige Verzögerung, die das Tippen nachahmte, ist weg. Mit „Bewegung reduzieren“ in deinem System bewegt sich nichts, und Screenreader sagen einmal „Gladys denkt nach“ an.

## Veraltete Integrationen: Zeit zu migrieren

19 native Integrationen (Tuya, Philips Hue, TP-Link, eWeLink, Tasmota, Broadlink, Netatmo, Sonos, Z-Wave JS UI, Nuki, MELCloud, Google Cast, Telegram, OpenWeather…) werden durch externe Integrationen ersetzt, die von der Community gepflegt werden. Sie **werden Anfang 2027 aus Gladys entfernt**.

- **Ein rotes Banner** auf diesen Integrationen sagt es, mit einem Button **Neue Integration installieren** und einem Link zu ihrer Dokumentation.
- **Keine neuen Geräte mehr hinzufügbar** bei den 13 veralteten Geräte-Integrationen: die Tabs zur Gerätesuche erklären jetzt, warum, und verweisen auf die neue Integration. Deine bestehenden Geräte funktionieren weiter und lassen sich weiterhin bearbeiten.
- **Sobald die neue Integration installiert ist** und deine Geräte dort hinzugefügt sind, klicke bei jedem alten Gerät auf **Migrieren** und prüfe die Zuordnung seiner Funktionen: eine zugeordnete Funktion behält ihren Verlauf, ihre Szenen und Dashboards, aber eine nicht zugeordnete Funktion verliert ihren Verlauf, und ihre Szenen müssen angepasst werden. Manche Funktionen werden von Hand zugeordnet: folge der Migrationsanleitung in der Dokumentation der neuen Integration.
- **Xiaomi** hat keinen externen Ersatz: seine Seite verweist auf Zigbee2MQTT und Matter.

![Das rote Banner und der geschlossene Tab „Geräte in der Nähe“ der veralteten Tuya-Integration](../../../static/img/articles/gladys-assistant-5-3-7/04-deprecated-de.webp)

Wenn ein Gerät von der neuen Integration nicht unterstützt wird, ist jetzt der richtige Moment, es ihrem Autor zu melden, solange die native Integration noch funktioniert 🙏

## Außerdem

- **Wetter-Widget**: seine animierten Icons ließen den Browser die Seite ununterbrochen neu zeichnen, bis zu mehr als einem ganzen CPU-Kern, solange das Dashboard angezeigt wurde. Die Icons sind jetzt statisch: gleiche Zeichnungen, keine Animation. Danke an das Community-Mitglied, das [es gemessen hat](https://github.com/GladysAssistant/Gladys/issues/3461)!
- **Szenen-Editor**: wenn eine Aktion die Szene stoppte (zum Beispiel eine fehlschlagende Formel), blieb ihr Schritt blau hervorgehoben. Behoben, danke an das Community-Mitglied, das [es gemeldet hat](https://github.com/GladysAssistant/Gladys/issues/3456)!
- **Gladys Plus**: ein wiederhergestelltes Backup baut die Verlaufsdatenbank jetzt direkt aus ihren Daten neu auf, was zuverlässiger ist. Die Registrierungs- und Wiederherstellungsseiten verweisen nicht mehr auf die Support-E-Mail, da jetzt alles selbst erledigt werden kann, und ihre Fehlermeldungen sind klarer.
- **Zigbee2MQTT** wechselt auf 2.14.4 (neue Geräte, viele Gerätekorrekturen). Zigbee2MQTT startet nach dem Update einmal neu, dein Netzwerk und deine Geräte bleiben erhalten.
- **„Durchsage…“ im Geräte-Widget**: auf einem Touchscreen kehrt der Fokus beim Schließen des Sheets zum Button zurück, und die API lehnt einen vorgelesenen Text auf einer Funktion ab, die nicht sprechen kann.
- **Haus-Einstellungen**: was du in die Suche getippt hast, konnte gelöscht werden, während die Liste lud. Behoben.
- **Sicherheit**: Abhängigkeiten aktualisiert (`cross-spawn`, `ws`, `dompurify`).

Das sind 21 Pull-Requests seit Version 5.3.6.

## Danke an die Mitwirkenden

Ein großes Dankeschön an [@Pierre-Gilles](https://github.com/Pierre-Gilles) für die vergrößerten Diagramme, die Auslöser-Variablen, die KI-Anzeige, die veralteten Integrationen und die meisten Korrekturen, an [@smuteau](https://github.com/smuteau) für die Korrekturen an „Durchsage…“ und an [@cicoub13](https://github.com/cicoub13) für das Zigbee2MQTT-Update. Und danke an alle, die im Forum und auf GitHub Fehler und Ideen gemeldet haben!

Wir sehen uns im [Forum](https://community.gladysassistant.com/), wenn du über dieses Release sprechen möchtest :)

## Wie aktualisiere ich?

Wie immer aktualisiert sich Gladys innerhalb von 24 Stunden automatisch, wenn du Watchtower verwendest. Ansonsten kannst du das mit einem Klick in den Einstellungen erledigen.

Das [vollständige CHANGELOG von 5.3.7](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.7) findest du auf GitHub.
