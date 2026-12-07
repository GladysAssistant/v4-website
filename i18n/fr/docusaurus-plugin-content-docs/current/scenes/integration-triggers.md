---
id: integration-triggers
title: Déclencheurs fournis par les intégrations
description: "Utilisez les déclencheurs de scène ajoutés par les intégrations communautaires dans Gladys Assistant : où les trouver, comment filtrer les évènements et utiliser leurs détails."
sidebar_label: Déclencheurs d'intégration
---

Depuis Gladys 5.1, les [intégrations communautaires](/fr/docs/integrations/community-integrations) peuvent ajouter leurs propres déclencheurs à l'éditeur de scènes, pour des évènements qui ne sont pas un état d'appareil : un objet détecté par une caméra, une sonnette actionnée, un tag scanné…

## Les trouver dans l'éditeur

Quand vous ajoutez un déclencheur à une scène, le sélecteur affiche une catégorie **Intégrations**. Elle liste les déclencheurs déclarés par les intégrations que vous avez installées. Un déclencheur y apparaît sous le nom donné par son intégration, et sa carte affiche la description rédigée par l'intégration.

## Les filtres

Un déclencheur peut avoir des champs. Ce sont des filtres : la scène ne se lance que pour les évènements qui y correspondent. Par exemple, un déclencheur « Objet détecté » peut demander une caméra et les types d'objets auxquels réagir.

- Un champ laissé vide accepte n'importe quelle valeur.
- Un champ à choix multiples accepte n'importe lequel des choix sélectionnés.
- Les champs obligatoires ne peuvent pas rester vides.

Le choix d'appareils dans un champ provient des appareils de l'intégration.

## Utiliser les détails de l'évènement

Certains déclencheurs transmettent des détails aux actions de la scène. La carte les liste sous « Informations transmises aux actions de la scène ». Pour les utiliser dans un champ texte d'une action, tapez `{{` et choisissez le détail dans la liste. Voir les [variables de scène](/fr/docs/scenes/variables).

Par exemple, une scène déclenchée par une détection de caméra peut vous envoyer un message avec le type d'objet et la zone.

## Quand un déclencheur ne peut pas se lancer

La carte d'un déclencheur affiche un avertissement quand il ne peut pas se déclencher :

- L'intégration est arrêtée : le déclencheur refonctionne quand l'intégration tourne.
- L'intégration n'est plus installée : réinstallez-la pour que le déclencheur se déclenche.
- La version installée de l'intégration ne fournit plus ce déclencheur.

Gladys ne retire jamais un tel déclencheur de votre scène toute seule : c'est vous qui décidez de le supprimer ou de le garder.

## Créer les vôtres

Les développeurs peuvent déclarer des déclencheurs et des actions dans leur intégration, voir [Créer une intégration externe](/fr/docs/dev/external-integrations). Les actions fournies par les intégrations sont décrites dans [Actions fournies par les intégrations](/fr/docs/scenes/integration-actions).
