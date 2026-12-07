---
id: energy-price-condition
title: Condition sur le prix de l'électricité
description: "Continuez une scène Gladys Assistant seulement quand le prix actuel du kWh de votre contrat d'électricité est inférieur, supérieur ou égal à un seuil que vous fixez."
sidebar_label: Condition prix de l'électricité
---

Cette condition compare le prix actuel du kWh de votre électricité à un seuil. Si la comparaison est vraie, la scène continue. Sinon, elle s'arrête à cette action. Usage typique : lancer le lave-vaisselle ou recharger la voiture seulement quand l'électricité est bon marché (heures creuses, jour de couleur avantageuse, prix spot bas).

![Une scène qui lance le lave-vaisselle dès que le prix passe sous 0,15 par kWh](../../../../../static/img/articles/gladys-assistant-5-2/06-energy-scene-fr.webp)

Dans le sélecteur d'actions, elle se trouve dans la catégorie « Conditions » sous le nom « Condition sur le prix de l'électricité ».

## Prérequis

Un contrat d'énergie sur votre compteur électrique, créé dans l'[intégration Suivi d'énergie](/fr/docs/integrations/energy-monitoring) (onglet « Contrats »). Le prix vient du contrat actif sur le compteur au moment où l'action s'exécute. Sans aucun contrat, l'éditeur affiche « Aucun contrat d'énergie : créez-en un dans l'intégration Suivi d'énergie. »

Pour lancer une scène quand le prix change, utilisez le [déclencheur prix de l'électricité](/fr/docs/scenes/energy-price-trigger). Le même prix est affiché dans le [widget prix de l'énergie du tableau de bord](/fr/docs/dashboard/energy-price).

## Champs

- **Compteur électrique** : le compteur dont le prix est lu. « Compteur principal » (par défaut) suit votre compteur principal : un changement de tarif (un nouveau contrat sur le compteur) ne demande aucune modification de la scène. Avec plusieurs compteurs, chacun est listé avec le nom de son contrat actif.
- **Continuer si le prix est** : l'opérateur : « égal à », « différent de », « supérieur à », « supérieur ou égal à », « inférieur à » (par défaut) ou « inférieur ou égal à ».
- **Seuil (par kWh)** : le prix à comparer, un nombre comme `0.20`. La devise affichée à côté du champ est celle du contrat.

## Ce qui se passe quand la scène s'exécute

Gladys lit le prix unitaire actuel du compteur et le compare au seuil. La scène s'arrête si :

- la condition n'est pas remplie ;
- le compteur n'a pas de contrat actif à ce moment ;
- le prix actuel est inconnu ;
- le compteur ou le contrat est illisible (supprimé, intégration arrêtée) ;
- le seuil n'est pas un nombre.

La condition ne produit aucune [variable](/fr/docs/scenes/variables).

## Exemple

Lancer le lave-linge aux heures bon marché : déclencheur « Changement de prix de l'électricité » (ou un [déclencheur programmé](/fr/docs/scenes/scheduled-trigger)), condition sur le prix de l'électricité « inférieur à » `0.15`, puis une action « Allumer les prises » sur la prise du lave-linge.

## Limites

- Le prix est comparé par kWh, dans la devise du contrat. Si vous changez de devise, mettez le seuil à jour.
- Seul le prix actuel est comparé, pas le suivant.
