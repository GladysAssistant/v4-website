---
id: weather-alert-trigger
title: Déclencheurs d'alerte météo
description: "Lancez une scène Gladys Assistant quand une alerte météo est déclenchée ou se termine pour votre maison : vent, pluie, orage, canicule, avec une sévérité minimale."
sidebar_label: Alerte météo
---

Deux déclencheurs permettent à une scène de réagir aux alertes météo (orage, vent violent, canicule…) pour votre maison :

- **Alerte météo déclenchée** : quand une alerte météo commence ou s'aggrave.
- **Alerte météo terminée** : quand une alerte météo se termine.

Vous les trouvez dans la catégorie « Météo » du sélecteur de déclencheurs.

## Prérequis

- Une intégration météo installée et configurée, qui fournit les alertes. Voir le [widget météo](/fr/docs/dashboard/weather).
- Votre maison doit avoir une localisation (latitude et longitude). Gladys ne vérifie que les alertes des maisons qui en ont une.

## Paramètres

- **Maison** : la maison dont vous voulez suivre les alertes météo.
- **Type d'alerte** : « Tous les types d'alerte », ou l'un des types suivants : « Vent violent », « Pluie-inondation », « Inondation », « Orages », « Neige-verglas », « Canicule », « Grand froid », « Avalanches », « Vagues-submersion », « Brouillard ».
- **Sévérité minimale** : la scène ne se lance que pour les alertes au moins aussi sévères que ce niveau : « Mineure (bleu) », « Modérée (jaune) », « Sévère (orange) » ou « Extrême (rouge) ». La valeur par défaut est « Mineure (bleu) » : toutes les alertes correspondent.

## Quand se lance-t-elle ?

Gladys vérifie la météo de vos maisons toutes les 30 minutes, ou dès que l'intégration météo signale un changement.

- « Alerte météo déclenchée » se lance quand une nouvelle alerte apparaît, ou quand une alerte existante devient plus sévère.
- « Alerte météo terminée » se lance quand une alerte n'est plus présente dans la météo.
- Quand une alerte devient seulement moins sévère sans disparaître, rien ne se lance.

Bon à savoir :

- La première vérification après le démarrage de Gladys enregistre seulement les alertes en cours. Si Gladys redémarre pendant une alerte, la scène n'est pas relancée.
- Si aucune intégration météo n'est disponible, ou si elle est en panne, rien ne se lance et l'état précédent est conservé.
- Gladys n'interroge la météo pour les alertes que si au moins une scène active utilise l'un de ces déclencheurs.

## Exemple

Pour baisser les volets quand une alerte de vent sévère commence, créez une scène avec un déclencheur « Alerte météo déclenchée », choisissez votre maison, « Vent violent » et « Sévère (orange) », puis ajoutez les actions qui ferment les volets. Une seconde scène avec un déclencheur « Alerte météo terminée » peut les rouvrir.
