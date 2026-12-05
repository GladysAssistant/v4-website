---
id: map
title: "Plans et zones"
description: "La page Plans affiche vos utilisateurs, maisons et zones sur une carte. Créez des zones pour déclencher des scènes quand quelqu'un entre ou sort, sur ordinateur ou mobile."
sidebar_label: Plans et zones
---

La page **Plans** montre où se trouvent les personnes et les maisons de votre instance Gladys, et vous permet de dessiner des **zones**.

Vous la trouvez dans le menu principal : `Plans`.

![La page Plans, avec deux zones et les personnes qui s'y trouvent](../../../../../static/img/docs/fr/using-gladys/map/maps-page.webp)

## Ce que la carte affiche

- **Utilisateurs** : une photo ronde à la dernière position connue de chaque utilisateur. La position vient d'une intégration qui suit les téléphones, comme [Owntracks](/fr/docs/integrations/owntracks). Un utilisateur sans position connue n'apparaît pas.
- **Maisons** : une épingle sur chaque [maison](/fr/docs/using-gladys/houses-and-rooms) qui a une position.
- **Zones** : un cercle coloré avec le nom de la zone.

À l'ouverture, la carte se cale pour afficher tous ces éléments.

## Qu'est-ce qu'une zone ?

Une zone est un cercle sur la carte, défini par un centre et un rayon. Gladys s'en sert pour savoir quand un utilisateur entre ou sort d'un lieu (« Travail », « École », « Maison »). Vous pouvez ensuite déclencher une scène sur cet événement : voir [Quand un utilisateur entre/sort d'une zone](/fr/docs/scenes/zone).

## Créer une zone

1. Sur la carte, cliquez sur « Créer une zone ».
2. Saisissez un « Nom ». Chaque zone doit avoir son propre nom.
3. Cliquez sur la carte pour placer le centre de la zone.
4. Saisissez le « Rayon (en mètre) » : de 10 m à 50 km.
5. Choisissez une « Couleur ».
6. Cliquez sur « Créer une zone ».

S'il manque un champ, Gladys vous le signale au lieu d'enregistrer.

## Modifier ou supprimer une zone

Cliquez sur une zone de la carte pour l'ouvrir. Changez son nom, sa position, son rayon ou sa couleur, puis cliquez sur « Mettre à jour la zone ». « Supprimer la zone » la supprime : les scènes déclenchées par cette zone ne se lanceront plus, et cette action est irréversible.

## Sur mobile

Sur un petit écran, la page de la zone occupe tout l'écran, avec la carte au-dessus d'un panneau.

- Touchez la carte pour placer la zone, faites glisser le cercle pour le déplacer, faites glisser la poignée sur son bord pour le redimensionner.
- Deux boutons placent la zone à votre position (« Placer la zone à ma position ») ou sur votre maison (« Placer la zone sur ma maison »). Le bouton de position demande que le navigateur connaisse votre position, ce qui ne marche qu'en HTTPS (par exemple via [Gladys Plus](/fr/docs/plus/intro)).
- Le panneau règle le nom, la couleur et le rayon (un champ, un curseur, et des boutons moins et plus), et indique ce qui manque encore pour enregistrer.
- Toucher le nom d'une zone sur la carte ouvre cette zone.

Voir [Gladys sur votre téléphone](/fr/docs/installation/phone) pour les autres écrans mobiles.

## Pages liées

- [Quand un utilisateur entre/sort d'une zone](/fr/docs/scenes/zone)
- [Owntracks](/fr/docs/integrations/owntracks)
- [Maisons et pièces](/fr/docs/using-gladys/houses-and-rooms)
