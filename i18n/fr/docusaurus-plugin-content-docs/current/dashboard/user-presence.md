---
id: user-presence
title: "Widget Présence des utilisateurs"
description: "Affichez sur le dashboard Gladys Assistant qui est à la maison et qui est parti, et définissez la présence de chaque utilisateur depuis les scènes, avec n'importe quelle source."
sidebar_label: Présence utilisateur
---

Le widget « Utilisateurs présents » affiche quels utilisateurs sont à la maison et lesquels sont absents.

![Tableau de bord présence utilisateur](../../../../../static/img/docs/fr/scenes/user-presence/dashboard-box.jpg)

Pour chaque utilisateur, le widget affiche l'avatar, le prénom et un badge :

- **A la maison** (vert) : l'utilisateur est à la maison.
- **Absent (il y a 2 heures)** (rouge) : l'utilisateur est parti, et depuis quand.
- **Jamais vu à la maison** (rouge) : Gladys n'a jamais vu cet utilisateur à la maison.

Les badges se mettent à jour en direct quand une présence change.

## Configuration

Allez sur le dashboard, passez en mode édition et ajoutez le widget « Utilisateurs présents ». Le fonctionnement général de l'édition est décrit dans [la page du dashboard](/fr/docs/dashboard/intro).

Le widget a une seule option : les **utilisateurs** à afficher. Choisissez un ou plusieurs utilisateurs dans la liste. Sans sélection, le widget affiche « Il n'y a aucun utilisateur sélectionné. Vous pouvez éditer cette box pour sélectionner des utilisateurs à afficher. »

Cliquez sur « Enregistrer » pour appliquer.

## Définir la présence d'un utilisateur

Gladys ne détecte pas la présence toute seule : la présence d'un utilisateur est définie par des scènes. Vous pouvez le faire de deux façons :

- Soit en lançant la scène manuellement quand vous partez ou rentrez de la maison (pratique, mais peut-être un peu contraignant, on veut de l'automatisation !).
- Soit en automatisant la détection de la présence : un bouton dans l'entrée, une détection de mouvement si vous êtes seul chez vous, un petit Tasker qui envoie un message en MQTT quand vous êtes connecté au Wi-Fi de chez vous, un Nut : c'est à vous de décider !

Nous avons des tutoriels pour la [détection Bluetooth](/fr/docs/integrations/bluetooth/) et le [scan réseau](/fr/docs/integrations/lan-manager/).

### Définir l'utilisateur comme « présent à la maison » dans une scène

L'objectif de cette action est de dire à Gladys : « l'utilisateur a été vu à la maison ».

Avec cette information, Gladys pourra :

- Soit émettre un évènement « retour à la maison » si l'utilisateur était absent de la maison avant cela.
- Soit ne rien faire si l'utilisateur était déjà à la maison.

Pour cela, ajoutez l'action « Utilisateur vu à la maison » à une scène, puis choisissez l'**Utilisateur** et la **Maison** :

![Utilisateur vu à la maison](../../../../../static/img/docs/fr/scenes/user-presence/user-seen-at-home.jpg)

### Définir l'utilisateur comme « absent de la maison » dans une scène

L'objectif de cette action est de dire à Gladys : « l'utilisateur n'est pas dans cette maison ».

Avec cette information, Gladys pourra :

- Soit émettre un évènement « départ de la maison » si l'utilisateur était marqué comme « à la maison » avant cela.
- Soit ne rien faire si l'utilisateur n'était pas à la maison, ou pas dans **cette** maison.

Pour cela, ajoutez l'action « Utilisateur parti de la maison » à une scène, puis choisissez l'**Utilisateur** et la **Maison** :

![Utilisateur parti de la maison](../../../../../static/img/docs/fr/scenes/user-presence/user-left-home.jpg)

L'action « Vérifier la présence » le fait pour vous : elle marque un utilisateur comme « parti » quand aucun des appareils sélectionnés n'a été vu à la maison pendant les dernières minutes que vous choisissez.

## Remarque sur l'utilisation des Nuts

Une gestion native des périphériques de présence Bluetooth de type Nut est désormais possible dans l'intégration « Bluetooth » depuis la version 4.10 de Gladys !
