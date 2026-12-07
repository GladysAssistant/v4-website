---
id: homekit
title: Connecter Gladys à HomeKit et utiliser Siri
description: "Connectez Gladys Assistant à Apple HomeKit et pilotez vos appareils avec Siri : scannez le QR code, ajoutez Gladys comme pont HomeKit et importez vos appareils."
sidebar_label: HomeKit
---

## Côté Gladys

Pour connecter votre instance Gladys à HomeKit, rendez-vous dans le menu `Intégrations` puis cliquez sur `HomeKit`.

Vous y trouverez un QR code qui permettra à l’application Maison d’ajouter Gladys comme pont HomeKit.

## Application Maison (Home)

Sur votre iPhone, iPad ou iPod Touch, ouvrez l'application **Maison**.

1. Cliquez en haut à droite sur `+` puis sélectionnez `Ajouter un accessoire`.
2. Scannez le **QR code** affiché dans l’intégration HomeKit de Gladys.
3. L'application va détecter Gladys comme un **pont HomeKit** et ajouter automatiquement tous les appareils compatibles.

Lors de cette première connexion, l'application vous demandera d’attribuer chaque appareil à une pièce. Vous pouvez sélectionner une pièce existante ou en créer une nouvelle.

Vous pouvez désormais **contrôler vos appareils via l’application Maison ou vocalement avec Siri** 🗣️✨

## Appareils compatibles

Gladys expose tous les appareils qui ont au moins une fonctionnalité connue de HomeKit :

- 💡 Ampoules (On/Off, luminosité, couleur, température de couleur)
- 🔌 Prises et interrupteurs (On/Off), et sirènes (affichées comme un interrupteur)
- 🌡️ Capteurs de température, d'humidité et de luminosité
- 🚪 Capteurs d'ouverture (portes, fenêtres…), de mouvement, de présence, de fuite, de fumée, de monoxyde de carbone et de dioxyde de carbone
- 🌬️ Qualité de l'air : l'indice de qualité de l'air et les densités de PM2.5, PM10, NO2, O3 et SO2 sont regroupés dans un seul capteur de qualité de l'air HomeKit
- 🔒 Serrures
- 🔥 Thermostats (température cible, mode, état de fonctionnement) et climatiseurs (marche/arrêt, mode, température cible)
- 🌀 Ventilateurs (vitesse, On/Off, oscillation, sens)
- 🪟 Volets roulants et rideaux
- 🔘 Boutons (appui simple, double et long)
- 🔋 Niveau de batterie et alerte de batterie faible
- 🚨 L'alarme de chaque maison (armée, partiellement armée, désarmée)

Les fonctionnalités d'un appareil que HomeKit ne connaît pas sont ignorées, le reste de l'appareil est exposé. Un thermostat qui a aussi un capteur de température affiche la température dans le même accessoire HomeKit.

Nous ajoutons régulièrement de nouveaux types d’appareils en fonction des besoins de la communauté. N’hésitez pas à faire vos suggestions sur [le forum Gladys](https://community.gladysassistant.com/) !

## Ajouter de nouveaux appareils après la connexion initiale

Si vous ajoutez un appareil dans Gladys après avoir connecté HomeKit :

- S’il est **compatible**, il sera automatiquement ajouté à HomeKit, dans une **pièce par défaut**. Vous pourrez ensuite le déplacer dans la pièce souhaitée.
- Si le nouvel appareil **n’apparaît pas**, vous pouvez redémarrer l’intégration HomeKit en cliquant sur le bouton `Relancer`, puis patienter quelques secondes le temps que le pont redémarre.

## Choisir les appareils exposés

Par défaut, Gladys expose tous les appareils compatibles. Pour choisir ceux qui apparaissent dans l'application Maison, sélectionnez « Exposer uniquement les appareils sélectionnés » sur la page HomeKit, choisissez les appareils dans la liste, puis cliquez sur « Enregistrer les appareils exposés ». L'alarme de chaque maison figure dans la même liste, avec la mention « Alarme ». Le pont HomeKit redémarre automatiquement et votre appairage est conservé.

Sélectionnez « Exposer tous les appareils compatibles » pour revenir au comportement par défaut.

## L'application Maison ne trouve pas Gladys

Si l'application Maison peine à trouver le pont Gladys, votre réseau local supporte peut-être mal la façon dont il est annoncé (mDNS). Sur la page HomeKit, changez l'annonceur mDNS : les choix sont `avahi`, `bonjour-hap` (par défaut), `ciao` et `resolved`. Cliquez sur « Enregistrer », patientez quelques secondes le temps que le service HomeKit redémarre, puis ajoutez de nouveau Gladys dans l'application Maison.

## Réinitialiser le pont

Si le problème persiste, cliquez sur « Réinitialiser » sur la page HomeKit. Gladys réinitialise le pont : vous devez **supprimer le pont Gladys de l'application Maison et l'ajouter de nouveau** en scannant le QR code.

🛠️ Besoin d’aide ? Rendez-vous sur [le forum de la communauté](https://community.gladysassistant.com/), on est là pour vous aider !
