---
id: intro
title: Les scènes dans Gladys Assistant
description: "Créez des scènes puissantes dans Gladys Assistant : enchaînez des actions, lancez-les manuellement ou via des déclencheurs, et automatisez votre maison à votre façon."
sidebar_label: Introduction
---

Dans Gladys Assistant, il est possible de créer des **scènes** : un ensemble d'**actions** exécutées à la suite ou en même temps.

Les scènes sont entièrement personnalisables : c'est vous qui composez, dans l'éditeur de scènes de Gladys, vos suites d'actions.

Une scène peut être lancée manuellement, automatiquement par un **déclencheur**, ou depuis une autre scène.

Quelques exemples :

- Une scène « éteindre toute la maison », qui coupe toutes les lumières de la maison. Vous pouvez aussi la lancer manuellement, pour tout couper à distance.
- Une scène « Alerte intrusion », qui envoie un message Telegram à l'utilisateur. Cette scène est configurée pour s'exécuter après un déclencheur « mouvement détecté ».

## La liste des scènes

L'onglet « Scènes » liste toutes vos scènes. Chaque scène a un bouton « Éditer » et un bouton « Démarrer ».

- **Recherche** : saisissez du texte dans le champ « Chercher une scène » pour retrouver une scène par son nom.
- **Filtre par tags** : « Filtrer par tags » ne garde que les scènes portant un ou plusieurs tags. « Désélectionner tous les tags » efface le filtre.
- **Scènes en cours** : pendant qu'une scène s'exécute, son bouton « Démarrer » est remplacé par un bouton « En cours » avec le temps écoulé (et un compteur comme `2×` si la scène tourne plusieurs fois en même temps). Survolez-le pour voir « Arrêter », puis cliquez pour arrêter la scène. Sur un écran tactile, un premier appui fait apparaître « Arrêter » et un second appui arrête la scène. Le même bouton apparaît dans l'éditeur.

## Créer une scène

Cliquez sur le bouton « Nouveau » de l'onglet « Scènes ». Choisissez un nom pour votre scène, puis vous arrivez dans l'éditeur. L'icône n'est utilisée que dans l'interface de Gladys. Sur téléphone, le bouton « + » ne demande qu'un nom : Gladys choisit une icône d'après ce nom (modifiable ensuite) et ouvre l'éditeur directement sur le choix du déclencheur.

## L'éditeur de scènes

L'éditeur est un flux vertical en deux blocs :

