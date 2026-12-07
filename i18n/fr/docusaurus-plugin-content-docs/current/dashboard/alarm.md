---
id: alarm
title: Comment configurer le mode alarme ?
description: "Créez un véritable système d'alarme avec Gladys Assistant : modes armé, désarmé, partiel et panique, délai d'armement, code et stratégies par scènes."
sidebar_label: Alarme
---

Dans Gladys, il est possible de configurer un véritable système d'alarme.

## Configurer le tableau de bord

Sur le tableau de bord, vous pouvez ajouter un widget "Alarme" :

![Alarme tableau de bord](../../../../../static/img/docs/fr/dashboard/alarm/alarm-dashboard.jpg)

L'alarme dans Gladys a 4 modes :

- **Armée** : La maison est armée. Mode utile quand vous êtes absent de la maison.
- **Désarmée** : La maison est désarmée, l'alarme n'est pas active.
- **Armement partiel** : Ce mode est pratique pour faire un "mode nuit" ou un "mode sieste". Vous êtes à la maison et vous souhaitez surveillez uniquement l'extérieur de la maison mais pas l'intérieur pour pouvoir continuer à vous déplacer.
- **Mode panique** : Un intru est dans la maison et vous voulez déclencher l'alarme, peut-être envoyer un message automatique à un proche ?

Maintenant que vous avez compris les différents modes, il faut configurer des scènes pour mettre en place votre stratégie d'alarme.

## Configurer le délai d'armement et le code de l'alarme

Il y a 2 paramètres à définir dans les paramètres de la maison ("Paramètres" -> "Maisons")

![Alarme maison paramètres](../../../../../static/img/docs/fr/dashboard/alarm/alarm-house-settings.jpg)

- **Code de l'alarme** : Si vous utilisez le "mode tablette", Gladys affichera un clavier numérique sur ces tablettes quand l'alarme est armée. Le code défini ici servira à désactiver l'alarme. Nous parlerons de ce mode tablette plus bas dans ce tutoriel.
- **Délai avant l'armement** : Si vous voulez laisser un délai avant l'armement de l'alarme (entre 5 secondes et 1 minute), vous pouvez le configurer ici. Cela vous permet de sortir de la maison avant que l'alarme soit active.

## Configurer des scènes

Maintenant, il va falloir dire à Gladys ce que le mode alarme va faire.

Les six déclencheurs d'alarme sont décrits dans [Déclencheurs de l'alarme](/fr/docs/scenes/alarm-trigger).

La première scène à créer, c'est une scène qui se déclenchera quand l'armement de l'alarme est en cours.

Par exemple, vous pouvez vous envoyer un message Telegram quand l'alarme est en cours d'armement, ou faire un signal sonore dans la maison, faire clignoter les lumières, tout est possible !

![Alarme armement en cours...](../../../../../static/img/docs/fr/dashboard/alarm/alarm-arming.jpg)

Ensuite, le scénario le plus important: que faire en cas d'intrusion ?

Vous pouvez créer une scène sur plusieurs déclencheurs:

- "Quand un mouvement est détecté dans le salon"
- "Quand un mouvement est détecté dans la cuisine"
- "Quand la porte d'entrée est ouverte"

![Alarme mouvement scènes](../../../../../static/img/docs/fr/dashboard/alarm/alarm-scene-motion.jpg)

Puis ajouter une condition "ET que l'alarme est en mode armée" :

![Alarme condition de scène](../../../../../static/img/docs/fr/dashboard/alarm/alarm-condition.jpg)

Si cette condition est vérifie, la scène continuera et vous pouvez ensuite vous envoyer un message Telegram, vous envoyez une image de caméra via Telegram, déclencher une alerte sonore dans la maison, etc...

Si quelqu'un s'introduit chez vous, il va peut-être essayer de déverouiller Gladys via vos tablettes au mur.

Il est possible de tester 3 codes avant que le clavier se bloque pour 5 minutes, et au bout de 3 codes échoués, ce déclencheur de scène sera appelé :

![Alarm mauvais code scène](../../../../../static/img/docs/fr/dashboard/alarm/wrong-alarm-code.jpg)

Vous pouvez créer une scène sur ce déclencheur qui vous préviendras par message.

## Mode tablette

Si vous avez une tablette au mur chez vous, vous pouvez la déclarer à Gladys via le bouton "Mode tablette" :

![Mode tablette](../../../../../static/img/docs/fr/dashboard/alarm/alarm-tablet-mode-button.jpg)

En cliquant sur ce bouton, vous verrez un formulaire qui vous invite à renseigner la maison dans laquelle cette tablette est située.

Gladys vous demande cette information pour savoir quand elle devra "verrouiller" la tablette :

![Mode tablette configuration](../../../../../static/img/docs/fr/dashboard/alarm/alarm-tablet-mode-config.jpg)

Je le précise sur cet écran, si vous voulez que votre tablette soit en plein-écran (et le reste), vous pouvez ajouter un paramètre à l'URL: `?fullscreen=force`.

Ce "plein écran forcé" n'a pas de rapport avec le mode tablette, l'un et l'autre sont entièrement indépendant.

Pour configurer une tablette murale en une étape, ouvrez le menu « Mode tablette » et choisissez la maison de la tablette : Gladys affiche une URL prête à l'emploi, que vous pouvez copier. Utilisez-la comme page de démarrage de la tablette (dans Fully Kiosk, par exemple) :

```
/dashboard/<tableau>?tablet_mode_house=<maison>&fullscreen=force
```

À l'ouverture de la page, Gladys active le mode tablette pour cette maison, comme si vous aviez sauvegardé le menu vous-même. Vous pouvez laisser le paramètre dans l'URL indéfiniment : rouvrir la page ne change rien si la tablette est déjà en mode tablette. Le paramètre est ignoré sur un écran de moins de 768px et quand vous utilisez Gladys via Gladys Plus. Si la maison est inconnue, une erreur s'affiche sur le tableau de bord.

Pour désactiver le mode tablette, ouvrez le menu « Mode tablette » sur cette tablette et choisissez « Mode tablette désactivé ». Retirez aussi le paramètre de l'URL, sinon il réactivera le mode tablette.

Quand l'alarme sera armée, automatiquement Gladys ira chercher toutes les tablettes de la maison, et les verrouillera.

Ces tablettes afficherons un clavier numérique qui vous permettra de déverrouiller l'alarme :

![Mode tablette code numérique](../../../../../static/img/docs/fr/dashboard/alarm/alarm-tablet-mode-locked.jpg)

Ce clavier est une alternative aux claviers physique, mais vous pouvez tout à fait utiliser un vrai clavier physique Zigbee et faire une scène qui désarme l'alarme quand ce clavier est utilisé.

Vous pouvez aussi entièrement vous passer de ces claviers et désarmer l'alarme via votre téléphone via le widget "Alarme".
