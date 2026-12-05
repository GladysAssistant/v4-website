---
id: variables
title: Les variables de scène
description: "Utilisez des variables dans les scènes Gladys Assistant : quelles étapes en produisent, comment les insérer dans un message ou un calcul, et les détails transmis par un déclencheur."
sidebar_label: Variables
---

Une **variable** est une valeur qu'une scène transporte d'un endroit à un autre : la température lue par une première étape, le nom de l'appareil qui a lancé la scène, la réponse de l'IA… Vous pouvez l'insérer dans le texte d'une étape suivante, ou l'utiliser dans une condition ou un calcul.

## Quelles étapes produisent des variables ?

Une étape met ses variables à disposition des **étapes placées après elle**, jamais avant :

- [Récupérer le dernier état d'un appareil](/fr/docs/scenes/get-last-device-state-action) : « Dernière valeur de l'appareil ».
- [Définir une variable](/fr/docs/scenes/set-variable-action) : la variable que vous avez nommée.
- [Date et heure actuelles](/fr/docs/scenes/current-date-time-action) : « Date et heure actuelles », « Date actuelle », « Heure actuelle » et « Timestamp actuel » (en secondes, utilisable dans un calcul).
- [Évènements du calendrier](/fr/docs/scenes/calendar-events-action) : une phrase de résumé, une liste détaillée, le nombre d'évènements…
- [Demander à l'IA](/fr/docs/scenes/ask-ai-action) : « Réponse de l'IA ».
- [Requête HTTP](/fr/docs/scenes/http-request) : le `status` de la réponse et les clés de la réponse JSON.
- [Un évènement du calendrier est en cours](/fr/docs/scenes/calendar-event-is-running-condition) : le nom, le lieu, la description, le début et la fin de l'évènement.
- [Actions fournies par les intégrations](/fr/docs/scenes/integration-actions) : les résultats déclarés par l'intégration.

Un déclencheur peut aussi transmettre des informations, voir plus bas.

## Insérer une variable

Dans un champ texte d'une étape (un message, un SMS, une requête HTTP, un message MQTT, une action « Demander à l'IA »…), tapez `{{`. La liste des variables disponibles à cette étape s'ouvre : choisissez-en une. Elle apparaît ensuite dans le texte sous son nom, et est remplacée par sa valeur à l'exécution de la scène.

![Insérer une variable dans un message](../../../../../static/img/docs/en/scenes/send-a-message-action/inject-variable-demo.png)

Les variables peuvent aussi servir dans les calculs de la [condition sur des variables](/fr/docs/scenes/continue-only-if-action) et de l'[action Attendre](/fr/docs/scenes/wait-action), voir les [fonctions mathématiques](/fr/docs/scenes/math-functions).

## Les variables transmises par le déclencheur

Certains déclencheurs transmettent des informations aux étapes de la scène. Elles apparaissent dans la même liste `{{`, numérotées d'après le déclencheur.

### Changement d'état d'un appareil

Depuis Gladys 5.3.7, une scène lancée par un [changement d'état d'un appareil](/fr/docs/scenes/device-state-changed-trigger) dispose de quatre variables :

| Nom dans la liste | Ce qu'elle contient | Écriture |
| --- | --- | --- |
| Nom de l'appareil déclencheur | le nom de l'appareil dont la fonctionnalité a changé | `{{triggerEvent.device.name}}` |
| Nom de la fonctionnalité déclencheuse | le nom de cette fonctionnalité | `{{triggerEvent.deviceFeature.name}}` |
| Nouvelle valeur du déclencheur | la valeur qui a déclenché la scène | `{{triggerEvent.last_value}}` |
| Valeur précédente du déclencheur | la valeur juste avant | `{{triggerEvent.previous_value}}` |

Une seule scène peut ainsi surveiller plusieurs portes et envoyer « La porte du garage vient de s'ouvrir », au lieu d'une scène par porte.

![Les variables du déclencheur proposées dans le message d'une scène](../../../../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-fr.webp)

Bon à savoir :

- Quand le déclencheur a une durée, la scène démarre à la fin du minuteur : la nouvelle valeur est celle à ce moment-là, et la valeur précédente est celle qui a lancé le minuteur.
- Une scène lancée autrement (le bouton « Démarrer », un autre déclencheur) n'a aucune variable de déclencheur : elles sont remplacées par un texte vide et la scène n'est pas arrêtée.
- Une scène lancée par une autre scène lit les variables du déclencheur de la scène qui l'a lancée.

### Autres déclencheurs

- [Un évènement du calendrier arrive](/fr/docs/scenes/calendar-event-is-coming-trigger) : le nom, le lieu, la description, le début et la fin de l'évènement.
- [Déclencheurs fournis par les intégrations](/fr/docs/scenes/integration-triggers) : les détails déclarés par l'intégration.
