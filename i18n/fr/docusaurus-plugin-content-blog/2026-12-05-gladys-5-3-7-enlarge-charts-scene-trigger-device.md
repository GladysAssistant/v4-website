---
title: "Gladys Assistant 5.3.7 : des graphiques à agrandir, et des scènes qui savent quel appareil les a déclenchées"
description: "Gladys 5.3.7 ouvre un graphique du tableau de bord en grand, avec ses axes, un tableau min / moyenne / max et un zoom, et transmet aux actions d'une scène l'appareil qui l'a déclenchée. La discussion IA montre maintenant quand Gladys réfléchit, et les intégrations natives dépréciées poussent vers leur remplaçante avant leur suppression début 2027."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-7-fr.jpg
slug: gladys-5-3-7-enlarge-charts-scene-trigger-device
---

Salut à tous !

Nouvelle version de Gladys aujourd'hui, la 5.3.7 🎉

Deux fonctionnalités demandées depuis longtemps sur le forum arrivent dans cette version : **un graphique du tableau de bord s'ouvre maintenant en grand, pour le lire de près**, et **une scène sait maintenant quel appareil l'a déclenchée**.

La discussion IA **montre aussi quand Gladys réfléchit**, et les intégrations natives dépréciées poussent maintenant clairement vers leur remplaçante, avant leur suppression début 2027.

![Un graphique agrandi, les variables du déclencheur dans une scène, et Gladys qui réfléchit dans la discussion, sur téléphone](../../../static/img/articles/gladys-assistant-5-3-7/00-hero-fr.webp)

{/* truncate */}

## Tableau de bord : agrandir un graphique

Un graphique sur un tableau de bord, c'est fait pour un coup d'œil : quelques centimètres de large, souvent sans axes. Les widgets graphiques ont maintenant un bouton **Agrandir le graphique**, qui ouvre le même graphique en grand par-dessus le tableau de bord.

- **La même période que le widget** : changez-la dans la grande vue, le widget la garde une fois fermée. L'ouverture ne coûte aucune nouvelle requête.
- **Les axes sont toujours affichés**, et le graphique prend toute la hauteur disponible.
- **Le tableau des séries sert de légende** : min, moyenne, max et dernière valeur sur ce qui est à l'écran. Un clic sur une ligne affiche ou masque sa série.
- **Zoomer** : faites glisser une sélection à la souris, ou pincez à deux doigts sur téléphone. Le tableau et l'axe vertical suivent la plage zoomée, et un bouton la réinitialise.
- Sur téléphone, la vue s'ouvre en volet depuis le bas de l'écran, et se ferme d'un glissement vers le bas ou avec le bouton « retour ».

![Le graphique agrandi sur ordinateur, avec ses axes et le tableau min / moyenne / max de ses deux séries](../../../static/img/articles/gladys-assistant-5-3-7/01-chart-desktop-fr.webp)

