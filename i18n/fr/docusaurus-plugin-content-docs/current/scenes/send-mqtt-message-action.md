---
id: send-mqtt-message-action
title: Envoyer un message MQTT
description: "Publiez un message MQTT sur un topic depuis une scène Gladys Assistant, avec des variables dans le contenu, pour piloter tout appareil ou outil à l'écoute de votre broker."
sidebar_label: Envoyer un message MQTT
---

Cette action publie un message sur un topic MQTT quand la scène s'exécute. Utilisez-la pour piloter un appareil ou un outil à l'écoute de votre broker MQTT et qui n'est pas un appareil Gladys. Dans le sélecteur d'actions, elle se trouve dans la catégorie « Avancé » sous le nom « Envoyer un message MQTT ».

## Prérequis

L'[intégration MQTT](/fr/docs/integrations/mqtt) configurée et démarrée : le message passe par sa connexion au broker. Si l'intégration n'est pas disponible, l'action ne fait rien et la scène continue.

## Champs

- **Topic** (obligatoire) : le topic sur lequel publier, par exemple `gladys/my-topic`.
- **Message** : le contenu. Tapez `{{` pour insérer des [variables](/fr/docs/scenes/variables) du déclencheur ou des actions précédentes. Le message peut être du texte simple ou du JSON.

L'action ne produit aucune variable.

## Exemple

Envoyer la température d'une pièce à un autre système : ajoutez une action « Récupérer le dernier état » sur le capteur, puis une action « Envoyer un message MQTT » avec le topic `home/living-room/temperature` et le message réglé sur la variable du capteur.

## Limites

- Si le message commence par `{`, Gladys s'attend à du JSON. Quand ce n'est pas du JSON valide, le message est tout de même envoyé et un avertissement est écrit dans les journaux : c'est généralement le signe d'une variable qui n'a pas pu être résolue.
- Pour réagir à un message reçu sur un topic, utilisez le [déclencheur message MQTT](/fr/docs/scenes/mqtt-message-trigger).
