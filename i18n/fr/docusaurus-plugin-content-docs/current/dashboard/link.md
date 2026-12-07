---
id: link
title: "Widget lien"
description: "Ajoutez un widget lien au tableau de bord de Gladys Assistant pour ouvrir Zigbee2MQTT, Tasmota, votre box, votre NAS ou une caméra en un clic, avec un titre et une icône."
sidebar_label: Lien
---

Le widget « Lien » est un bouton sur votre tableau de bord qui ouvre une adresse web dans un nouvel onglet : l'interface de Zigbee2MQTT, d'une prise Tasmota, de votre box, de votre NAS, d'une caméra...

![Le widget lien sur le tableau de bord](../../../../../static/img/articles/gladys-4-78-ai-weekly-home-report/03.jpg)

Il affiche une icône, le titre, et une petite flèche indiquant que le lien s'ouvre en dehors de Gladys. Sans titre, c'est l'adresse elle-même qui est affichée. Le widget est disponible depuis Gladys 4.78.

## Configuration

Allez sur le tableau de bord et cliquez sur « Éditer ». Ajoutez ensuite un widget « Lien » (voir [le tableau de bord](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition).

![La configuration du widget lien](../../../../../static/img/articles/gladys-4-78-ai-weekly-home-report/02.png)

L'éditeur propose :

| Option | Ce qu'elle fait |
| --- | --- |
| « Titre » | Le texte du widget (« Ex : Tasmota - Prise salon »). Vide : l'adresse est affichée à la place. |
| « URL » | L'adresse à ouvrir (« http://192.168.1.50 »). |
| « Icône » | Une des huit icônes : « Lien » (par défaut), « Site web », « Serveur », « Stockage (NAS) », « Réseau Wi-Fi », « Interface web », « Appareil connecté » ou « Maison ». |

Cliquez sur « Sauvegarder » quand vous avez terminé.

## Limites

- Sans adresse, le widget affiche « Aucune URL configurée. ».
- Le lien s'ouvre dans un nouvel onglet de votre navigateur, qui doit pouvoir atteindre l'adresse. Une adresse de votre réseau local (`192.168.x.x`) s'ouvre depuis votre réseau domestique, mais pas depuis l'extérieur sans VPN, même si vous utilisez Gladys via Gladys Plus.
- Le widget ne vérifie pas que l'adresse répond.