Merci au membre de la communauté qui [l'avait demandé sur le forum](https://community.gladysassistant.com/t/etre-capable-de-zoomer-sur-la-vue-graphique-du-dashboard-pour-lafficher-en-grand/7033) !

## Scènes : savoir quel appareil a déclenché la scène

Pour savoir quelle porte venait de s'ouvrir, il fallait une scène par porte. Une scène démarrée par un déclencheur **Changement d'état de l'appareil** transmet maintenant quatre variables à ses actions :

| Variable | Ce qu'elle contient |
|---|---|
| Nom de l'appareil déclencheur | le nom de l'appareil dont la fonctionnalité a changé |
| Nom de la fonctionnalité déclencheuse | le nom de cette fonctionnalité |
| Nouvelle valeur du déclencheur | la valeur qui a déclenché la scène |
| Valeur précédente du déclencheur | la valeur juste avant |

Tapez `{{` dans un message, un SMS, une requête HTTP, un message MQTT, une action « Demander à l'IA », une formule… et choisissez-les dans la liste. Une seule scène qui surveille toutes vos portes envoie maintenant « La porte du garage vient d'être ouverte » 🎯

![Les variables du déclencheur proposées dans le message d'une scène](../../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-fr.webp)

Les textes d'aide de l'éditeur de scènes le disent aussi : une variable vient d'un bloc placé avant l'action, **ou du déclencheur de la scène**. Merci au membre de la communauté qui [l'avait demandé sur le forum](https://community.gladysassistant.com/t/avoir-la-possibilite-de-recuperer-qui-a-declencher-la-scene/8534) !

## Discussion IA : voir que Gladys réfléchit

Quand vous posiez une question à l'IA, seule une petite ligne grise montrait qu'une requête était en cours, et elle disparaissait dès que l'IA utilisait un outil, alors qu'elle travaillait encore. Maintenant, tant que Gladys prépare sa réponse :

- **Une aura** aux couleurs de Gladys tourne autour de son avatar.
- **Une petite phrase** change toutes les quelques secondes : « Je réfléchis… », « Je relie les points… », « Je fais chauffer mes neurones… »
- **Le temps d'attente** s'affiche au bout de 3 secondes : une longue réponse (plusieurs outils, une scène à créer) ne ressemble plus jamais à une discussion figée.
- **Quitter la discussion et y revenir** pendant que Gladys travaille garde l'indicateur.

![Gladys qui réfléchit dans la discussion, avec son aura, sa phrase et le temps d'attente](../../../static/img/articles/gladys-assistant-5-3-7/03-chat-thinking-fr.webp)

Les réponses arrivent aussi plus vite : le petit délai aléatoire qui imitait la frappe a disparu. Avec « réduire les animations » activé dans votre système, rien ne bouge, et les lecteurs d'écran annoncent une seule fois « Gladys réfléchit ».

## Intégrations dépréciées : il est temps de migrer

19 intégrations natives (Tuya, Philips Hue, TP-Link, eWeLink, Tasmota, Broadlink, Netatmo, Sonos, Z-Wave JS UI, Nuki, MELCloud, Google Cast, Telegram, OpenWeather…) sont remplacées par des intégrations externes maintenues par la communauté. Elles **seront supprimées de Gladys début 2027**.

- **Un bandeau rouge** sur ces intégrations le dit, avec un bouton **Installer la nouvelle intégration** et un lien vers sa documentation.
- **L'ajout de nouveaux appareils est fermé** sur les 13 intégrations d'appareils dépréciées : les onglets de découverte expliquent maintenant pourquoi et renvoient vers la nouvelle intégration. Vos appareils existants continuent de fonctionner, et restent modifiables.
- **Une fois la nouvelle intégration installée** et vos appareils ajoutés dedans, cliquez sur **Migrer** sur chaque ancien appareil et vérifiez l'appairage de ses fonctionnalités : une fonctionnalité appairée garde son historique, ses scènes et ses tableaux de bord, mais une fonctionnalité laissée sans correspondance perd son historique et ses scènes sont à modifier. Certaines fonctionnalités s'appairent à la main : suivez le guide de migration dans la documentation de la nouvelle intégration.
- **Xiaomi** n'a pas de remplaçante externe : sa page renvoie vers Zigbee2MQTT et Matter.

![Le bandeau rouge et l'onglet de découverte fermé de l'intégration Tuya dépréciée](../../../static/img/articles/gladys-assistant-5-3-7/04-deprecated-fr.webp)

Si un appareil n'est pas pris en charge par la nouvelle intégration, c'est le bon moment pour le signaler à son auteur, pendant que l'intégration native fonctionne encore 🙏

## Et aussi

- **Widget météo** : ses icônes animées faisaient redessiner la page sans arrêt par le navigateur, jusqu'à plus d'un cœur de processeur entier tant que le tableau de bord était à l'écran. Les icônes sont maintenant fixes : mêmes dessins, sans animation. Merci au membre de la communauté qui [l'a mesuré](https://github.com/GladysAssistant/Gladys/issues/3461) !
- **Éditeur de scènes** : quand une action arrêtait la scène (une formule qui échoue, par exemple), son étape restait surlignée en bleu. Corrigé, merci au membre de la communauté qui [l'a signalé](https://github.com/GladysAssistant/Gladys/issues/3456) !
- **Gladys Plus** : une sauvegarde restaurée reconstruit maintenant la base d'historique directement depuis ses données, ce qui est plus fiable. Les pages d'inscription et de récupération ne renvoient plus vers l'e-mail du support, puisque tout se fait maintenant en autonomie, et leurs messages d'erreur sont plus clairs.
- **Zigbee2MQTT** passe en 2.14.4 (nouveaux appareils, nombreuses corrections d'appareils). Zigbee2MQTT redémarre une fois après la mise à jour, votre réseau et vos appareils sont conservés.
- **« Annoncer… » dans le widget d'appareils** : sur écran tactile, le focus revient sur le bouton à la fermeture du volet, et l'API refuse un texte lu à voix haute sur une fonctionnalité qui ne sait pas parler.
- **Réglages des maisons** : ce que vous tapiez dans la recherche pouvait être effacé pendant le chargement de la liste. Corrigé.
- **Sécurité** : dépendances mises à jour (`cross-spawn`, `ws`, `dompurify`).

Ça fait 21 pull requests depuis la version 5.3.6.

## Merci aux contributeurs

Un grand merci à [@Pierre-Gilles](https://github.com/Pierre-Gilles) pour les graphiques agrandis, les variables du déclencheur, l'indicateur de l'IA, les intégrations dépréciées et la plupart des corrections, à [@smuteau](https://github.com/smuteau) pour les corrections d'« Annoncer… », et à [@cicoub13](https://github.com/cicoub13) pour la mise à jour de Zigbee2MQTT. Et merci à tous ceux qui ont remonté des bugs et des idées sur le forum et sur GitHub !

On se retrouve sur [le forum](https://community.gladysassistant.com/) si vous voulez parler de cette version :)

## Comment mettre à jour ?

Comme toujours, Gladys se met à jour automatiquement sous 24 h si vous utilisez Watchtower, sinon vous pouvez le faire en un clic depuis les paramètres.

Le [CHANGELOG complet de la 5.3.7](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.7) est sur GitHub.
