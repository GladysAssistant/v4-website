---
id: chat
title: "Mit Gladys chatten"
description: "Sprich mit Gladys in natürlicher Sprache über die Chat-Seite: Nachricht senden, KI-Modell wählen, per Sprache diktieren und verfolgen, woran die KI arbeitet."
sidebar_label: Chat
---

Auf der Seite **Chat** sprichst du schriftlich mit Gladys. Du bittest in deinen eigenen Worten um etwas („schalte das Licht im Wohnzimmer aus“, „wie warm ist es im Schlafzimmer?“) und Gladys antwortet. Was die KI kann, steht auf der [KI-Seite](/de/docs/integrations/openai).

Du findest sie im Hauptmenü: `Chat`.

![Die Chat-Seite mit einer Unterhaltung mit Gladys](../../../../../static/img/docs/de/using-gladys/chat/chat-page.webp)

## Bevor du anfängst

Der Chat braucht eine KI, um zu antworten. Zwei Möglichkeiten:

- [Gladys Plus](/de/docs/plus/intro) mit dem [Plus-Tarif](/de/docs/plus/plans): Die KI ist enthalten.
- Ein externer KI-Anbieter, ausgewählt in der KI-Integration (siehe [KI-Seite](/de/docs/integrations/openai)).

Ohne eines von beiden zeigt die Chat-Seite statt der Unterhaltung eine kurze Vorstellung von Gladys Plus.

## Eine Nachricht senden

Tippe deine Nachricht in das Feld unten und drücke Enter oder klicke auf die Senden-Schaltfläche. Mit Umschalt + Enter fügst du einen Zeilenumbruch ein. Das Feld wächst mit deinem Text, bis etwa 11 Zeilen.

Die Senden-Schaltfläche bleibt deaktiviert, solange das Feld leer ist. Während des Sendens steht dort „Senden …“.

Wenn die KI zum Antworten ein Werkzeug benutzt (zum Beispiel um ein Gerät auszulesen oder eine Szene zu erstellen), erscheint in der Unterhaltung eine kleine Karte mit dem Namen des Werkzeugs und einem Status, „Verwendet“ oder „Fehler“. Mit „Details anzeigen“ siehst du die Details, mit „Details ausblenden“ klappst du sie zu.

## Anzeige „Gladys denkt nach“

Während die KI an einer Antwort arbeitet, dreht sich Gladys' Avatar unter der letzten Nachricht, und alle paar Sekunden wechselt ein kurzer Satz („Ich denke nach …“, „Ich grüble …“). Nach ein paar Sekunden erscheint ein Zähler für die verstrichene Zeit. Eine lange Antwort, mit mehreren Werkzeugaufrufen oder einer zu erstellenden Szene, wirkt so nie wie ein eingefrorener Chat. Die Anzeige erscheint auch, wenn eine Szene der KI eine Frage stellt (siehe [Aktion „KI fragen“](/de/docs/scenes/ask-ai-action)).

## KI-Modell wählen

Mit dem Plus-Tarif von Gladys Plus und ohne externen KI-Anbieter erscheint über dem Nachrichtenfeld eine Auswahl „KI-Modell“.

- „Auto“ lässt Gladys das Modell wählen. Das ist die Voreinstellung.
- Jedes andere Modell wird mit einer Preisstufe angezeigt: „€ günstig · €€ mittel · €€€ premium“.

Die Wahl gilt für die Nachrichten, die du von dieser Seite sendest, und springt beim Neuladen auf „Auto“ zurück. Mit einem externen KI-Anbieter ist die Auswahl ausgeblendet: Der Anbieter nutzt sein eigenes Modell.

## Eine Nachricht diktieren

Wenn Gladys Plus mit dem Plus-Tarif eingerichtet ist und dein Browser das Mikrofon aufnehmen kann, erscheint im Nachrichtenfeld eine Mikrofon-Schaltfläche.

1. Klicke auf die Schaltfläche („Nachricht diktieren“) und sprich. Gladys nimmt auf, bis du aufhörst zu sprechen.
2. Klicke erneut auf die Schaltfläche („Diktat beenden“), um die Aufnahme selbst zu beenden, oder brich sie ab („Diktat abbrechen“).
3. Die Transkription wird dem Feld hinzugefügt. Sie wird nicht automatisch gesendet: Lies sie durch, korrigiere sie bei Bedarf und sende sie dann.

Während des Diktats ist das Feld schreibgeschützt. Bei einem Problem nennt eine Fehlermeldung den Grund (Mikrofon verweigert, kein Mikrofon, keine Stimme erkannt, Gladys Plus nicht verbunden oder ausgesetzt).

Dein Browser fragt beim ersten Mal nach dem Mikrofonzugriff. Die Sprachaufnahme funktioniert nur über eine sichere Verbindung (HTTPS oder localhost): [Gladys Plus](/de/docs/plus/intro) liefert dir eine.

## Verwandte Seiten

- [KI](/de/docs/integrations/openai)
- [Sprachassistent-Widget](/de/docs/dashboard/voice-assistant)
- [Aktivität](/de/docs/using-gladys/activity)
