---
id: chart
title: Afficher un graphique sur le tableau de bord
description: "Ajoutez un graphique à votre tableau de bord Gladys Assistant pour visualiser vos capteurs : courbe, barres, aire ou binaire, avec regroupement par intervalle."
sidebar_label: Graphique
---

## Prérequis

Vous devez avoir configuré au moins un capteur envoyant des données dans Gladys.

## Configuration

Ouvrez le tableau de bord et [ajoutez un widget](/fr/docs/dashboard/intro#modifier-le-tableau-de-bord).

Ajoutez un widget "Graphique" :

![Éditer le tableau de bord](../../../../../static/img/docs/fr/dashboard/chart/add-chart.png)

Sélectionnez les appareils que vous souhaitez afficher, puis configurez le reste du widget :

- **Nom** : Sera affiché en haut du widget sur le tableau de bord
- **Type de graphique** : Il est possible d'afficher plusieurs types de graphiques dans Gladys (Ligne, Histogramme, Aire, Ligne droite, Binaire)
- **Afficher les axes** : Nous proposons deux types d'affichage, un affichage plus design sans les axes et un avec les axes
- **Afficher la variation** : Si sélectionné, le graphique affichera la variation relative entre la première et la dernière valeur sur l'intervalle sélectionné

![Configurer le graphique](../../../../../static/img/docs/fr/dashboard/chart/configure-chart.png)

Si vous souhaitez regrouper les données par intervalle de temps, vous pouvez modifier cette option dans les paramètres avancés :

![Regrouper par intervalle de temps](../../../../../static/img/docs/fr/dashboard/chart/group-by.png)

## Parcourir la période

Sous le graphique, une barre d'outils règle la période affichée :

- Le menu de période (par exemple « Dernières 24h ») propose « Dernière heure », « Dernières 12h », « Dernières 24h », « Derniers 3 jours », « Derniers 7 jours », « Derniers 30 jours », « Derniers 3 mois » et « Dernière année ». Un graphique binaire s'arrête à « Dernières 24h ».
- Les flèches « Période précédente » et « Période suivante » font reculer ou avancer dans le temps, une période à la fois.
- « En cours » indique que vous regardez la période actuelle. Quand vous parcourez le passé, ce repère est remplacé par les dates affichées. Cliquez dessus pour « Revenir à maintenant ».

## Agrandir un graphique

Depuis Gladys 5.3.7, un graphique peut être agrandi pour être lu de près. Cliquez sur le bouton « Agrandir le graphique » dans la ligne de titre du widget. Sur téléphone, le graphique s'ouvre dans une feuille, sur ordinateur dans une grande fenêtre.

La vue agrandie affiche :

- la dernière valeur et sa variation, si vous avez activé « Afficher la variation ? » ;
- la même barre de période que le widget. La période est partagée : la vue s'ouvre sur la période du widget, et une période choisie dans la vue reste sur le widget une fois fermée ;
- le graphique, avec ses axes toujours affichés ;
- un tableau des séries, qui sert aussi de légende : pour chaque série, sa couleur, son nom, et ses valeurs « Min », « Moy. », « Max » et « Dernière » sur la période affichée. Cliquez ou touchez une ligne pour masquer ou afficher une série (la dernière série visible ne peut pas être masquée). Un graphique binaire n'a pas de tableau.

Pour zoomer, faites glisser une sélection sur le graphique avec une souris, ou pincez-le avec deux doigts sur un écran tactile. Le tableau suit le zoom. « Réinitialiser le zoom » revient à la période complète. La molette de la souris ne zoome pas : elle fait défiler la page.

Quand les séries ont des unités différentes, la valeur en en-tête utilise uniquement la première série visible, avec sa propre unité.

## Exemples de graphiques

Imaginons que vous souhaitiez afficher la consommation énergétique d'un de vos appareils, le graphique "histogramme" est particulièrement adapté pour cela :

![Affichage histogramme](../../../../../static/img/docs/fr/dashboard/chart/bar.jpg)

Vous pouvez également afficher ces données sous forme d'une courbe "aire", sans les axes pour un affichage plus design :

![Affichage aire sans axes](../../../../../static/img/docs/fr/dashboard/chart/area-without-axes.jpg)

Ou avec les axes pour plus de lisibilité :

![Affichage aire avec axes](../../../../../static/img/docs/fr/dashboard/chart/area-with-axes.jpg)

Les possibilités sont infinies !
