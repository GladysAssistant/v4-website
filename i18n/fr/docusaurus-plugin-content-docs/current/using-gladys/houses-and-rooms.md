---
id: houses-and-rooms
title: "Maisons et pièces"
description: "Créez des maisons et des pièces dans Gladys, indiquez la position de votre maison pour la météo et le lever du soleil, et réglez le code et le délai d'armement de l'alarme."
sidebar_label: Maisons et pièces
---

Une **maison** contient des **pièces**, et chaque appareil appartient à une pièce. Les maisons et les pièces organisent vos appareils dans les pages [Appareils](/fr/docs/using-gladys/devices) et [Activité](/fr/docs/using-gladys/activity), dans les tableaux de bord et dans les scènes. La position de la maison sert aussi pour la météo, le lever et le coucher du soleil, et pour savoir quand vous êtes chez vous.

Vous les trouvez dans `Paramètres / Maisons`.

![Les maisons dans les paramètres, avec une maison ouverte](../../../../../static/img/docs/fr/using-gladys/houses-and-rooms/houses-settings.webp)

## La liste des maisons

La page liste vos maisons, avec pour chacune le nombre de pièces, si elle a une position et si un code d'alarme est défini. Utilisez « Chercher une maison » pour filtrer la liste. Cliquez sur « Nouveau » (« Créer une maison ») pour en ajouter une. Cliquez sur une maison pour l'ouvrir.

Si vous n'avez encore aucune maison, la page vous invite à créer la première.

## Modifier une maison

Une maison comporte plusieurs sections.

**Identité**

- Le « Nom » de la maison, de 1 à 40 caractères. Deux maisons ne peuvent pas avoir le même nom.

**Position** (facultative)

- Recherchez votre adresse, ou cliquez sur la carte pour placer la maison. La recherche d'adresse utilise OpenStreetMap (Nominatim) : l'adresse saisie est envoyée à ce service tiers.
- Sur mobile, « Utiliser ma position actuelle » demande votre position au navigateur, ce qui ne marche qu'en HTTPS (par exemple via [Gladys Plus](/fr/docs/plus/intro)). Vous pouvez aussi placer la maison sur la carte depuis une carte plein écran.

**Pièces**

- Saisissez un nom et cliquez sur « Ajouter » pour ajouter une pièce. Sur mobile, une liste de pièces courantes (salon, cuisine, chambre...) permet d'ajouter des pièces d'une seule touche.
- Le nom d'une pièce fait de 1 à 40 caractères. Il doit être unique dans toute votre instance Gladys, pas seulement dans sa maison : si vous avez plusieurs maisons, ajoutez le nom de la maison pour distinguer deux « Cuisine ».
- Cliquez sur le bouton de suppression à côté d'une pièce pour la supprimer. La pièce est supprimée quand vous enregistrez la maison. Ses appareils sont conservés, sans pièce.

**Alarme**

- Le « Code de l'alarme » qui désactive l'alarme : un code numérique de 4 à 8 chiffres. Laissez-le vide si vous n'utilisez pas l'alarme. Un bouton affiche ou masque le code.
- Le « Délai avant armement de l'alarme » : « Pas de délai », 5, 10, 15, 30 secondes ou 1 minute. Il ne s'applique que lorsque l'alarme est armée à la main, pas depuis une scène.

Voir le [widget Alarme](/fr/docs/dashboard/alarm) pour utiliser l'alarme depuis le tableau de bord.

Cliquez sur « Sauvegarder la maison » pour enregistrer vos changements. Sur mobile, un repère « Modifications non enregistrées » s'affiche dans la liste quand une maison a des changements non enregistrés.

## Supprimer une maison

Cliquez sur « Supprimer la maison », puis sur « Confirmer la suppression de la maison ». La maison et toutes ses pièces sont supprimées, et cette action est irréversible.

## Pages liées

- [Appareils](/fr/docs/using-gladys/devices)
- [Plans et zones](/fr/docs/using-gladys/map)
- [Widget Alarme](/fr/docs/dashboard/alarm)
