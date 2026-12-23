---
id: matter
title: Matter-Geräte in Gladys Assistant integrieren
description: "Integriere Matter-Geräte in Gladys Assistant: Steuere Lampen, Steckdosen, Rollläden, Thermostate und Sensoren verschiedener Hersteller."
sidebar_label: Matter
---

Das Matter-Protokoll ist eine kleine Revolution in der Smart-Home-Welt: Endlich können smarte Geräte verschiedener Hersteller einheitlich miteinander kommunizieren.

:::tip[Controller, Border Router, Bridge?]
Du weißt nicht genau, was du für Matter- und Thread-Geräte brauchst? Lies [Brauchst du einen Matter-Hub?](/de/matter-hub/)
:::

Gladys Assistant ist Matter-kompatibel, du kannst also Matter-Geräte in dein Setup integrieren. Gladys übernimmt die Rolle deines **Matter-Controllers** und läuft auf deinem eigenen Rechner: Für ein Matter-Gerät im WLAN oder per Ethernet musst du überhaupt keinen Hub kaufen. Thread-Geräte sind die Ausnahme, mehr dazu weiter unten. Falls du dich fragst, welche Box du brauchst, lies unseren Ratgeber [Welcher Matter-Hub ist der richtige?](/de/matter-hub/).

Du möchtest es umgekehrt und deine Gladys-Geräte über Apple Home, Google Home oder Alexa steuern? Nutze die Integration [Matter-Bridge](/de/docs/integrations/matter-bridge/).

## Kompatibilität

Gladys unterstützt die folgenden Funktionen:

- **Ein/Aus**: Steckdosen, Lampen, Schalter usw.
- **Lampen**: Steuerung von Helligkeit und Farbe.
- **Rollläden / Vorhänge**: öffnen, schließen, pausieren + Positionssteuerung.
- **Thermostate**: Temperaturanzeige und Einstellung der Zieltemperatur.
- **Klimaanlagen**: Zieltemperatur und Modus.
- **Ventilatoren**: Ein/Aus, Geschwindigkeit, Schwenken, Wind und Luftstromrichtung.
- **Türschlösser**: verriegeln, entriegeln und Zustand.
- **Saugroboter**: Zustand, Rückkehr zur Station, Betriebsmodus und Reinigungsmodus.
- **Tasten und Schalter**: Tastendrücke.
- **Kontakt-, Leckage- und Regensensoren**
- **Bewegungssensoren**
- **Helligkeitssensoren**
- **Temperatursensoren**
- **Feuchtigkeitssensoren**
- **Luftqualitätssensoren**: PM2.5, PM10, Kohlendioxid (CO2), Stickstoffdioxid (NO2), flüchtige organische Verbindungen (VOC) und Formaldehyd.
- **HEPA-Filter**: verbleibende Filterlebensdauer.
- **Energie**: Leistung, Spannung, Strom und kumulierter Energieverbrauch.
- **Batterie**: Batteriestand.

