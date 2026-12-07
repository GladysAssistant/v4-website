---
id: music
title: "Widget lecteur de musique"
description: "Contrôlez une enceinte depuis le dashboard de Gladys Assistant : pochette, titre, progression, lecture, aléatoire, répétition, volume, file d'attente et recherche."
sidebar_label: Musique
---

Le widget « Musique » est le lecteur d'une enceinte ou d'un appareil de musique : vous voyez ce qui est joué et vous le contrôlez, sans quitter le dashboard.

![Le widget musique : la pochette, le titre, la progression et les contrôles](../../../../../static/img/articles/gladys-assistant-5-3/01-music-player-fr.webp)

Depuis Gladys 5.3, il affiche :

- la pochette, le titre, l'artiste et l'album du morceau en cours ;
- une barre de progression que vous pouvez faire glisser pour avancer ou reculer. Une radio en direct affiche un badge « En direct » à la place ;
- lecture / pause, précédent et suivant ;
- la lecture aléatoire et la répétition (désactivée, tout ou un seul morceau) ;
- le volume, et un bouton muet ;
- la file d'attente et une recherche, dans un panneau qui s'ouvre par-dessus le tableau de bord (depuis le bas de l'écran sur un téléphone).

Un contrôle n'est affiché que si le lecteur le propose : un lecteur qui n'a que lecture, pause et volume n'affiche que ceux-là.

## Prérequis

Il vous faut un appareil de la catégorie musique, créé par une intégration. Les lecteurs de musique sont publiés par la communauté : par exemple [Sonos](/fr/docs/integrations/external/sonos/), [Google Cast](/fr/docs/integrations/external/google-cast/), Spotify, Jellyfin, Plex, Volumio, MPD, Lyrion ou Yamaha MusicCast. Voir les [intégrations de la communauté](/fr/docs/integrations/community-integrations).

Les intégrations Sonos et Google Cast intégrées à Gladys sont dépréciées : installez leur remplaçante de la communauté et migrez vos enceintes, voir les [intégrations dépréciées](/fr/docs/integrations/deprecated-integrations).

Seuls les lecteurs auxquels on peut demander de jouer sont proposés dans l'éditeur du widget. Un appareil qui ne sait que jouer des notifications n'y figure pas : c'est le cas de l'intégration [AirPlay](/fr/docs/integrations/airplay) intégrée à Gladys, qui ne joue que des annonces (l'action « [Parler sur une enceinte](/fr/docs/scenes/play-notification-action) » des scènes).

## Configuration

Allez sur le dashboard et cliquez sur « Éditer ». Ajoutez ensuite un widget « Musique » (voir [le dashboard](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition).

Le widget n'a qu'une seule option : « Sélectionner l'appareil à contrôler ». Choisissez le lecteur, puis cliquez sur « Sauvegarder ».

## Utiliser le lecteur

Deux boutons, au bout de la ligne du volume, ouvrent un panneau qui ne change jamais la taille de la carte :

- « File d'attente » : les morceaux à venir, avec le morceau en cours mis en avant. Touchez un morceau pour y aller.

![La file d'attente du lecteur](../../../../../static/img/articles/gladys-assistant-5-3/02-music-queue-fr.webp)

- « Rechercher » (ou « Parcourir ») : saisissez un artiste, un album, une playlist ou une radio dans « Titres, artistes, playlists… », touchez un résultat pour le jouer, ou le bouton « + » pour l'ajouter à la file d'attente. Un album ou une playlist peut être ouvert, ou joué en entier.

![Rechercher dans le catalogue du lecteur](../../../../../static/img/articles/gladys-assistant-5-3/03-music-search-fr.webp)

Ces panneaux n'apparaissent que si l'intégration du lecteur les gère. Si l'intégration est arrêtée, le widget affiche « L'intégration est indisponible. Le dernier état connu est affiché. ».

## Limites

- Si le lecteur refuse une commande, le widget affiche « Le lecteur n'a pas pu exécuter la commande. ». S'il ne répond pas à temps : « Le lecteur n'a pas répondu. ».
- Le lecteur ne signale sa position que lorsqu'il se passe quelque chose (pause, déplacement, nouveau morceau) : entre deux signalements, la barre de progression est calculée par le dashboard.
- Aucun historique n'est conservé pour les états d'un lecteur : un appareil de musique ne peut donc pas être tracé sur un graphique.

Pour lancer une playlist depuis une scène, voir l'action « Lancer une musique sur une enceinte » dans [les scènes](/fr/docs/scenes/play-media-action).
