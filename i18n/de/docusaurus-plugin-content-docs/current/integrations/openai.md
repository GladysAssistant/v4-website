---
id: openai
title: Dein vernetztes Zuhause mit KI steuern
sidebar_label: KI
description: "Steuere dein Gladys-Smart-Home in natürlicher Sprache mit Open-Weight-KI-Modellen, die in Frankreich (Scaleway) gehostet werden. Sprich per Chat, Telegram oder über das Sprachassistent-Widget. In Gladys Plus enthalten, oder mit dem KI-Anbieter deiner Wahl."
---

Gladys kann dein Smart Home in natürlicher Sprache steuern. Es gibt keine feste Liste von Befehlen: Sprich mit Gladys wie mit einem Menschen, und die KI findet heraus, was zu tun ist.

Standardmäßig basiert diese Funktion auf **Open-Weight-KI-Modellen**, die über [Gladys Plus](/de/plus/) in einer **souveränen europäischen Cloud** (Scaleway, Frankreich) gehostet werden. Die KI-Inferenz bleibt in Europa, auf einer Infrastruktur, die DSGVO-konform betrieben wird. Seit Gladys 5.3 kannst du auch einen anderen KI-Anbieter wählen, mit oder ohne Gladys Plus.

## Voraussetzungen

Gladys braucht einen KI-Anbieter. Du hast zwei Möglichkeiten:

- **Gladys Plus** (Standard): Die KI ist im **Gladys Plus**-Abonnement (Plus-Tarif) enthalten. Sie wird automatisch aktiviert, sobald deine Instanz mit Gladys Plus verbunden ist. [Erstelle dein Konto](/de/plus/), falls du noch keines hast.
- **Eine Integration vom Typ „KI-Anbieter“** (seit Gladys 5.3): Installiere eine aus dem [Katalog der Sprachassistenten- und KI-Integrationen](/de/docs/integrations/?category=assistants), zum Beispiel [Claude](/de/docs/integrations/external/claude-ai/), [Mistral AI](/de/docs/integrations/external/mistral-ai/), [OpenAI](/de/docs/integrations/external/openai/) oder ein Modell, das mit [LocalAI](/de/docs/integrations/external/local-ai/) auf deinem eigenen Rechner läuft. Richte sie auf ihrer Integrationsseite ein (das Modell und einen API-Schlüssel, falls der Anbieter einen verlangt), öffne dann `Integrationen / Künstliche Intelligenz` und wähle sie unter „Für KI-Anfragen verwendeter Anbieter“ aus. Der Chat, die Aktion „Frage die KI“ in Szenen und der wöchentliche Hausbericht laufen dann über diesen Anbieter, **ohne Gladys-Plus-Abonnement**.

:::warning
Ein KI-Anbieter erhält jede Unterhaltung mit dem Assistenten (Nachrichten, Verlauf, Gerätezustände, Bilder aus dem Chat), und seine Antworten lösen Aktionen in deinem Zuhause aus. Ist er nicht erreichbar, schlagen die KI-Anfragen fehl: Sie werden nie an Gladys Plus umgeleitet.
:::

Ansagen von Szenen auf deinen Lautsprechern funktionieren genauso: Behalte unter „Stimme (Sprachsynthese-Anbieter)“ Gladys Plus oder wähle eine Sprachsynthese-Integration aus dem Katalog. Je nach Integration wird die Stimme auf deinem eigenen Rechner erzeugt (zum Beispiel mit [Piper](/de/docs/integrations/external/piper-wyoming/)) oder von einem Cloud-Dienst, der dann den Text deiner Ansagen erhält.

Du kannst mit Gladys sprechen über:

- den Tab **Chat**
- die [Telegram-Integration](/de/docs/integrations/external/telegram/)
- das Dashboard-Widget [Sprachassistent](/de/docs/dashboard/voice-assistant) (es erfordert Gladys Plus)

## Wie funktioniert das?

Im Hintergrund nutzt Gladys große Sprachmodelle (LLMs), die natürliche Sprache verstehen. Du musst keine feste Liste von Befehlen lernen: Beschreibe mit deinen eigenen Worten, was du möchtest, und Gladys findet heraus, was zu tun ist.

Das LLM versteht eine Vielzahl von Anfragen: Geräte steuern, Sensoren auslesen, Szenen starten oder erstellen, Kamerabilder analysieren, um Rat fragen und vieles mehr. Je mehr Geräte du in Gladys hast, desto mehr kann Gladys für dich tun.

## Beispiele {/* #examples */}

