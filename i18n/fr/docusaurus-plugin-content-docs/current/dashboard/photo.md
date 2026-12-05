---
id: photo
title: "Widget photo"
description: "Affichez une photo ou un diaporama sur le tableau de bord de Gladys Assistant, depuis n'importe quelle adresse web, y compris des photos de votre NAS local, même à distance avec Gladys Plus."
sidebar_label: Photo
---

Le widget « Photo » affiche une photo, ou un diaporama de plusieurs, sur votre tableau de bord.

Les images sont téléchargées par votre Gladys, pas par votre navigateur. Une photo hébergée sur un NAS de votre réseau local est donc affichée même quand vous ouvrez votre tableau de bord depuis l'extérieur, via Gladys Plus.

Avec plusieurs photos, le widget affiche des flèches précédent / suivant et un point par photo pour aller à l'une d'elles, et change de photo tout seul.

## Prérequis

Chaque photo a besoin d'une adresse web (URL) que votre Gladys peut atteindre, en `http://` ou `https://`, par exemple `https://mon-nas.local/photos/vacances.jpg`. L'adresse doit pointer directement vers un fichier image.

## Configuration

Allez sur le tableau de bord et cliquez sur « Éditer ». Ajoutez ensuite un widget « Photo » (voir [le tableau de bord](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition). L'éditeur propose :

| Option | Ce qu'elle fait |
| --- | --- |
| « Nom du widget (optionnel) » | Un titre affiché en haut du widget (« Ex : Vacances 2025 »). Vide : pas de titre. |
| « Photos » | La liste des photos. Pour chacune, l'adresse de l'image et une légende facultative (« Légende (optionnelle) »), avec un aperçu et un bouton corbeille pour la retirer. « Ajouter une photo » ajoute une ligne. |
| « Affichage de l'image » | « Remplir (recadrer) » : la photo remplit le widget et est recadrée si besoin. « Contenir (image entière) » : la photo entière est affichée. |
| « Diaporama (secondes) » | Le délai avant la photo suivante, de 0 à 3600 secondes. 10 par défaut. 0 désactive le diaporama. Recommandé : 10 à 30 secondes. |
| « Afficher les légendes » | Affiche la légende sur la photo. Activé par défaut. |

Cliquez sur « Sauvegarder » quand vous avez terminé.

## Limites

- Sans photo, le widget affiche « Aucune photo configurée. ». Si une image ne peut pas être chargée : « Impossible de charger cette image. ».
- L'adresse doit être en `http://` ou `https://` et répondre directement avec une image (JPEG, PNG, GIF, WebP, AVIF ou BMP). Une redirection vers une autre adresse n'est pas suivie, et une page qui n'est pas une image est refusée.
- Les adresses de la machine Gladys elle-même (`localhost`, `127.0.0.1`) et les adresses lien-local sont refusées. Les adresses de votre réseau local (`192.168.x.x`...) sont autorisées.
- L'image source peut peser jusqu'à 25 Mo et doit répondre en moins de 15 secondes. Gladys la redimensionne à 800 x 400 pixels au plus avant de l'envoyer au tableau de bord : le widget sert à l'affichage, pas à voir des photos en pleine résolution.
- Le diaporama ne démarre qu'à partir de deux photos.
