---
id: activity
title: "Activité : suivre ce qui se passe chez vous"
description: "La page Activité est une chronologie en direct de tout ce que vos appareils remontent : filtrez par famille, pièce ou appareil, consultez une date passée."
sidebar_label: Activité
---

La page **Activité** affiche une chronologie de tout ce qui se passe dans votre maison, en temps réel : ouvertures de portes, mouvements détectés, lumières allumées et éteintes, valeurs des capteurs. Elle a été ajoutée dans Gladys 4.82.

Vous la trouvez dans le menu principal : `Activité`.

![La page Activité et sa chronologie](../../../../../static/img/docs/fr/using-gladys/activity/activity-page.webp)

## Lire la chronologie

- Les événements sont regroupés par jour : « Aujourd'hui », « Hier », puis la date complète.
- Chaque événement a une icône et une couleur selon sa famille, le nom de l'appareil, ce qui s'est passé (« Mouvement détecté », « Allumée », « Verrouillée »...) ou la valeur avec son unité, et l'heure. Survolez l'heure pour voir la date et l'heure complètes, secondes comprises.
- Les événements consécutifs d'un même capteur sont fusionnés sur une ligne avec un badge `×N`, pour qu'un capteur bavard ne noie pas la page. Cliquez sur la ligne pour la déplier et voir chaque occurrence avec son heure.
- Un indicateur « En direct » à côté du titre indique que les nouveaux événements s'ajoutent au fur et à mesure. Si vous avez fait défiler la page, un bouton « N nouveaux événements » apparaît : cliquez dessus pour les afficher.
- Faites défiler jusqu'en bas pour charger les événements plus anciens, ou cliquez sur « Charger plus ».

## Filtrer la chronologie

- **Familles** : « Tout », « Ouvertures », « Mouvement & présence », « Boutons & télécommandes », « Lumières & prises », « Climat & environnement », « Sécurité », « Énergie » et « Autres ».
- **Pièce** : choisissez une pièce, ou gardez « Toutes les pièces ».
- **Rechercher un appareil** : tapez une partie du nom de l'appareil.
- **Aller à une date** : choisissez un jour dans le champ de date. Un bandeau vous rappelle que vous consultez l'historique de ce jour, et « Revenir au direct » vous ramène à la vue en direct.

Sur les grosses bases de données, Gladys charge l'historique par fenêtres de temps : les premiers événements s'affichent immédiatement, et un message « Recherche d'activités » indique jusqu'où la recherche est allée.

## Si la liste est vide

Seules les fonctionnalités dont l'historique est conservé apparaissent ici. Si la page reste vide, vérifiez que l'historique est activé sur les fonctionnalités de vos appareils : voir [Appareils](/fr/docs/using-gladys/devices). La durée de conservation de l'historique se règle dans les [Paramètres système](/fr/docs/using-gladys/system-settings).

## Pages liées

- [Appareils](/fr/docs/using-gladys/devices)
- [Maisons et pièces](/fr/docs/using-gladys/houses-and-rooms)
- [Paramètres système](/fr/docs/using-gladys/system-settings)
