---
id: gauge
title: Afficher une jauge sur le tableau de bord
description: "Ajoutez une jauge à votre tableau de bord Gladys Assistant pour afficher la valeur actuelle d'un capteur entre son minimum et son maximum."
sidebar_label: Jauge
---

Vous pouvez afficher une jauge sur le tableau de bord.

![Jauge](../../../../../static/img/docs/fr/dashboard/gauge/gauge.png)

Cette jauge affiche la valeur actuelle du capteur, entre le minimum et le maximum défini au niveau du capteur.

:::note
Si vous avez créé le capteur vous-même dans l'intégration MQTT, vous pouvez modifier vous-même les valeurs minimum et maximum.

Sinon, c'est la responsabilité de l'intégration de définir correctement les valeurs minimum et maximum.

Si les valeurs minimum et maximum ne sont pas correctement définies, n'hésitez pas à venir sur le forum pour en discuter !
:::

## Pré-requis

Vous devez avoir configuré au moins un capteur envoyant des données dans Gladys.

## Configuration

Ouvrez le tableau de bord et [ajoutez un widget](/fr/docs/dashboard/intro#modifier-le-tableau-de-bord).

Ajoutez un widget "Jauge" :

![Ajouter le widget jauge à Gladys](../../../../../static/img/docs/fr/dashboard/gauge/add-widget.png)

Ensuite, sélectionnez le capteur que vous voulez afficher :

![Sélectionnez le capteur à afficher](../../../../../static/img/docs/fr/dashboard/gauge/configure-widget.png)

Cliquez sur "Sauvegarder", c'est bon !