![L'éditeur de scènes, avec ses blocs Quand et Alors](../../../../../static/img/articles/gladys-assistant-5/07-scene-editor-fr.webp)

- **Quand** : les déclencheurs. La scène démarre dès qu'un seul d'entre eux se produit : plusieurs déclencheurs signifient donc « quand ceci arrive OU quand cela arrive ». Les déclencheurs sont facultatifs : une scène sans déclencheur peut toujours être lancée manuellement. Utilisez « Ajouter déclencheur » pour en ajouter un.
- **Alors** : les étapes, qui s'exécutent dans l'ordre. Gladys attend la fin d'une étape avant de passer à la suivante. Dans une étape, « Ajouter une action en parallèle » ajoute une action qui s'exécute en même temps que les autres actions de l'étape : vous pouvez ainsi combiner séquences et actions parallèles. Le bouton « Insérer une étape ici » entre deux étapes insère une nouvelle étape à cet endroit. Chaque étape peut être repliée, et pendant l'exécution d'une scène, l'étape en cours est mise en évidence.

Boutons en bas de l'éditeur :

- « Démarrer » exécute les étapes de la scène pour la tester. Il ignore les déclencheurs.
- « Sauvegarder » enregistre la scène. L'éditeur indique quand il y a des « Modifications non enregistrées ».
- « Dupliquer » crée une copie de la scène, voir plus bas.
- « Supprimer » supprime la scène, après confirmation.

L'interrupteur à côté du nom de la scène active ou désactive la scène. Une scène désactivée n'est pas lancée par ses déclencheurs.

### Le sélecteur par catégories

Quand vous ajoutez un déclencheur ou une action, un sélecteur s'ouvre avec un champ de recherche (« Rechercher un déclencheur… », « Rechercher une action… ») et les choix regroupés par catégorie.

Déclencheurs :

- **Appareils & capteurs** : [changement d'état d'un appareil](/fr/docs/scenes/device-state-changed-trigger).
- **Temps & calendrier** : [déclenchement programmé](/fr/docs/scenes/scheduled-trigger), [lever et coucher du soleil](/fr/docs/scenes/sunset-sunrise), [un évènement du calendrier arrive](/fr/docs/scenes/calendar-event-is-coming-trigger).
- **Présence** : [retour à la maison](/fr/docs/scenes/back-at-home), [départ de la maison](/fr/docs/scenes/left-home), [la maison est vide](/fr/docs/scenes/house-empty), [la maison n'est plus vide](/fr/docs/scenes/house-no-longer-empty), [utilisateur qui entre ou quitte une zone](/fr/docs/scenes/zone).
- **Alarme** : [évènements de l'alarme](/fr/docs/scenes/alarm-trigger).
- **Météo** : [alerte météo déclenchée ou terminée](/fr/docs/scenes/weather-alert-trigger).
- **Énergie** : [changement de prix de l'électricité](/fr/docs/scenes/energy-price-trigger).
- **Avancé** : [Gladys démarre](/fr/docs/scenes/gladys-started-trigger), [message MQTT reçu](/fr/docs/scenes/mqtt-message-trigger).
- **Intégrations** : [déclencheurs fournis par les intégrations](/fr/docs/scenes/integration-triggers).

Actions :

- **Appareils & lumières** : [allumer/éteindre les lumières](/fr/docs/scenes/turn-on-off-the-lights-action), [allumer/éteindre les prises](/fr/docs/scenes/turn-on-off-the-switches-action), [récupérer le dernier état d'un appareil](/fr/docs/scenes/get-last-device-state-action), [contrôler un appareil](/fr/docs/scenes/set-device-value-action), [programme du thermostat](/fr/docs/scenes/thermostat-schedule-action).
- **Messages & notifications** : [envoyer un message](/fr/docs/scenes/send-a-message-action), [envoyer l'image d'une caméra](/fr/docs/scenes/send-camera-image-action), [jouer une notification](/fr/docs/scenes/play-notification-action), [jouer un média](/fr/docs/scenes/play-media-action).
- **Conditions** : [Si / Alors / Sinon](/fr/docs/scenes/if-then-else-action), [condition sur des variables](/fr/docs/scenes/continue-only-if-action), [boucle « tant que »](/fr/docs/scenes/while-loop-action), [heure de la journée](/fr/docs/scenes/time-condition), [dans une plage horaire](/fr/docs/scenes/time-range-condition), [Ecowatt](/fr/docs/scenes/ecowatt-condition), [prix de l'électricité](/fr/docs/scenes/energy-price-condition), [EDF Tempo](/fr/docs/scenes/edf-tempo), [un évènement du calendrier est en cours](/fr/docs/scenes/calendar-event-is-running-condition), [présence d'un utilisateur](/fr/docs/dashboard/user-presence).
- **Déroulement** : [attendre](/fr/docs/scenes/wait-action), [lancer une autre scène](/fr/docs/scenes/chain-action).
- **Maison & sécurité** : [actions de l'alarme](/fr/docs/scenes/alarm-actions).
- **Avancé** : [requête HTTP](/fr/docs/scenes/http-request), [évènements du calendrier](/fr/docs/scenes/calendar-events-action), [envoyer un message MQTT](/fr/docs/scenes/send-mqtt-message-action), [envoyer un message Zigbee2MQTT](/fr/docs/scenes/send-a-zigbee2mqtt-message-action), [demander à l'IA](/fr/docs/scenes/ask-ai-action), [définir une variable](/fr/docs/scenes/set-variable-action), [date et heure actuelles](/fr/docs/scenes/current-date-time-action).
- **Intégrations** : [actions fournies par les intégrations](/fr/docs/scenes/integration-actions).

Certaines étapes produisent des valeurs que vous pouvez réutiliser plus loin dans la scène : voir les [variables de scène](/fr/docs/scenes/variables).

### Configuration : nom, description, tags et icône

Le bouton « Configuration » en haut à droite de l'éditeur ouvre la configuration de la scène :

- « Nom de scène »
- « Description » : affichée sous le nom de la scène dans l'éditeur.
- « Tags » : saisissez un tag et choisissez « Créer le tag » pour l'ajouter, ou choisissez-en un existant. Les tags servent de filtre dans la liste des scènes.
- « Icône »

Sur téléphone, ouvrez le menu « ••• » de l'éditeur et choisissez « Nom, icône et tags ».

## Dupliquer une scène

Pour partir d'une scène existante, cliquez sur « Dupliquer » dans l'éditeur (sur téléphone, dans le menu « ••• », ou en faisant glisser la scène dans la liste). Gladys demande un nom et une icône pour la copie, puis la crée. Deux scènes ne peuvent pas porter le même nom.

## Les scènes sur téléphone

En dessous de 768 pixels de large (ou avec un téléphone tenu en paysage), Gladys affiche une disposition pensée pour le téléphone, depuis Gladys 5.3.3.

![La liste des scènes et l'éditeur de scènes sur téléphone](../../../../../static/img/articles/gladys-assistant-5-3-3/03-scene-sheets-fr.webp)

- **La liste** : un champ de recherche, des puces de tags et une ligne par scène, avec sa dernière exécution et un bouton pour la lancer. Faites glisser une scène vers la gauche pour la désactiver (ou l'activer) ou la dupliquer.
- **L'éditeur** : une frise numérotée, « Quand » puis « Alors ». Touchez un déclencheur ou une étape pour le modifier dans un panneau qui remonte depuis le bas de l'écran. La barre du bas affiche « Lancer la scène », ou le nombre de modifications avec « Tester » et « Sauvegarder » quand il y en a. Le menu « ••• » propose « Nom, icône et tags », « Réorganiser les étapes », « Dupliquer » et « Supprimer la scène ».

## Ne perdez plus vos modifications

L'éditeur vous prévient quand vous le quittez avec des modifications non enregistrées : « Enregistrer et quitter », « Quitter sans enregistrer », ou continuer à éditer. Gladys garde aussi un brouillon de vos modifications dans le navigateur. Si la page a été fermée ou si le téléphone a coupé l'application avant que vous enregistriez, la prochaine ouverture de la scène affiche un bandeau « Modifications non enregistrées retrouvées » avec deux boutons : « Restaurer » pour les récupérer, « Ignorer » pour les abandonner. Le brouillon n'est proposé que si la scène n'a pas été enregistrée ailleurs entre-temps.
