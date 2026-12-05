---
id: set-device-value-action
title: Contrôler un appareil
description: "Contrôlez n'importe quel appareil depuis une scène Gladys Assistant : envoyez une valeur fixe, un choix dans une liste, une couleur, un texte ou une valeur calculée."
sidebar_label: Contrôler un appareil
---

Cette action envoie une commande à n'importe quel appareil contrôlable : régler un variateur à 40 %, un thermostat à 21 °C, fermer un volet, choisir le mode d'une climatisation, afficher un texte sur un écran. Dans le sélecteur d'actions, elle se trouve dans la catégorie « Appareils & lumières » sous le nom « Contrôler un appareil ».

## Champs

- **Appareil** (obligatoire) : la caractéristique de l'appareil à contrôler. Les caractéristiques en lecture seule (capteurs) ne sont pas proposées.
- Onglet **Simple** ou **Calculée** : la façon de donner la valeur. Les deux onglets sont masqués pour une caractéristique de type texte, qui prend toujours du texte libre.

### Valeur simple

Le contrôle dépend de la caractéristique choisie :

- un interrupteur pour les caractéristiques marche/arrêt (interrupteur binaire, boost d'un chauffe-eau, etc.) ;
- un sélecteur de couleur pour la couleur d'une lumière ;
- des boutons pour l'état d'un volet ou d'un rideau ;
- une liste dédiée pour le mode fil pilote d'un radiateur, le mode d'un chauffe-eau, et le mode et les réglages d'un ventilateur ;
- une liste de valeurs nommées pour les caractéristiques qui ont un ensemble de valeurs connu (état d'une serrure, mode d'un aspirateur, mode d'une sirène...). Le lien « Saisir une valeur personnalisée » permet de taper une autre valeur, et « Choisir dans la liste des valeurs » ramène la liste ;
- sinon un champ pour la valeur, avec son unité, et un curseur entre le minimum et le maximum de la caractéristique (luminosité, température, volume...).

### Valeur calculée

À la place d'une valeur fixe, entrez un calcul basé sur des [variables de scène](/fr/docs/scenes/variables). Tapez `{{` pour insérer une variable, par exemple la température relevée par une action « Récupérer le dernier état ». Vous pouvez utiliser des opérateurs et des fonctions : voir [Fonctions mathématiques disponibles](/fr/docs/scenes/math-functions).

### Texte

Pour une caractéristique de type texte (un message à afficher sur une télévision, un capteur virtuel de texte...), saisissez le texte et tapez `{{` pour insérer des variables. Aucun calcul n'est fait.

## Ce qui se passe quand la scène s'exécute

La valeur est envoyée à l'appareil. Une valeur calculée doit donner un nombre fini : si la formule ne peut pas être évaluée ou ne donne pas un nombre, la scène est interrompue au lieu de continuer avec l'ancienne valeur. Une caractéristique de type texte ne doit pas être vide, sinon la scène est aussi interrompue.

L'action ne produit aucune variable.

## Exemple

Régler la luminosité d'une lampe du salon à partir de la valeur d'un capteur :

1. Ajoutez une action « Récupérer le dernier état » sur un capteur de luminosité.
2. Ajoutez une action « Contrôler un appareil » sur la luminosité de la lampe, dans l'onglet « Calculée », et entrez la valeur du capteur, par exemple `round({{0.0.last_value}} / 2)`. Tapez `{{` dans le champ pour choisir la variable exacte.

## Limites

- Une action contrôle une seule caractéristique. Pour contrôler plusieurs lumières ou prises à la fois, voir [Allumer/éteindre la lumière dans une scène](/fr/docs/scenes/turn-on-off-the-lights-action) et [Allumer/éteindre des prises télécommandées dans une scène](/fr/docs/scenes/turn-on-off-the-switches-action).
- Pour changer le planning hebdomadaire suivi par un thermostat, utilisez [Changer le planning des thermostats](/fr/docs/scenes/thermostat-schedule-action).