- „Schalte das Licht in der Küche ein“
- „Wie warm ist es im Garten?“
- „Zeig mir die Kamera im Wohnzimmer“
- „Starte den Kinomodus“
- „Erstelle eine Szene, die jeden Abend um 23 Uhr alle Lichter ausschaltet“
- „Wer hat die Glühbirne erfunden?“

Das sind nur Beispiele für den Einstieg. In der Praxis kannst du fast alles fragen, was mit deinem Zuhause oder deinem Alltag zu tun hat. Probier es einfach aus.

## In deinen Szenen

Die Aktion „KI fragen“ schickt deine Frage an die KI, auf Wunsch mit einem Kamerabild, und Gladys antwortet dem Benutzer, den du auswählst. Siehe [die Aktion „KI fragen“](/de/docs/scenes/ask-ai-action).

Das Feld „Senden über“ legt fest, wohin die Antwort geht:

- „Alle konfigurierten Dienste“ (Standard): Die Antwort bleibt in der Gladys-Konversation und wird zusätzlich an jeden Messaging-Dienst des Benutzers gesendet, zum Beispiel Telegram;
- „Nur Gladys-Konversation“ (seit Gladys 5.1): Die Antwort bleibt in Gladys und geht nirgendwohin sonst. Praktisch, wenn du Telegram später installierst und nicht möchtest, dass deine alten Szenen plötzlich dein Handy benachrichtigen. Das funktioniert auch ohne Messaging-Dienst;
- ein einzelner Messaging-Dienst.

## Wöchentlicher Hausbericht

Jede Woche schreibt die KI eine Zusammenfassung deines Zuhauses und Gladys sendet sie dir: Temperatur und Luftfeuchtigkeit der Räume, der Energieverbrauch der letzten sieben Tage im Vergleich zur Vorwoche (mit den Kosten, wenn dein Energievertrag eingerichtet ist), schwache Batterien, Sensoren, die keine Daten mehr melden, die zuletzt ausgeführten Szenen und ein oder zwei Tipps.

Unter `Integrationen / Künstliche Intelligenz` hat die Karte „Wöchentlicher Hausbericht“ einen Schalter zum Ein- und Ausschalten sowie den „Tag“ und die „Uhrzeit“ des Versands. Er ist standardmäßig aktiv, jeden Sonntag um 18:00 Uhr. Mit „Bericht jetzt senden“ wird er sofort verschickt, damit du siehst, wie er aussieht.

- Die Karte erscheint, sobald Gladys Plus verbunden oder ein KI-Anbieter ausgewählt ist, und nur Administratoren sehen sie. Mit Gladys Plus benötigt der Bericht den Plus-Tarif (siehe [die Tarife](/de/docs/plus/plans)).
- Jeder Administrator erhält den Bericht in seiner eigenen Sprache. Er kommt in der Gladys-Konversation an und auf dem Kanal, der unter „Kanal für Systemnachrichten“ in [den Systemeinstellungen](/de/docs/using-gladys/system-settings) gewählt ist.

## KI-Kontingente

Mit Gladys Plus sind die KI-Anfragen deines Kontos begrenzt, mit einem Zähler für Textanfragen und einem für Bilder. Die Karte „KI-Kontingentnutzung“ unter `Integrationen / Künstliche Intelligenz` zeigt für „Textanfragen an die KI“ und „KI-Bildanalyse in Szenen“, wie viele Anfragen übrig sind und wann der Zähler zurückgesetzt wird.

Ist ein Kontingent erreicht, werden KI-Anfragen bis zur Zurücksetzung des Zählers abgelehnt: Der Assistent antwortet mit einer Meldung, dass du diesen Monat zu viele Anfragen an die KI gestellt hast, und der wöchentliche Hausbericht wird übersprungen. Mit einer KI-Anbieter-Integration laufen die Anfragen nicht über Gladys Plus: Dieses Kontingent gilt dann nicht, und die Karte ist ausgeblendet.

## Wo werden meine Daten verarbeitet?

Die von Gladys Plus genutzten Open-Weight-Modelle werden von Scaleway in französischen Rechenzentren gehostet. Deine Anfragen werden in Europa verarbeitet.

Wenn du einen anderen KI-Anbieter gewählt hast, werden deine Unterhaltungen an diesen Anbieter gesendet und nach seinen eigenen Bedingungen verarbeitet. Mit einem Modell auf deinem eigenen Rechner verarbeitet die KI deine Anfragen bei dir zu Hause, aber eine über Telegram gesendete Nachricht läuft weiterhin über die Server von Telegram.

Mehr dazu erfährst du auf der [Gladys-Plus-Seite](/de/plus/) und in der [Gladys-Plus-Dokumentation](/de/docs/plus/intro).
