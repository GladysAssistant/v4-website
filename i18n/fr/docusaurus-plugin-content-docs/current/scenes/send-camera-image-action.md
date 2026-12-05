---
id: send-camera-image-action
title: Envoyer une image de caméra
description: "Envoyez l'image actuelle d'une caméra avec un texte à un utilisateur Gladys depuis une scène, par exemple quand une porte s'ouvre ou qu'un détecteur de mouvement se déclenche."
sidebar_label: Envoyer une image de caméra
---

Cette action prend une photo avec l'une de vos caméras quand la scène s'exécute, et l'envoie à un utilisateur avec un texte. Usages typiques : voir qui a sonné à la porte, recevoir une image quand un détecteur de mouvement se déclenche pendant votre absence.

Dans le sélecteur d'actions, elle se trouve dans la catégorie « Messages & notifications » sous le nom « Envoyer une image de caméra ».

## Prérequis

- Une caméra ajoutée à Gladys, voir l'[intégration caméra](/fr/docs/integrations/camera).
- Pour recevoir l'image en dehors de la conversation Gladys, une intégration de messagerie configurée pour l'utilisateur (Telegram, par exemple).

## Champs

- **Utilisateur** (obligatoire) : l'utilisateur qui reçoit le message. Le premier utilisateur de la liste est sélectionné par défaut.
- **Camera** (obligatoire) : la caméra qui prend l'image. La première caméra est sélectionnée par défaut.
- **Envoyer via** : où le message est délivré. « Tous les services configurés » (par défaut) l'envoie sur tous les services de messagerie configurés par l'utilisateur. « Conversation Gladys uniquement » le garde dans la conversation Gladys. Vous pouvez aussi choisir un seul service de messagerie. Le message reste toujours dans la conversation Gladys.
- **Message** (obligatoire) : le texte envoyé avec l'image. Tapez `{{` pour insérer des [variables](/fr/docs/scenes/variables) du déclencheur ou des actions précédentes.

L'action ne produit aucune variable.

## Exemple

Une scène « Porte d'entrée ouverte », déclenchée par le changement d'état d'un capteur d'ouverture, avec une action « Envoyer une image de caméra » : utilisateur « Alice », caméra « Entrée », message « La porte d'entrée vient de s'ouvrir ».

## Limites

- L'image est l'image en direct de la caméra au moment où l'action s'exécute : ce n'est pas un enregistrement de ce qui s'est passé avant.
- Pour un message texte sans image, utilisez [Envoyer un message](/fr/docs/scenes/send-a-message-action).
