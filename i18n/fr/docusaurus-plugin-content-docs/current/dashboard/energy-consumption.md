---
id: energy-consumption
title: "Widget consommation énergétique"
description: "Affichez le coût et la consommation de vos compteurs électriques sur le tableau de bord de Gladys Assistant, par jour, mois ou année, avec la période de facturation de votre fournisseur."
sidebar_label: Consommation énergétique
---

Le widget « Consommation Énergétique » affiche ce que coûte votre électricité, ou le nombre de kWh consommés, sous forme de graphique en barres que vous parcourez par jour, mois ou année.

![Le widget de consommation énergétique sur le tableau de bord](../../../../../static/img/docs/fr/configuration/energy-monitoring/dashboard-energy-widget.png)

Il affiche :

- trois boutons, « Année », « Mois » et « Jour », pour choisir l'échelle du graphique ;
- des flèches et un calendrier pour passer à la période précédente ou suivante, ou aller à une date ;
- un sélecteur entre « Coût (€) » et « Consommation (kWh) » ;
- le total de la période (« Coût total sur la période » ou « Consommation totale sur la période ») ;
- une série de barres empilées par appareil sélectionné, avec son infobulle.

Le widget est disponible depuis Gladys 5.2.

## Prérequis

Le widget lit le coût calculé par l'intégration Suivi de l'énergie : il vous faut au moins un appareil avec sa consommation et un contrat d'énergie sur son compteur. Suivez d'abord le [guide du suivi de l'énergie](/fr/docs/integrations/energy-monitoring) (contrats, puis recalcul de l'historique).

## Configuration

Allez sur le tableau de bord et cliquez sur « Éditer ». Ajoutez ensuite un widget « Consommation Énergétique » (voir [le tableau de bord](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition). L'éditeur propose :

| Option | Ce qu'elle fait |
| --- | --- |
| « Nom du widget (optionnel) » | Un titre affiché en haut du widget (« Nom affiché sur le tableau de bord »). Vide : pas de titre. |
| « Sélectionner un appareil de consommation énergétique » | Un ou plusieurs appareils à afficher. Seuls les appareils qui ont un coût de consommation par 30 minutes sont listés. Plusieurs appareils sont empilés dans le même graphique. |
| Une couleur par appareil | « Sélectionner la couleur du graphique » avec un appareil, « Sélectionner la couleur pour ... » avec plusieurs. |
| « Jour de départ de la période de facturation » | Le jour du mois où commence votre période de facturation (de 1 à 31, 1 par défaut). Les vues mensuelle et annuelle vont alors de ce jour au même jour de la période suivante (du 5 au 5), afin de les comparer à votre facture. Si un mois est plus court que ce jour, la période démarre le dernier jour du mois. Quand le jour n'est pas le 1er, la plage exacte s'affiche sous le calendrier. |
| « Afficher l'abonnement » | Ajoute au graphique le coût mensuel de l'abonnement du contrat du compteur, en série grise, à côté de la consommation. |

Un aperçu du widget s'affiche en bas de l'éditeur. Cliquez sur « Sauvegarder » quand vous avez terminé.

## Limites

- Sans appareil sélectionné, ou sans donnée pour la période affichée, le widget affiche « Aucune donnée de consommation énergétique disponible pour cette période ». En cas de problème de chargement : « Erreur lors du chargement des données de consommation énergétique ».
- Quand le widget affiche des coûts, l'abonnement ajouté est celui d'un seul compteur : le compteur du premier appareil sélectionné. Avec plusieurs compteurs, créez un widget par compteur.
- La période (jour, mois, année), la date et le mode « Coût » ou « Consommation » ne sont pas enregistrés : le widget s'ouvre sur le mois en cours, en coût.
- Le prix du moment est affiché par le [widget prix de l'électricité](/fr/docs/dashboard/energy-price).
