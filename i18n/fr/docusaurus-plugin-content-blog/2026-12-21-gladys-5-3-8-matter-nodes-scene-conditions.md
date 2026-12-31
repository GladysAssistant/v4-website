---
title: "Gladys Assistant 5.3.8 : des appareils Matter aux noms lisibles, et des scènes qui disent ce qu'elles vérifient"
description: "Gladys 5.3.8 donne aux appareils Matter des noms lisibles, une fiche par appareil avec son réseau, ses contrôleurs et ses appareils, et un état indisponible quand un appareil est hors ligne. Dans l'éditeur de scènes sur téléphone, un bloc Si / Alors / Sinon dit maintenant ce que vérifient ses conditions, et les tranches tarifaires de l'énergie s'affichent dans votre langue."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-8-fr.jpg
slug: gladys-5-3-8-matter-nodes-scene-conditions
---

Salut à tous !

Nouvelle version de Gladys aujourd'hui, la 5.3.8 🎉

Le gros morceau de cette version, c'est **Matter** : les appareils reçoivent maintenant **des noms lisibles** à l'appairage, chaque appareil Matter a **sa propre fiche** (réseau, signal, contrôleurs, appareils), et Gladys montre enfin quand un appareil est **indisponible**.

Dans l'éditeur de scènes sur téléphone, **un bloc Si / Alors / Sinon dit maintenant ce que vérifient ses conditions**, et le prix de l'électricité affiche **les tranches tarifaires dans votre langue**. Et une bonne série de petites corrections visuelles sur téléphone.

![La fiche d'un pont Matter, un bloc Si / Alors / Sinon qui affiche ses conditions, et le prix de l'électricité un jour Tempo rouge, sur téléphone](../../../static/img/articles/gladys-assistant-5-3-8/00-hero-fr.webp)

{/* truncate */}

## Matter : des noms lisibles, une fiche par appareil, et un état indisponible

### Des noms lisibles

Jusqu'ici, un appareil Matter tout juste appairé s'appelait quelque chose comme `OnOff - 1`. Gladys propose maintenant un nom construit à partir du produit et du rôle de chaque partie, dans votre langue : « Prise du salon – Sortie 2 », « Capteur du bureau – Humidité », ou simplement « Lampe de l'entrée » quand le produit ne contient qu'un appareil. Un appareil derrière un pont prend son propre libellé.

**Mettre à jour** et **Mettre à jour l'appareil existant** gardent aussi les noms des fonctionnalités déjà présentes dans Gladys, au lieu de les écraser. Les appareils existants ne sont jamais renommés.

### Vos appareils Matter, tels que vous les connaissez

L'onglet **Paramètres** de Matter liste maintenant les appareils appairés (les « nœuds ») sous forme de lignes : leur réseau, leur nom, la marque et le produit, le firmware, le nombre d'appareils Gladys qu'ils contiennent, et s'ils sont connectés ou hors ligne.

![Les nœuds Matter dans les paramètres : une multiprise et un capteur en Thread, un pont Hue en Ethernet, et une prise Wi-Fi hors ligne](../../../static/img/articles/gladys-assistant-5-3-8/01-matter-nodes-fr.webp)

Un clic sur une ligne ouvre sa fiche :

- **Le statut et le dernier contact**, rafraîchi tant que la fiche est ouverte.
- **L'appareil** : fabricant, produit, firmware, version matérielle, numéro de série.
- **Le réseau** : Wi-Fi, Thread ou Ethernet, qualité du signal, rôle et canal Thread, alimentation, adresses IP.
- **Les contrôleurs ayant accès** : Gladys, et les autres applications avec lesquelles l'appareil est partagé (Apple Maison, Google Home…).
- **Ses appareils**, avec leur disponibilité, et pour un pont, **les appareils derrière lui**, joignables ou non.

