---
id: calendar-events-action
title: Récupérer les évènements d'un calendrier
description: "Utilisez l'action Récupérer les évènements d'un calendrier dans une scène Gladys Assistant pour récupérer ceux d'aujourd'hui, de demain ou des prochaines heures."
sidebar_label: Évènements d'un calendrier
---

Cette action récupère les évènements de vos calendriers partagés sur une période, et les transmet aux actions suivantes de la scène sous forme de variables : une phrase prête à l'emploi, une liste détaillée, le nombre d'évènements et la liste brute. Elle est parfaite pour une annonce du matin sur une enceinte. Elle est disponible depuis Gladys 4.86.

Vous la trouverez dans le sélecteur d'actions, catégorie « Avancé », sous le nom « Récupérer les évènements d'un calendrier ».

## Champs

- **Dans les calendriers partagés suivants** : les calendriers à interroger. Seuls les calendriers partagés sont proposés. Voir [Calendrier](/fr/docs/using-gladys/calendar).
- **Récupérer les évènements** : la période.
  - « Aujourd'hui » : du début à la fin de la journée en cours.
  - « Demain » : du début à la fin de demain.
  - « Dans les X prochaines heures » : à partir de maintenant, pour le nombre d'heures saisi dans « Nombre d'heures » (un nombre entier, au moins 1).
- **Si aucun évènement n'est trouvé** : « Continuer la scène » (par défaut) ou « Arrêter la scène ».

Un évènement est retourné s'il **commence** dans la période : un évènement qui a commencé avant le début de la période n'est pas retourné. Les jours sont calculés dans le fuseau horaire configuré dans Gladys.

## Variables produites

| Variable | Contenu |
| --- | --- |
| Phrase résumant les évènements | Les évènements séparés par des virgules, avec leur heure de début, par exemple `Dentiste à 14:30, Réunion à 16:00`. Les évènements sur la journée entière n'affichent que leur nom. |
| Liste détaillée des évènements (une ligne par évènement) | Une ligne par évènement, commençant par `- `, avec le lieu entre parenthèses s'il y en a un. |
| Nombre d'évènements | Le nombre d'évènements trouvés. |
| Liste brute des évènements | La liste des évènements sous forme de données (nom, lieu, description, début, fin). Illisible dans un message : utilisez les autres variables pour écrire un message. |

Les heures des phrases sont écrites dans la langue de l'utilisateur qui a créé le calendrier.

Voir les [variables de scène](/fr/docs/scenes/variables) pour les insérer dans les actions suivantes.

## Exemple : annoncer la journée sur une enceinte chaque matin

1. Déclencheur : un déclencheur horaire, chaque jour de la semaine à 7h30. Voir [Déclencheur programmé](/fr/docs/scenes/scheduled-trigger).
2. Ajoutez une action « Récupérer les évènements d'un calendrier », sur votre calendrier partagé, pour « Aujourd'hui », avec « Si aucun évènement n'est trouvé » réglé sur « Arrêter la scène ».
3. Ajoutez une action « Parler sur une enceinte » avec un texte du type « Vous avez » + la variable « Nombre d'évènements » + « évènements aujourd'hui : » + la variable « Phrase résumant les évènements ». Tapez `{{` dans le champ de texte pour insérer les variables. Voir [Parler sur une enceinte](/fr/docs/scenes/play-notification-action).

Vous pouvez aussi utiliser cette action comme condition dans un bloc [« Si... Alors... Sinon... »](/fr/docs/scenes/if-then-else-action) : avec « Arrêter la scène » sélectionné, la branche « Sinon... » s'exécute quand il n'y a aucun évènement.

## Limites

- Seuls les calendriers **partagés** sont disponibles dans la liste.
- Les évènements qui ont commencé avant la période (par exemple une réunion déjà en cours) ne sont pas retournés. Pour savoir si un évènement est en cours en ce moment, voir [Condition sur un évènement d'un calendrier](/fr/docs/scenes/calendar-event-is-running-condition).
- « Arrêter la scène » sans évènement arrête toute la scène (en dehors d'un bloc « Si... Alors... Sinon... »).
