---
id: play-media-action
title: Lancer une musique sur une enceinte
description: "Utilisez l'action Lancer une musique sur une enceinte dans une scène Gladys Assistant pour démarrer un titre, un album, une playlist ou une radio."
sidebar_label: Lancer une musique
---

Cette action démarre un titre, un album, une playlist ou une radio sur un lecteur de musique. Vous choisissez le média avec la même recherche que dans le widget musique du tableau de bord. Elle est disponible depuis Gladys 5.3.

Vous la trouverez dans le sélecteur d'actions, catégorie « Messages & notifications », sous le nom « Lancer une musique sur une enceinte ».

![Une scène qui allume la machine à café, dit bonjour sur l'enceinte, puis lance une playlist](../../../../../static/img/articles/gladys-assistant-5-3/04-scene-play-media-fr.webp)

## Ce qu'il faut

Un lecteur de musique fourni par une **intégration externe** qui expose un catalogue (qui permet de parcourir ou rechercher sa musique), par exemple l'intégration [Sonos](/fr/docs/integrations/external/sonos/) de la communauté, dont le catalogue liste vos favoris et playlists Sonos, ou une intégration Spotify. Voir le [widget Lecteur de musique](/fr/docs/dashboard/music).

L'intégration [Google Cast](/fr/docs/integrations/external/google-cast/) de la communauté n'a pas de catalogue : elle n'est pas utilisable avec cette action. Pour lire une URL (une webradio, un son...) sur un appareil Cast, utilisez son action « Diffuser un média », voir les [actions fournies par les intégrations](/fr/docs/scenes/integration-actions).

L'intégration AirPlay intégrée à Gladys n'a pas non plus de catalogue. Les intégrations Sonos et Google Cast intégrées à Gladys sont dépréciées : voir les [intégrations dépréciées](/fr/docs/integrations/deprecated-integrations). Pour faire parler une enceinte, utilisez [Parler sur une enceinte](/fr/docs/scenes/play-notification-action).

## Champs

- **Lecteur** (obligatoire) : le lecteur de musique.
- **Média à lire** (obligatoire) : une fois le lecteur choisi, parcourez ou recherchez dans son catalogue et choisissez un média : un titre, un album, une playlist ou une radio. Le média sélectionné s'affiche avec son type, et le bouton « Modifier » permet d'en choisir un autre. Si le lecteur n'a pas de catalogue, l'éditeur indique « Ce lecteur ne propose pas de catalogue : choisissez un autre lecteur. »
- **Mode** : affiché uniquement quand le lecteur gère une file de lecture.
  - « Lire maintenant (remplace la lecture en cours) » (par défaut).
  - « Lire ensuite » : juste après le titre en cours.
  - « Ajouter à la fin de la file ».

Changer de lecteur efface le média sélectionné : un média n'a de sens que chez le fournisseur de son lecteur.

## Variables produites

L'action ne produit aucune variable.

## Exemple : une playlist le matin

1. Déclencheur : chaque jour de la semaine à 7h00.
2. Ajoutez une action « Allumer les prises » sur la machine à café.
3. Ajoutez une action « Parler sur une enceinte » : « Bonjour ». Voir [Parler sur une enceinte](/fr/docs/scenes/play-notification-action).
4. Ajoutez une action « Lancer une musique sur une enceinte » sur le lecteur de la cuisine, avec votre playlist du matin, en mode « Lire maintenant ».

## Limites

- Le média est enregistré avec l'identifiant donné par l'intégration. Si l'intégration est arrêtée ou refuse la demande, l'action échoue et la scène s'arrête.
- Si vous migrez une enceinte vers une autre intégration, les scènes gardent le média de l'ancien fournisseur : il ne fonctionne que si la nouvelle intégration utilise le même fournisseur de musique.
