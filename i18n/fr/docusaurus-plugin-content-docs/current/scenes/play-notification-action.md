---
id: play-notification-action
title: Parler sur une enceinte
description: "Utilisez l'action Parler sur une enceinte dans une scène Gladys Assistant pour faire lire un texte à voix haute sur une enceinte, avec un volume fixe ou calculé."
sidebar_label: Parler sur une enceinte
---

Cette action fait parler Gladys sur une enceinte : le texte que vous écrivez est transformé en voix et joué sur l'enceinte de votre choix. Elle est utile pour les annonces, par exemple « le lave-linge a terminé » ou les évènements de la journée.

Vous la trouverez dans le sélecteur d'actions, catégorie « Messages & notifications », sous le nom « Parler sur une enceinte ».

## Ce qu'il faut

- **Une enceinte** intégrée à Gladys, capable de jouer des annonces : [AirPlay](/fr/docs/integrations/airplay), [Sonos](/fr/docs/integrations/external/sonos), [Google Cast](/fr/docs/integrations/external/google-cast), ou une autre intégration d'enceinte qui gère les annonces. Seules les enceintes capables de jouer des annonces apparaissent dans la liste « Enceinte ».
- **Une voix** pour transformer le texte en parole. Par défaut, Gladys utilise la voix de [Gladys Plus](/fr/docs/plus/intro), qui nécessite un abonnement. Depuis Gladys 5.3, vous pouvez installer à la place une intégration de synthèse vocale et la choisir comme voix de votre instance dans `Intégrations / Intelligence Artificielle`. L'éditeur de l'action affiche un lien vers ce réglage.

L'annonce est servie sur votre réseau local : l'enceinte doit pouvoir joindre votre Gladys.

## Champs

- **Enceinte** (obligatoire) : l'enceinte qui joue l'annonce.
- **Volume** (obligatoire) : le volume de l'annonce, de 0 à 100 %.
  - **Simple** : un volume fixe, réglé avec un curseur. Si vous ne touchez jamais au curseur, aucun volume n'est envoyé et l'enceinte garde son volume par défaut.
  - **Calculé** : un calcul basé sur des variables de scène, par exemple pour parler moins fort la nuit. Le résultat est arrondi et maintenu entre 0 et 100. Tapez `{{` pour insérer une variable, et voir les [fonctions mathématiques](/fr/docs/scenes/math-functions).
- **Message à dire sur l'enceinte** (obligatoire) : le texte à lire. Tapez `{{` pour insérer des variables, produites par une action placée avant celle-ci ou par le déclencheur de la scène. Voir les [variables de scène](/fr/docs/scenes/variables).

## Variables produites

L'action ne produit aucune variable.

## Exemple : annoncer les évènements de la journée

1. Déclencheur : chaque jour de la semaine à 7h30.
2. Ajoutez une action « Récupérer les évènements d'un calendrier » pour « Aujourd'hui ». Voir [Récupérer les évènements d'un calendrier](/fr/docs/scenes/calendar-events-action).
3. Ajoutez une action « Parler sur une enceinte » sur l'enceinte de la cuisine, avec un texte composé de « Aujourd'hui : » et de la variable « Phrase résumant les évènements ». Choisissez le volume « Calculé » avec un calcul si vous voulez un volume plus bas tôt le matin.

## Limites

- Si l'enceinte ou la voix est injoignable, l'action échoue et la scène s'arrête.
- Avec la voix de Gladys Plus, l'annonce échoue si l'abonnement n'est pas actif. Vous pouvez choisir une autre voix dans l'intégration Intelligence Artificielle.
- Un volume « Calculé » qui ne donne pas un nombre arrête la scène avec une erreur.
- Pour jouer un titre, un album, une playlist ou une radio, voir [Lancer une musique sur une enceinte](/fr/docs/scenes/play-media-action).