Trois actions sont en bas de la fiche : **Identifier** (l'appareil clignote ou bipe pendant 15 secondes, pratique pour savoir quelle prise est laquelle), **Partager avec une autre application** (une fenêtre d'appairage de 15 minutes, avec un QR code et un code manuel pour ajouter l'appareil dans Apple Maison, Google Home, Alexa ou SmartThings, pendant que Gladys continue de le piloter), et **Retirer ce nœud**.

L'arbre des endpoints et des clusters, et l'export JSON, sont toujours là pour les curieux : derrière un interrupteur **Mode expert**.

![La fiche d'une multiprise Thread avec son signal, son rôle Thread et ses contrôleurs, et la fiche d'un pont avec un appareil qu'il ne peut pas joindre](../../../static/img/articles/gladys-assistant-5-3-8/02-matter-sheet-fr.webp)

### Les appareils indisponibles

Gladys surveille maintenant chaque appareil Matter. Quand l'un d'eux passe hors ligne, ou quand un pont signale qu'il ne peut plus joindre un de ses appareils, l'appareil s'affiche **Indisponible** avec la raison, en direct, dans les pages Matter. Une commande envoyée à cet appareil est refusée tout de suite, avec un message d'erreur, au lieu d'attendre dans le vide.

Une courte reconnexion ne fait pas clignoter l'appareil : Gladys attend 30 secondes avant de le déclarer indisponible. Et le dernier contact survit à un redémarrage de Gladys. Le tableau de bord n'affiche pas encore cet état.

Toujours côté Matter : un capteur de luminosité sur pile qui ne connaît pas encore sa valeur ne remonte plus **1 lux**, un « noir complet » qui pouvait déclencher vos scènes d'obscurité pour rien.

## Scènes : un bloc Si / Alors / Sinon dit ce qu'il vérifie

Dans l'éditeur de scènes sur téléphone, l'en-tête d'un bloc **Si / Alors / Sinon** (ou **Tant que**) ne listait que le type de ses conditions : « Condition temporelle », « Condition sur variables »… Il fallait ouvrir le bloc pour savoir ce qu'il vérifiait vraiment.

L'en-tête affiche maintenant ses conditions, une ligne par condition : la première seule, et les suivantes précédées du **ET** du bloc :

- `Entre 06:30 et 22:30 · Lun → Ven`
- `ET Capteur du salon (Température) < 19 °C`
- `ET Si la maison n'est pas vide · Maison`

![Une scène avec un bloc Si / Alors / Sinon dont l'en-tête affiche ses trois conditions, dans l'éditeur sur téléphone](../../../static/img/articles/gladys-assistant-5-3-8/03-scene-conditions-fr.webp)

Les résumés sont plus clairs partout, sur ordinateur aussi : une condition temporelle affiche `Entre 06:00 et 20:00`, `Après 06:00` ou `Avant 20:00`, les jours sont courts (`Lun → Ven`, `Sam, Dim`, `Tous les jours`), une condition sur des variables à plusieurs lignes affiche `… OU +1` (ses lignes sont combinées par un OU), et une condition de planning horaire dit si elle vérifie qu'on est dans les plages ou en dehors.

Deux corrections de scènes l'accompagnent :

- **Basculer une lumière** : une lumière qui n'avait jamais remonté son état (une ampoule appairée hors ligne, une lumière MQTT sans son premier message) restait éteinte quand on la basculait. Elle s'allume maintenant, comme le faisait déjà une prise.
- **Déclencheurs « pendant N minutes »** : quand l'appareil était supprimé ou réappairé pendant l'attente, le déclencheur pouvait rester bloqué jusqu'au redémarrage de Gladys. Il repart maintenant normalement.

## Énergie : les tranches tarifaires dans votre langue

Le widget **Prix de l'électricité** affichait la tranche tarifaire telle qu'elle est stockée dans le contrat, en anglais : `red off-peak` pour un abonné Tempo. Les tranches des contrats modèles s'affichent maintenant dans votre langue, comme sur la facture : **Rouge HP**, **Rouge HC**, **Bleu HC**, **Heures creuses**… dans le badge du widget, à côté du prochain prix, et dans l'aperçu de l'assistant de contrat.

![Le tableau de bord Énergie, avec le prix de l'électricité un jour Tempo rouge et sa tranche tarifaire](../../../static/img/articles/gladys-assistant-5-3-8/04-energy-price-fr.webp)

Seul l'affichage change : vos contrats, vos scènes et l'API gardent les mêmes valeurs. Un libellé que vous avez renommé vous-même s'affiche tel que vous l'avez écrit. Merci au membre de la communauté qui l'a [demandé sur le forum](https://community.gladysassistant.com/t/libelles-des-tarifs-dans-la-langue-de-l-utilisateur-bleu-hc-plutot-que-blue-off-peak/11564) !

**EDF Tempo** : la couleur du lendemain arrive maintenant dans le calendrier Tempo dès qu'elle est annoncée. Jusqu'ici, elle n'arrivait que le lendemain : la veille au soir, le widget affichait le prix bleu heures creuses comme prochain prix, et de 6 h jusqu'à l'annonce le prix courant était faux, si bien qu'une scène qui attendait le prix rouge heures pleines se déclenchait vers 11 h 30 au lieu de 6 h. Les coûts finissaient par être justes, mais pas le prix affiché entre-temps. Voir la [documentation du suivi de l'énergie](/fr/docs/integrations/energy-monitoring) pour configurer votre contrat.

## Petites corrections visuelles sur téléphone

Une série de petits défauts visuels remontés sur le forum est corrigée :

- **Activité** : le champ de date était une pastille vide sur iPhone. Il a maintenant une icône de calendrier et un libellé « Date ».
- **Appareils** : les filtres s'alignent à nouveau quand ils passent à la ligne, et les icônes de recherche et de tri sont visibles en mode clair. La première et la dernière tuile de la liste sont arrondies comme les autres.
- **Intégrations** : le tri est une pastille, comme partout ailleurs.
- **Tableau de bord** : un widget d'appareils sans nom a le même espace au-dessus et en dessous de ses lignes.
- **Rangées de pastilles** (filtres de l'activité, menu des paramètres, onglets d'une intégration) : les pastilles ne sautent plus quand une flèche apparaît ou disparaît pendant le défilement.

![La page Activité avec son champ de date, et la page Appareils avec ses filtres alignés, sur téléphone](../../../static/img/articles/gladys-assistant-5-3-8/05-visual-fixes-fr.webp)

Merci au membre de la communauté qui les a [listés sur le forum](https://community.gladysassistant.com/t/petites-corrections-graphiques/11773) !

Les **jauges des widgets des intégrations externes** sont corrigées aussi : la valeur est maintenant centrée dans l'arc, et une valeur longue (`1 250 W`) se réduit pour tenir dedans au lieu de déborder. Merci au membre de la communauté qui l'a [demandé](https://community.gladysassistant.com/t/demande-amelioration-des-jauges-des-integrations-externes/11740) !

## Et aussi

- **Recherche d'appareils** : elle ignore maintenant les accents. `entree` trouve « Capteur entrée », `coeur` trouve « Cœur de maison » et `strasse` trouve « Straße ». Cela marche dans l'onglet Appareils de chaque intégration, sur la page Appareils, dans l'historique en direct et dans la recherche de scènes.
- **Gladys Plus** : la carte **Horloge** de **Paramètres → Système** affichait toujours une erreur via Gladys Plus, alors qu'elle marchait en local. Corrigé, merci au membre de la communauté qui l'a [signalé](https://community.gladysassistant.com/t/erreur-horaire-sur-un-capteur-sonoff/11698) !
- **Gladys Plus** : la page Utilisateurs, l'invitation et la page de tarifs le disent clairement : **un abonnement par maison**, et les comptes de votre foyer sont inclus sans surcoût. Un membre de la famille doit créer son compte depuis le lien de l'email d'invitation : s'inscrire sur le site crée un compte séparé, avec son propre abonnement.
- **Intégrations externes** : un mot de passe dans une URL (le flux `rtsp://utilisateur:motdepasse@…` d'une caméra, par exemple) est masqué dans les paramètres techniques de l'appareil : `rtsp://admin:••••••@192.168.1.10:554/…`. La valeur enregistrée ne change pas.
- **Intégrations externes** : une carte de widget recharge maintenant son contenu quand la connexion en direct revient (un ordinateur ou une tablette qui se réveille, une coupure réseau), au lieu de rester figée jusqu'à une heure.
- **Bluetooth** : une petite correction dans l'encodage des valeurs, sans changement visible aujourd'hui.

Ça fait 17 pull requests depuis la version 5.3.7.

## Merci aux contributeurs

Un grand merci à [@bertrandda](https://github.com/bertrandda) pour tout le travail sur Matter (noms, fiches, état indisponible), à [@Pierre-Gilles](https://github.com/Pierre-Gilles) pour les en-têtes des blocs de scène et les corrections Gladys Plus, à [@smuteau](https://github.com/smuteau) pour les tranches tarifaires, EDF Tempo, la recherche sans accents et les corrections des intégrations externes, à [@huangkongsheng](https://github.com/huangkongsheng) pour les corrections des scènes, de Matter et du Bluetooth, et à [@cicoub13](https://github.com/cicoub13) pour les jauges et les petites corrections visuelles. Et merci à tous ceux qui ont remonté des bugs et des idées sur le forum et sur GitHub !

Rendez-vous sur [le forum](https://community.gladysassistant.com/) si vous voulez discuter de cette version :)

## Comment mettre à jour ?

Comme toujours, Gladys se met à jour automatiquement sous 24 heures si vous utilisez Watchtower, sinon vous pouvez le faire en un clic depuis les paramètres.

Le [CHANGELOG complet de la 5.3.8](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.8) est sur GitHub.