Wenn du ein Gerät hast, das noch nicht unterstützt wird, teile es gerne im [Forum](https://community.gladysassistant.com/), dann arbeiten wir an der Unterstützung.

## Matter vs. Thread

Matter ist ein **Anwendungsprotokoll**. Es legt fest, wie Geräte auf Ebene der ausgetauschten Nachrichten miteinander kommunizieren: welche Befehle möglich sind (z. B. eine Lampe einschalten, die Temperatur abfragen), in welchem Format diese Nachrichten verschickt werden und wie Geräte mit ihrem Zustand, der Kopplung oder der Sicherheit umgehen.

Kurz gesagt: Matter kümmert sich um das „Was“ und das „Wie“ der Interaktion zwischen smarten Geräten.

Thread hingegen ist ein **Low-Level-Mesh-Netzwerkprotokoll** für die Kommunikation zwischen drahtlosen Geräten mit geringem Energieverbrauch. Es ist eine Alternative zu Zigbee oder WLAN, basiert aber im Gegensatz zu diesen auf IP-Standards (IPv6) und ist damit von Haus aus internetkompatibel.

Thread kümmert sich um den Transportweg, also darum, Nachrichten über ein zuverlässiges, schnelles und sicheres Funknetz zu übertragen.

Manche Matter-Geräte nutzen Thread als Netzwerkprotokoll, aber nicht alle! Matter-Geräte können auch WLAN, Ethernet oder sogar Bluetooth verwenden.

### Wenn dein Gerät bereits in deinem Netzwerk ist

Ist dein Gerät Matter-kompatibel und nutzt WLAN oder Ethernet, ist es bereits in deinem Netzwerk und kann direkt in Gladys verwendet werden!

Das gilt für alle Matter-Bridges von Herstellern wie Philips Hue, IKEA mit dem DIRIGERA-Hub usw.

Ebenso gilt es für alle WLAN-Geräte wie smarte Steckdosen oder Lampen, die direkt mit dem WLAN verbunden sind.

### Wenn dein Gerät nicht Matter-kompatibel ist

Du brauchst kein Matter, um ein Gerät in Gladys zu nutzen. Wenn es für dein Gerät oder deinen Dienst keine native Integration gibt, wirf einen Blick in den [Katalog der externen Integrationen](/de/docs/integrations/?origin=community): Community-Integrationen, die du mit einem Klick installierst, ganz ohne Kommandozeile oder Konfigurationsdatei.

Und falls die passende noch nicht existiert, kannst du sie selbst erstellen: Siehe den [Entwickler-Leitfaden für externe Integrationen](/de/docs/dev/external-integrations/).

### Wenn dein Gerät nur Thread nutzt

Nutzt dein Gerät Thread, musst du es mit einem Thread-Router verbinden, bevor du es in Gladys verwenden kannst.

Ein Thread-Router (oder „Thread Border Router“) verbindet deine Thread-Geräte mit deinem Heimnetzwerk. **Gladys ist kein Thread Border Router**: Gladys ist ein Matter-Controller, ein Thread-Gerät braucht also einen Border Router in deinem Netzwerk.

Viele handelsübliche Geräte sind Thread-Router:

- [Apple TV 4K Ethernet 128 GB](https://www.amazon.de/s?k=Apple%20TV%204K%20Ethernet%20128GB)
- Apple HomePod
- Google Home Speaker (2026)
- Google Nest Hub Max
- Google Nest Hub (2. Generation)
- [Google Nest Wi-Fi Pro](https://www.amazon.de/s?k=Google%20Nest%20Wifi%20Pro)
- [Google TV Streamer 4K](https://www.amazon.de/s?k=Google%20TV%20Streamer%204K)
- [Amazon Echo (4. Generation)](https://www.amazon.de/s?k=Amazon%20Echo%204th%20generation)
- [Amazon Echo Dot Max](https://www.amazon.de/s?k=Amazon%20Echo%20Dot%20Max)
- [Amazon Echo Hub](https://www.amazon.de/s?k=Amazon%20Echo%20Hub)
- [Amazon Echo Studio](https://www.amazon.de/s?k=Amazon%20Echo%20Studio)
- [Amazon Echo Show 8](https://www.amazon.de/s?k=Amazon%20Echo%20Show%208%203rd%20generation) (3. Generation), 10 (3. Generation), 11, 15 (2. Generation), 16 und 21. Ältere Echo-Show-Modelle und der Echo Show 5 sind keine Thread-Router
- Neuere [Amazon-eero-Router](https://www.amazon.de/s?k=Amazon%20eero%206) (eero 6 und neuer, eero Pro, eero Beacon)

Du kannst auch deinen eigenen Thread-Router mit einem USB-Thread-Dongle und OpenThread aufsetzen.

:::warning
Ein Thread Border Router allein reicht derzeit nicht aus, um ein Matter-over-Thread-Gerät zu Gladys hinzuzufügen. Die Kopplung eines solchen Geräts läuft über Bluetooth, das Gladys noch nicht unterstützt. Die erste Kopplung muss daher mit einem **vollwertigen Matter-Controller** erfolgen: einem Apple TV, einem Matter-kompatiblen Amazon Echo oder einem Google-Nest-Gerät. Sobald das Gerät dort gekoppelt ist, lässt du dir von diesem Controller einen neuen Kopplungscode geben und fügst das Gerät damit zu Gladys hinzu, das es dann lokal steuert.

Das bedeutet auch: Ein mit OpenThread geflashter Thread-Dongle oder das Thread-Funkmodul eines Multiprotokoll-Koordinators wie dem SMLIGHT SLZB-MR1 oder dem SONOFF Dongle Max leitet zwar Thread-Verkehr weiter, ersetzt diesen Controller aber nicht.

Das kann sich künftig ändern, falls Gladys die Kopplung per Bluetooth erhält.
:::

## Einrichtung in Gladys Assistant

Öffne den Tab „Integrationen“ und dann „Matter“.

Aktiviere zuerst Matter in den Einstellungen:

![Matter in den Gladys-Einstellungen aktivieren](../../../../../static/img/docs/en/configuration/matter/enable-matter-settings.png)

:::note
Matter funktioniert mit IPv6, daher muss IPv6 auf deinem Router und deinem Rechner aktiviert sein.
Gladys listet die auf deinem Rechner verfügbaren Netzwerkschnittstellen auf. Wird keine Schnittstelle gefunden, zeigt Gladys eine Fehlermeldung an.
:::

Wechsle dann in den Tab „Gerät hinzufügen“, um ein neues Matter-Gerät zu koppeln:

![Ein Matter-Gerät hinzufügen](../../../../../static/img/docs/en/configuration/matter/add-matter-device.png)

Um ein Matter-Gerät hinzuzufügen, brauchst du einen 11-stelligen Kopplungscode.

:::note
Ist dein Gerät bereits mit einem anderen Matter-Controller verbunden, brauchst du einen Kopplungscode von diesem Controller, nicht den ursprünglichen Code des Geräts. **Beispiel:** Ich habe eine smarte Eve-Steckdose, die mit meinem Apple TV 4K Ethernet verbunden ist. Den Kopplungscode finde ich in der App „Home“ unter iOS.
:::

Sobald das Gerät gekoppelt ist, öffne den Tab „Geräte“, um es zu Gladys hinzuzufügen.

In diesem Tab siehst du alle gekoppelten Matter-Geräte sowie die, die bereits zu Gladys hinzugefügt wurden:

![Das Matter-Gerät in Gladys speichern](../../../../../static/img/docs/en/configuration/matter/save-matter-device-to-gladys.png)

Nach dem Hinzufügen kannst du das Gerät in deinem Dashboard und in Szenen verwenden.

## Den Controller sichern und wiederherstellen

Die Daten des Matter-Controllers (die Schlüssel, mit denen Gladys deine gekoppelten Geräte steuert) liegen in einem Ordner `matter` neben der Gladys-Datenbank. Gehen sie verloren, musst du alle Geräte erneut koppeln.

Um das zu vermeiden, sichert Gladys den Controller **jeden Tag um 4:00 Uhr**: Sie stoppt die Matter-Integration kurz, komprimiert den Ordner, speichert die Sicherung in der Gladys-Datenbank und startet die Integration neu. Da die Sicherung in der Datenbank liegt, ist sie in deinen [Gladys-Backups](/de/docs/using-gladys/backups/) enthalten.

Startet Gladys die Matter-Integration und findet den Ordner `matter` leer, aber eine Sicherung in der Datenbank, stellt sie den Controller automatisch wieder her. Nach einer Wiederherstellung von Gladys auf einem neuen Rechner sind deine Matter-Geräte wieder da, ohne erneut gekoppelt zu werden.

## Beispiel: Deine Klimaanlage über das Dashboard steuern

Im Dashboard kannst du jetzt ein Widget „Geräte“ hinzufügen und deine Matter-Klimaanlage auswählen:

![Eine Matter-Klimaanlage zum Dashboard hinzufügen](../../../../../static/img/docs/en/configuration/matter/add-ac-to-dashboard.png)

Nach dem Speichern des Dashboards kannst du die Klimaanlage steuern:

![Deine Matter-Klimaanlage in Gladys steuern](../../../../../static/img/docs/en/configuration/matter/control-ac-dashboard.png)
