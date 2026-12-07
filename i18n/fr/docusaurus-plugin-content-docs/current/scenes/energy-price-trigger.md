---
id: energy-price-trigger
title: Déclencheur de changement de prix de l'électricité
description: "Lancez une scène Gladys Assistant quand le prix du kWh ou la tranche tarifaire d'un compteur électrique change, par exemple au début des heures pleines ou creuses."
sidebar_label: Prix de l'électricité
---

Le déclencheur « Changement de prix de l'électricité » lance une scène quand le prix actuel du kWh (ou la tranche tarifaire, comme les heures pleines ou creuses) d'un compteur électrique change.

Il est utile pour lancer un gros appareil quand le prix baisse, ou couper les consommations non essentielles quand il monte.

Vous le trouvez dans la catégorie « Énergie » du sélecteur de déclencheurs.

## Prérequis

Votre compteur électrique et son contrat d'énergie doivent être configurés dans [Suivi de l'énergie](/fr/docs/integrations/energy-monitoring). Le prix que Gladys suit est celui du contrat actif sur le compteur.

## Paramètres

- **Compteur électrique** : le compteur à surveiller. Choisissez « Tous les compteurs » pour lancer la scène pour n'importe lequel de vos compteurs.

Le déclencheur suit le contrat actif du compteur : si votre tarif change, la scène continue de fonctionner sans modification.

## Quand se lance-t-il ?

Gladys compare le prix actuel et la tranche tarifaire de chaque compteur avec les dernières valeurs qu'elle a vues. La scène se lance quand l'une d'elles est différente.

- La vérification a lieu toutes les 30 minutes, et aux quarts d'heure pour les contrats dont le tarif change à ces moments-là.
- La première valeur vue pour un compteur est seulement enregistrée. Redémarrer Gladys ne lance jamais la scène.

Voir aussi la [condition sur le prix de l'électricité](/fr/docs/scenes/energy-price-condition), pour vérifier le prix au milieu d'une scène, et le [widget prix de l'électricité](/fr/docs/dashboard/energy-price).
