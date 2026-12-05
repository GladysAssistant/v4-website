---
id: external-integrations
title: Créer une intégration externe
description: "La façon la plus simple de créer et publier une intégration Gladys Assistant. Sans pull request, sans review de code, sans attente : empaquetez votre intégration dans un conteneur Docker, publiez-la sur GitHub, et n'importe quel utilisateur peut l'installer en un clic."
sidebar_label: Intégrations externes (recommandé)
---

**Les intégrations externes sont la façon la plus simple et la plus rapide de créer une intégration pour Gladys Assistant, et de la publier à tous les utilisateurs en un clic.**

Il n'y a **aucune pull request à ouvrir, aucune review de code à attendre, et aucune validation du mainteneur**. Vous écrivez votre intégration dans le langage de votre choix, vous l'empaquetez dans une image Docker, vous publiez un dépôt GitHub public, et elle devient installable par n'importe qui, depuis n'importe quelle instance Gladys.

Cette page est un tutoriel complet, étape par étape, à destination des développeurs.

Si vous préférez la vidéo, je vous montre dans celle-ci comment créer une intégration externe en un seul prompt avec Claude, sans savoir coder :

<div class="youtubeVideoContainerInBlog">
<iframe src="https://www.youtube.com/embed/ixwCPvzbXjY" title="Créer une intégration Gladys en un prompt avec Claude, sans savoir coder" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

## Pourquoi les intégrations externes ?

Historiquement, ajouter une intégration à Gladys signifiait [contribuer au projet cœur](/fr/docs/dev/developing-a-service/) : forker le dépôt, coder le service dans la base de code de Gladys, écrire des tests unitaires, ouvrir une pull request, et attendre qu'un mainteneur la review et la merge. Ce chemin existe toujours et reste idéal pour les protocoles qui ont leur place dans le cœur, mais il a des frictions : il faut connaître les rouages internes de Gladys, respecter les conventions de code, et le mainteneur est un goulot d'étranglement.

Les intégrations externes suppriment ce goulot d'étranglement (une validation automatique du manifeste reste effectuée, mais sans humain dans la boucle) :

| | Intégration interne | Intégration externe |
| --- | --- | --- |
| Où vit le code | Dans le dépôt de Gladys | Votre propre dépôt GitHub |
| Langage | Node.js uniquement | N'importe quel langage (conteneur Docker) |
| Review nécessaire | Oui, un mainteneur doit merger votre PR | **Aucune review, aucune validation** |
| Publication | Livrée avec la prochaine version de Gladys | **Disponible immédiatement**, indexée automatiquement |
| Installation pour les utilisateurs | Intégrée | **En un clic** depuis le catalogue |
| Isolation | Tourne dans le processus Gladys | Tourne dans un **conteneur Docker sécurisé** |

Comme une intégration externe tourne dans son propre conteneur durci, supervisé par Gladys, un bug ou un crash dans votre code **reste confiné** : il ne peut pas faire tomber l'instance Gladys de l'utilisateur ni les autres intégrations. C'est cette garantie de stabilité qui permet de publier sans review.

## Comment ça marche

Une intégration externe est un **conteneur Docker** qui dialogue avec Gladys via deux canaux :

- Une **API REST hôte** exposée par Gladys sur `/api/integration/v1/*`, utilisée pour publier les appareils découverts, pousser les états des appareils, envoyer des images de caméra, et lire ou écrire votre configuration.
- Un **canal WebSocket**, utilisé par Gladys pour envoyer des commandes à votre intégration en temps réel (allumer un interrupteur, interroger un appareil, lancer un scan, capturer une image de caméra) et pour vous notifier des événements de cycle de vie des appareils (un appareil a été créé, modifié ou supprimé par l'utilisateur).

Vous n'avez à implémenter aucune de cette plomberie vous-même : le [SDK JavaScript officiel](https://github.com/GladysAssistant/integration-sdk-js) gère pour vous l'authentification, la connexion WebSocket, la reconnexion automatique avec backoff exponentiel, les accusés de réception des commandes, et la resynchronisation de l'état. Vous pouvez écrire votre intégration dans n'importe quel langage, mais le SDK vous fait gagner beaucoup de temps.

Au-delà des bases (appareils, états, configuration), la plateforme prend aussi en charge les **caméras** (y compris le **contrôle PTZ**), les **services cloud OAuth2**, les **boutons d'action à la demande**, les **badges de transport local/cloud** (avec un état dégradé), la **découverte réseau médiée** (mDNS, SSDP, broadcast UDP), le **Wake-on-LAN**, les **sous-conteneurs avec accès au matériel**, les **canaux de messagerie**, les **fournisseurs météo**, les **coordonnées des maisons de l'utilisateur**, et les **webhooks entrants** (via Gladys Plus). Chacun de ces points est couvert dans sa propre section ci-dessous.

Une intégration déclare dans son manifeste l'un des **cinq types** suivants :

- **`device`** (de loin le plus courant) : elle publie les appareils qu'elle découvre — capteurs, interrupteurs, lampes, caméras, etc.
- **`communication`** : un canal de messagerie plutôt que des appareils, un pont de chat ou de notifications comme Telegram ; voir [Canaux de messagerie](#canaux-de-messagerie).
- **`weather`** : un fournisseur météo (Météo France, Open-Meteo, AccuWeather…) qui répond aux demandes météo du cœur de Gladys et alimente le widget du tableau de bord, l'assistant conversationnel et les déclencheurs de scène sur alerte météo ; voir [Fournisseurs météo](#fournisseurs-météo).
- **`calendar`** : un fournisseur de calendriers (un serveur CalDAV ou Nextcloud, un flux ICS public…) qui synchronise les calendriers et les événements des utilisateurs qui l'activent ; voir [Calendriers](#calendriers--le-type-calendar).
- **`provider`** : aucun appareil, seulement ce que l'intégration déclare (widgets de tableau de bord, déclencheurs et actions de scène, contrats d'énergie) ; voir [Intégrations sans appareil](#intégrations-sans-appareil--le-type-provider).

Quelques règles de conception importantes à garder en tête :

- **Votre intégration ne crée ni ne supprime jamais d'appareils.** Elle *publie* les appareils qu'elle découvre, et l'utilisateur décide, depuis l'interface de Gladys, lesquels créer, modifier ou supprimer. Cela garde l'utilisateur aux commandes et l'interface cohérente.
- Gladys exécute votre conteneur avec des limites strictes : **256 Mo de mémoire, 0,5 CPU, un système de fichiers racine en lecture seule, aucune capacité Linux supplémentaire, et un unique volume `/data` accessible en écriture**. Concevez votre intégration pour vivre dans ces limites (les sous-conteneurs peuvent déclarer leurs propres limites, plus élevées, voir plus bas).

## Prérequis

- Une instance Gladys Assistant en version **4.84.0 ou ultérieure** (les intégrations externes ont été introduites dans cette version). Les [fournisseurs météo](#fournisseurs-météo), les [coordonnées des maisons](#coordonnées-des-maisons) et les [ports nommés et placeholders](#guider-vos-utilisateurs-dans-le-formulaire) du formulaire de configuration nécessitent la version **4.85.0 ou ultérieure** ; les capacités les plus récentes — les [catégories du store](#catégories-du-store), les [caméras PTZ](#caméras-motorisées-ptz), le [Wake-on-LAN](#wake-on-lan) et la [liaison de compte](#lier-un-compte-sans-redirection) — nécessitent la version **4.86.0 ou ultérieure**. Ajustez l'intervalle `gladys_version` de votre manifeste en conséquence.
- [Docker](https://www.docker.com/) installé sur votre machine de développement.
- [Node.js 24 ou ultérieur](https://nodejs.org/) si vous utilisez le SDK JavaScript (le SDK requiert Node.js 20 ou ultérieur, mais la version 24 est recommandée).
- Un registre Docker public pour héberger votre image. L'option la plus simple est le [GitHub Container Registry](https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-container-registry) (`ghcr.io`), qui garde votre image au même endroit que votre code, et sur lequel le template officiel publie automatiquement. Docker Hub ou n'importe quel autre registre public fonctionne aussi, tant que l'image est téléchargeable de façon anonyme.
- Un compte [GitHub](https://github.com/) pour publier votre dépôt.

## Étape 1 : Partir du template

La façon la plus rapide de démarrer est le dépôt template officiel :

👉 [GladysAssistant/integration-template-js](https://github.com/GladysAssistant/integration-template-js)

Cliquez sur **« Use this template »** sur GitHub pour créer votre propre dépôt. Il contient déjà une intégration fonctionnelle (des capteurs, un interrupteur, une lampe variable, une prise connectée, un détecteur de mouvement et une caméra), un `Dockerfile`, un manifeste valide, la documentation obligatoire `docs/en.md` et `docs/fr.md`, et un workflow GitHub Actions de publication prêt à l'emploi, pour que vous puissiez vous concentrer sur la logique de vos appareils.

## Étape 2 : Écrire votre intégration avec le SDK

Installez le SDK dans votre projet :

```bash
npm install @gladysassistant/integration-sdk
```

Voici un exemple complet et fonctionnel d'une intégration d'interrupteur virtuel :

```js
import {
  GladysIntegration,
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  logger,
} from "@gladysassistant/integration-sdk";

const gladys = new GladysIntegration();

// Appelé quand l'utilisateur demande à Gladys de scanner de nouveaux appareils.
// Publiez la liste complète des appareils que votre intégration peut offrir.
gladys.onScanRequest(async () => {
  const ids = gladys.externalIds("switch", "0x00158d0001a2b3c4");
  await gladys.publishDiscoveredDevices([
    {
      name: "Interrupteur virtuel",
      external_id: ids.device,
      features: [
        {
          name: "Marche/Arrêt",
          external_id: ids.feature("binary"),
          category: DEVICE_FEATURE_CATEGORIES.SWITCH,
          type: DEVICE_FEATURE_TYPES.SWITCH.BINARY,
          min: 0,
          max: 1,
          read_only: false,
          has_feedback: true,
          keep_history: true,
        },
      ],
    },
  ]);
});

// Appelé quand l'utilisateur allume ou éteint l'interrupteur depuis Gladys.
// Faites le vrai travail ici, puis confirmez le nouvel état à Gladys.
gladys.onSetValue(async (device, feature, value) => {
  // ... envoyez la commande à votre vrai appareil ici ...
  await gladys.publishState(feature.external_id, value);
});

// Réagissez aux changements de configuration faits par l'utilisateur.
gladys.onConfigUpdated(async (config) => {
  logger.info("Configuration mise à jour", config);
});

// Quittez proprement sur SIGTERM/SIGINT (arrêt, redémarrage ou mise à jour Docker).
gladys.handleShutdown();

// Authentifiez-vous, ouvrez le WebSocket, et resynchronisez.
await gladys.connect();
```

Voilà toute l'intégration. Le SDK lit les identifiants que Gladys injecte dans le conteneur sous forme de variables d'environnement, il n'y a donc aucune configuration à câbler à la main. Utiliser les constantes exportées `DEVICE_FEATURE_CATEGORIES`, `DEVICE_FEATURE_TYPES` et `DEVICE_FEATURE_UNITS` (plutôt que des chaînes brutes) garde vos fonctionnalités alignées avec les catégories, types et unités que Gladys comprend.

Ces constantes sont une copie conforme de celles du cœur de Gladys, resynchronisées à chaque version du SDK : les dernières ont ajouté les fonctionnalités **PTZ des caméras**, les **capteurs de réseau électrique** (`input-power`, `output-power`, un `power` signé, et les index d'import/export), les **capteurs de sortie maison** (la puissance qu'un onduleur ou une batterie délivre à la maison, plus sa sortie secourue), la catégorie **maintenance** (la durée de vie restante d'un consommable : brosse d'aspirateur, sac, serpillière…), les capteurs de gaz **NO₂, O₃ et SO₂**, et avant cela les bornes de recharge, les chauffe-eau, les modes et états de fonctionnement de thermostat, les batteries de stockage, les vannes d'eau, les sonnettes, ainsi que la vitesse de ventilation et l'oscillation des climatisations. C'est en gardant `@gladysassistant/integration-sdk` à jour que vous en profitez (la version actuelle est la `0.16.1`).

### L'API du SDK en un coup d'œil

Enregistrez vos gestionnaires d'événements **avant** d'appeler `connect()`.

**Connexion**

- `new GladysIntegration(options?)` : le constructeur lit par défaut `GLADYS_HOST_API_URL`, `GLADYS_INTEGRATION_TOKEN` et `GLADYS_INTEGRATION_SELECTOR` depuis l'environnement. Vous pouvez les surcharger (ainsi que les délais de reconnexion, le timeout des requêtes ou le logger) via `options`.
- `connect()` : s'authentifie, ouvre le WebSocket, resynchronise l'état, et continue de se reconnecter automatiquement (backoff exponentiel, de 1 s à 60 s).
- `disconnect()` : ferme proprement la connexion et arrête de se reconnecter.
- `handleShutdown(cleanup?)` : quitte proprement sur `SIGTERM`/`SIGINT`, en exécutant d'abord votre callback de nettoyage optionnel. Important pour que Docker puisse arrêter et redémarrer votre conteneur proprement.

**Appareils**

- `publishDiscoveredDevices(devices)` : publie la liste complète des appareils que vous proposez (affichée à l'utilisateur dans l'onglet Découverte), jusqu'à **2 000 appareils** par publication. Republier un appareil que l'utilisateur a déjà créé met silencieusement à jour ses `params` (une IP locale qui a changé en DHCP, par exemple) sans toucher à son nom ni à ses fonctionnalités ; un changement de structure affiche un bouton « Mettre à jour » dans l'onglet Découverte à la place.
- `getDevices()` : retourne les appareils réellement créés par l'utilisateur.
- `externalIds(type, platformId)` : retourne `{ device, feature(key) }`, la façon recommandée de construire des identifiants stables et correctement formatés pour un appareil et ses fonctionnalités.
- `externalId(suffix)` : l'aide de plus bas niveau si vous préférez construire un identifiant unique vous-même.

**État**

- `publishState(featureExternalId, value)` : publie une mise à jour d'état unique — un nombre, `{ text }` pour une fonctionnalité textuelle, ou `{ state, created_at }` pour enregistrer un état passé.
- `publishStates(states)` : publie un lot de mises à jour (jusqu'à 100 par requête). L'API hôte limite les mises à jour d'état à **300 états par minute** par intégration, publiez donc des *changements* d'état, pas des instantanés complets.

**Scènes et widgets**

- `publishSceneEvent(key, data?)` : déclenche un de vos déclencheurs de scène déclarés (voir Déclencheurs et actions de scène).
- `requestWidgetRefresh(key)` : demande au cœur de redemander un de vos widgets tout de suite (voir Widgets de tableau de bord).

La limite est dimensionnée pour des changements : gardez la dernière valeur envoyée pour chaque fonctionnalité et ne publiez que ce qui a réellement bougé :

```js
const lastValues = new Map();
const changed = readings.filter(({ id, value }) => lastValues.get(id) !== value);
changed.forEach(({ id, value }) => lastValues.set(id, value));
await gladys.publishStates(
  changed.map(({ id, value }) => ({ device_feature_external_id: id, state: value })),
);
```

**Configuration et statut**

- `getConfig()` / `setConfig(partialConfig)` : lit et écrit vos valeurs de configuration.
- `getStatus()` : retourne la version de Gladys.
- `setConnectionStatus(connected, message?)` : rapporte votre statut de connexion applicatif (par exemple « token cloud expiré »), indépendamment du lien WebSocket avec Gladys.

**Événements (gestionnaires)**

- `onSetValue(cb)` : la valeur d'une fonctionnalité a changé (une commande de l'utilisateur).
- `onPoll(cb)` : Gladys vous demande d'interroger un appareil.
- `onScanRequest(cb)` : Gladys vous demande de découvrir des appareils.
- `onGetImage(cb)` : Gladys demande une image de caméra fraîche (voir Caméras).
- `onDeviceCreated(cb)` / `onDeviceUpdated(cb)` / `onDeviceDeleted(cb)` : événements de cycle de vie des appareils.
- `onConfigUpdated(cb)` : la configuration a changé.
- `onAction(key, cb)` : un bouton d'action du manifeste a été pressé (voir Actions).
- `onOAuthAuthorizeUrl(cb)` / `onOAuthCallback(cb)` : connexion OAuth2 cloud (voir OAuth2).
- `onHardwareUpdated(cb)` : une autorisation matérielle pour un sous-conteneur a changé.
- `onSendMessage(cb)` : délivrer un message à un contact (voir Canaux de messagerie).
- `onWeatherGet(cb)` / `onWeatherGetImage(cb)` : Gladys demande la météo, ou une image du fournisseur (voir Fournisseurs météo).
- `onWebhook(key, cb)` / `onWebhookUpdated(cb)` : webhooks entrants (voir Webhooks entrants).
- `onSceneAction(key, cb)` : une scène a atteint une de vos actions de scène déclarées (voir Déclencheurs et actions de scène).
- `onWidgetGet(key, cb)` / `onWidgetAction(key, cb)` / `onWidgetGetImage(cb)` : contenu d'un widget de tableau de bord, appuis sur ses boutons et images (voir Widgets de tableau de bord).

**Réseau**

- `scanNetwork(type, options?)` : lance une capture réseau médiée déclarée dans votre manifeste (voir Découverte réseau).
- `wakeOnLan(mac, options?)` : demande au cœur d'émettre un magic packet Wake-on-LAN depuis le réseau de l'hôte (voir Wake-on-LAN).

**Fournisseurs météo**

- `requestWeatherRefresh()` : un signal sans réponse attendue qui demande au cœur de re-solliciter votre météo immédiatement, au lieu d'attendre sa prochaine vérification planifiée (voir Fournisseurs météo).

Les commandes sont acquittées automatiquement en cas de succès ; lever une exception dans un gestionnaire acquitte la commande en échec. Vous pouvez aussi inspecter l'état local directement via `gladys.devices`, `gladys.config` et `gladys.connected`, et écouter les événements `connected` et `disconnected`.

Toutes les méthodes retournent une promesse, et les erreurs de l'API hôte sont levées sous forme de `GladysApiError` portant `status`, `code` et `message`, pour que vous puissiez les attraper et réagir précisément.

Les capacités suivantes sont optionnelles. Passez directement à l'[Étape 3](#étape-3--écrire-le-manifeste) si vous n'avez besoin que des appareils, des états et de la configuration.

### Caméras

Les caméras utilisent la catégorie `camera` avec un type de fonctionnalité `image`, et disposent de leur propre canal dédié (les données d'image ne passent jamais par `publishState`, elles restent donc hors de l'historique des états et hors de la limite de 300 états par minute). Il existe deux chemins complémentaires :

- **Pousser** un instantané périodique avec `publishCameraImage(externalId, image)` (limité à 12 images par minute et par appareil).
- **Tirer** à la demande en répondant au gestionnaire `onGetImage`. Son accusé de réception est attendu jusqu'à **15 secondes** (au lieu des 5 standard), ce qui laisse le temps à une capture de type `ffmpeg` de s'exécuter.

```js
gladys.onGetImage(async (device) => {
  const jpeg = await captureSnapshot(device);
  return `image/jpg;base64,${jpeg.toString("base64")}`;
});

// Ou poussez un instantané de façon proactive :
await gladys.publishCameraImage(ids.device, `image/jpg;base64,${jpeg.toString("base64")}`);
```

Les images sont des chaînes `image/jpg;base64,...` et doivent rester sous 150 Ko.

#### Caméras motorisées (PTZ)

*Nécessite Gladys 4.86.0 ou ultérieur.*

Piloter une caméra motorisée ne demande aucune nouvelle plomberie : le contrôle PTZ est fait de fonctionnalités de commande ordinaires sur le même appareil, et les commandes de mouvement arrivent par `onSetValue` comme n'importe quelle fonctionnalité. Gladys affiche une croix directionnelle et un sélecteur de préréglages sur la vue en direct du widget caméra, en ne montrant **que les mouvements que vous avez déclarés**.

```js
const ids = gladys.externalIds("camera", "front-door");

await gladys.publishDiscoveredDevices([
  {
    name: "Porte d'entrée",
    external_id: ids.device,
    features: [
      { name: "Image", external_id: ids.feature("image"), category: DEVICE_FEATURE_CATEGORIES.CAMERA,
        type: DEVICE_FEATURE_TYPES.CAMERA.IMAGE, min: 0, max: 1, read_only: true, has_feedback: false, keep_history: false },
      {
        name: "Déplacement",
        external_id: ids.feature("move"),
        category: DEVICE_FEATURE_CATEGORIES.CAMERA,
        type: DEVICE_FEATURE_TYPES.CAMERA.MOVE,
        min: 0,
        max: 6,
        read_only: false,
        has_feedback: false,
        keep_history: false,
        // Les mouvements que cette caméra sait réellement faire (0, l'arrêt, est
        // toujours pris en charge et n'est jamais listé) :
        supported_options: [
          { value: 1, label: { en: "Left", fr: "Gauche" }, sort_order: 1 },
          { value: 2, label: { en: "Right", fr: "Droite" }, sort_order: 2 },
        ],
      },
    ],
  },
]);
```

- **`CAMERA.MOVE`** est une fonctionnalité unique pour tous les mouvements : la valeur désigne le mouvement (`0` arrêt — toujours pris en charge, jamais listé comme option —, `1` panoramique gauche, `2` panoramique droite, `3` inclinaison haut, `4` inclinaison bas, `5` zoom avant, `6` zoom arrière), et `supported_options` (`[{ value, label, sort_order }]`) déclare le sous-ensemble que cette caméra prend en charge.
- **`CAMERA.PRESET`** rappelle une position enregistrée. La liste des préréglages et leurs libellés vivent dans `supported_options`, et la valeur qui vous est envoyée est l'entier de l'option, que vous faites correspondre au jeton de votre protocole.
- **`CAMERA.PAN_POSITION`, `CAMERA.TILT_POSITION`, `CAMERA.ZOOM_POSITION`** sont des fonctionnalités numériques optionnelles en lecture/écriture, pour les caméras qui rapportent une position absolue, avec des bornes déclarées via `min`/`max` (l'unité est la vôtre : espace ONVIF normalisé, degrés…).

**Règle de sécurité** : bornez toujours un mouvement continu par un chien de garde (environ 5 secondes), pour qu'une commande d'arrêt perdue ne puisse jamais laisser la caméra tourner contre sa butée mécanique, et préférez un pas relatif quand votre caméra en propose un.

Republier un appareil déjà créé met silencieusement à jour les `supported_options` de ses fonctionnalités, exactement comme ses `params` : un préréglage renommé sur la caméra apparaît sans aucune action de l'utilisateur.

### Listes de choix découvertes sur les appareils

*Nécessite Gladys 4.86.0 ou ultérieur.*

Certaines capacités sont une liste de choix que seul l'appareil connaît : les applications installées sur une TV, ses entrées HDMI, les pièces d'un aspirateur robot, les scènes enregistrées dans un appareil. Le type de fonctionnalité `text`/`select` couvre exactement ce cas — un choix parmi des valeurs que votre intégration découvre, déclarées par appareil via `supported_options` :

```js
{
  name: "Application",
  external_id: ids.feature("app"),
  category: DEVICE_FEATURE_CATEGORIES.TEXT,
  type: DEVICE_FEATURE_TYPES.TEXT.SELECT,
  min: 0,
  max: 0,
  read_only: false,
  has_feedback: true,
  keep_history: false,
  supported_options: [
    { value: "netflix", label: { en: "Netflix", fr: "Netflix" }, sort_order: 1 },
    { value: "youtube", label: { en: "YouTube", fr: "YouTube" }, sort_order: 2 },
  ],
}
```

L'état est la valeur de l'option sélectionnée, stockée sous forme de chaîne et conservée sans historique. Gardez ce type pour les listes qu'aucun jeu de valeurs générique ne peut décrire : les capacités de type énumération que les standards couvrent déjà (modes de climatisation, vitesses de ventilation, modes de thermostat…) conservent leur propre catégorie et leur propre type, avec des valeurs entières.

### Services cloud OAuth2

Pour les fournisseurs cloud qui utilisent OAuth2, déclarez un champ de configuration de type `oauth2` dans votre manifeste, puis construisez l'URL d'autorisation et gérez le callback :

```js
let state;

gladys.onOAuthAuthorizeUrl(async (key, redirectUri) => {
  state = crypto.randomUUID();
  return `https://api.provider.com/oauth2/authorize?client_id=${gladys.config.client_id}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=read&state=${state}`;
});

gladys.onOAuthCallback(async (key, { code, state: returnedState, redirectUri }) => {
  if (returnedState !== state) throw new Error("état invalide");
  const tokens = await exchangeCodeForTokens(code, redirectUri);
  await gladys.setConfig({ access_token: tokens.access_token, refresh_token: tokens.refresh_token });
  await gladys.setConnectionStatus(true);
});
```

Le rafraîchissement du token est de la responsabilité de votre intégration. Quand il expire, signalez-le avec `setConnectionStatus(false, { en: "Token expired, please reconnect.", fr: "Token expiré, reconnectez-vous." })`.

**Ne codez jamais l'URL de redirection en dur** : utilisez le `redirectUri` que Gladys vous transmet, et renvoyez-le à l'octet près lors de l'échange des tokens. Les fournisseurs exigent désormais une URL de callback en HTTPS (Spotify l'impose depuis 2025), ce qu'un Gladys joignable sur `http://192.168.1.50:1443` ne pourra jamais satisfaire : le flux passe donc par une page HTTPS fixe hébergée par Gladys, qui renvoie le navigateur vers l'instance. La conséquence pratique pour vous et vos utilisateurs : **une seule URL de redirection est à déclarer chez le fournisseur**, que Gladys soit atteint en local ou via Gladys Plus. L'écran de configuration affiche l'URL exacte à copier dans l'application développeur du fournisseur.

#### Lier un compte sans redirection

*Nécessite Gladys 4.86.0 ou ultérieur.*

Certains fournisseurs relient un compte **sans jamais rediriger** vers Gladys : une connexion par QR code validée dans l'application du fabricant (style Xiaomi Home), un appairage confirmé sur l'appareil lui-même. Déclarez alors le champ en `account_link` plutôt qu'en `oauth2` :

```json
{ "key": "account", "type": "account_link", "label": { "en": "Link my account", "fr": "Lier mon compte" } }
```

L'écran de configuration affiche le même bouton « Connecter », et `onOAuthAuthorizeUrl` est appelé de la même façon — mais `redirectUri` vaut `undefined` (il n'y en a pas), aucun `state` anti-CSRF n'est nécessaire (il n'y a pas d'aller-retour à protéger), et `onOAuthCallback` n'est jamais appelé. Retournez l'URL de connexion du fournisseur, surveillez vous-même la validation (typiquement en interrogeant le fournisseur en long-polling), puis signalez-la via `setConnectionStatus(true)` : c'est ce qui pilote le badge de connexion affiché à l'utilisateur.

```js
gladys.onOAuthAuthorizeUrl(async () => {
  const { loginUrl, ticket } = await startQrLogin();
  waitForApproval(ticket).then(() => gladys.setConnectionStatus(true));
  return loginUrl;
});
```

Un champ `account_link` est interdit dans un `contact_schema` : lier un compte chez un fournisseur concerne l'intégration entière, jamais un utilisateur en particulier.

### Boutons d'action

Déclarez `actions` dans votre manifeste pour exposer des opérations à la demande avec un résultat visible. Chaque action est rendue sous forme de bouton (avec un mini-formulaire optionnel) dans l'onglet Configuration :

```js
gladys.onAction("detect_protocol", async (fields) => {
  const version = await tryProtocolVersions(fields.ip);
  return { en: `Protocol ${version} detected`, fr: `Protocole ${version} détecté` };
});
```

La valeur résolue (une chaîne ou un objet multilingue) est affichée sous le bouton ; lever une exception affiche le message d'erreur à la place. Chaque action a son propre `timeout_seconds` (de 5 à 120, 30 par défaut).

### Transports local/cloud

Les intégrations à double canal (Tuya cloud + LAN, Shelly, eWeLink, etc.) peuvent atteindre le même appareil via différents transports, par appareil et changeant au fil du temps. Déclarez les canaux que vous prenez en charge dans le champ `transports` du manifeste, puis publiez le transport courant de chaque appareil :

```js
import { DEVICE_TRANSPORTS } from "@gladysassistant/integration-sdk";

await gladys.publishTransports([
  { external_id: ids.device, transport: DEVICE_TRANSPORTS.LOCAL },
]);
```

Les valeurs valides sont `local`, `cloud` et `unreachable`. Une clé de configuration réservée, `GLADYS_PREFER_LOCAL` (booléen, `true` par défaut), reflète la préférence de l'utilisateur et est accessible via `gladys.config` et `onConfigUpdated`.

Une entrée de transport peut aussi porter un **état dégradé**, orthogonal au transport lui-même, pour signaler une situation « ça marche, mais pas de façon nominale ». Ajoutez `degraded: true` et un `message` multilingue (avec `en` obligatoire, jusqu'à 200 caractères) :

```js
await gladys.publishTransports([
  {
    external_id: ids.device,
    transport: DEVICE_TRANSPORTS.CLOUD,
    degraded: true,
    message: { en: "Local session refused, falling back to cloud", fr: "Session locale refusée, repli sur le cloud" },
  },
]);
```

### Découverte réseau

Les conteneurs d'intégration tournent sur un réseau bridge isolé, si bien que le trafic broadcast LAN, mDNS et SSDP ne leur parvient jamais directement. La découverte est médiée par le cœur de Gladys : **le cœur capture (il a la position réseau), et votre intégration interprète (elle a la connaissance du protocole)**.

Déclarez les captures dont vous avez besoin dans le champ `network_discovery` du manifeste, puis demandez un scan à la demande (typiquement depuis `onScanRequest`) :

```js
gladys.onScanRequest(async () => {
  const announcements = await gladys.scanNetwork("udp-broadcast", { timeoutSeconds: 10 });
  const devices = announcements.map(({ source_ip, payload_base64 }) => {
    const announcement = decodePayload(Buffer.from(payload_base64, "base64"));
    const ids = gladys.externalIds("plug", announcement.id);
    return {
      name: `Appareil ${announcement.id}`,
      external_id: ids.device,
      params: [{ name: "IP_ADDRESS", value: source_ip }],
      features: [],
    };
  });
  await gladys.publishDiscoveredDevices(devices);
});
```

Les scans sont synchrones et bornés (`timeoutSeconds` de 1 à 30). Les types pris en charge sont `udp-broadcast` (écoute passive), `udp-active-broadcast` (le cœur envoie une charge utile que vous fournissez et relaie les réponses unicast, limité à une toutes les 10 secondes avec une charge utile jusqu'à 512 octets), `mdns` et `ssdp`. Pour `udp-active-broadcast`, passez le `port` et le `payload` à envoyer :

```js
const replies = await gladys.scanNetwork("udp-active-broadcast", {
  port: 6667,
  payload: buildProbe(),
  timeoutSeconds: 10,
});
```

### Wake-on-LAN

*Nécessite Gladys 4.86.0 ou ultérieur.*

Même problème de position réseau, côté émission : un magic packet est un broadcast UDP, qui ne franchit jamais le bridge vers le réseau local. Déclarez `"network_wake": true` dans votre manifeste (affiché sur l'écran d'installation, comme les autres contrats d'autorisation — un accès non déclaré reçoit un `403`) et demandez au cœur de l'émettre :

```js
await gladys.wakeOnLan("64:e4:d5:b4:12:66"); // les formats « : », « - » et sans séparateur sont acceptés

// L'appareil ignore le broadcast limité ? Visez le broadcast du sous-réseau, ou changez le port :
await gladys.wakeOnLan("64:e4:d5:b4:12:66", { address: "192.168.1.255", port: 9 });
```

Le cœur construit toujours lui-même le magic packet standard de 102 octets (6 × `0xFF` suivis de la MAC répétée 16 fois) : vous ne fournissez jamais la charge utile, et le point d'entrée n'est donc pas un proxy UDP générique. Il est limité à **un réveil toutes les 2 secondes** par intégration (`429` au-delà), ce qui suffit à la boucle habituelle « on réessaie jusqu'à ce que l'appareil réponde ». Un appel résolu signifie que le paquet a été **émis**, pas que l'appareil s'est réveillé : interrogez l'appareil pour le confirmer.

### Sous-conteneurs et matériel

Certaines intégrations ont besoin de services compagnons (un broker MQTT, Frigate, un pont de protocole) ou d'un accès à un dongle USB ou à un Coral TPU. Déclarez-les dans le champ `containers` du manifeste (jusqu'à cinq), puis gérez leur cycle de vie via le SDK :

```js
await gladys.startContainer("mqtt", { env: { MQTT_PASSWORD: password } });

const containers = await gladys.getContainers();
const frigate = containers.find((c) => c.name === "frigate");
const coral = frigate.devices.find((d) => d.class === "coral-usb");
const detector = coral.granted && coral.available ? "edgetpu" : "cpu";
```

`getContainers()`, `startContainer(name, options?)`, `stopContainer(name)` et `restartContainer(name)` contrôlent les conteneurs compagnons. Quand l'utilisateur accorde ou révoque l'accès à un matériel, le gestionnaire `onHardwareUpdated` se déclenche pour que vous puissiez régénérer la configuration et redémarrer le conteneur concerné.

Chaque entrée de `container.ports` reprend votre déclaration du manifeste, plus le port hôte que Gladys a alloué :

```js
// [{ container_port: 5000, protocol: "tcp", host_port: 42115, label: { en: "Frigate UI" },
//    name: "frigate_ui", browsable: true }]
const [{ host_port: frigatePort }] = frigate.ports;
```

Le port hôte est **choisi par Gladys** (un port libre, conservé d'une recréation à l'autre, jamais déclaré dans le manifeste) : lisez-le ici plutôt que d'en supposer un. Il vaut `null` tant que le conteneur n'a jamais démarré. Deux champs optionnels du manifeste complètent la déclaration d'un port :

- `browsable` (`true` par défaut) : un port qui sert une interface web obtient un lien « Ouvrir `<label>` » sur l'écran de supervision. Mettez-le à `false` pour un port qu'un navigateur ne peut pas ouvrir — un point d'entrée WebSocket qui attend des appareils, par exemple — et Gladys affiche un simple badge `<label> : <port hôte>` à la place.
- `name` (`[a-z0-9_]`, de 2 à 20 caractères, unique dans tout le manifeste) : rend le port hôte alloué référençable depuis le placeholder `{{port:<name>}}` de votre formulaire de configuration, pour écrire une adresse de l'instance dans une phrase montrée à l'utilisateur (voir [Guider vos utilisateurs](#guider-vos-utilisateurs-dans-le-formulaire)).

### Journalisation

Le SDK fournit un logger structuré pour que les logs de votre conteneur soient lisibles directement depuis `docker logs` :

```js
import { logger, createLogger } from "@gladysassistant/integration-sdk";

logger.info("Démarrage de l'intégration...");

const log = createLogger({ name: "weather-station" });
log.child("poll").debug("rafraîchissement");
```

Le niveau de log provient de la variable d'environnement `LOG_LEVEL` (`debug`, `info`, `warn`, `error`, `silent` ; `info` par défaut). Le SDK journalise aussi son propre cycle de vie de connexion sous le nom `gladys-sdk`, si bien que les problèmes de connectivité sont diagnostiquables sans aucune configuration supplémentaire. Il reste silencieux par ailleurs : mettez `DEBUG=gladys-integration-sdk` pour obtenir ses logs de debug internes sur stderr.

Deux garanties utiles à connaître : le SDK **ne persiste rien sur le disque** (tout se resynchronise à la reconnexion, et `/data` reste entièrement à vous), et il **ignore silencieusement les types de messages qu'il ne connaît pas**, si bien qu'un Gladys plus récent ne casse jamais une intégration plus ancienne.

### Canaux de messagerie

Au lieu d'exposer des appareils, une intégration peut être un **canal de messagerie** : mettez `"type": "communication"` dans le manifeste pour construire un pont de chat ou de notifications (Telegram, Matrix, etc.). Plutôt que des appareils, vous échangez des messages avec des **contacts** que les utilisateurs relient à leur compte Gladys :

```js
// Gladys vous demande de délivrer un message sortant à un contact.
gladys.onSendMessage(async (contact, message) => {
  // message.file est une image jointe en base64, ou null.
  await sendToProvider(contact.id, message.text, message.file);
});

// Reliez un contact du fournisseur à un utilisateur Gladys à partir d'un code d'appairage.
const contact = await gladys.linkContact(code, providerUserId, "Alice");

// Transférez un message entrant du fournisseur vers Gladys.
await gladys.publishMessage(contactId, "La maison est maintenant vide.");
```

- `onSendMessage(cb)` : Gladys vous demande de délivrer un message. Son premier argument est le `contact` cible (`{ id }` pour un canal bidirectionnel, ou les champs de contact de l'utilisateur pour un canal en envoi seul), et le message porte un `text` et un `file` optionnel (une image jointe en base64, ou `null`).
- `publishMessage(contactId, text, opts?)` : transfère un message entrant vers Gladys (texte du message jusqu'à 4096 caractères).
- `linkContact(code, contactId, name?)` : relie un contact du fournisseur à un utilisateur Gladys à partir d'un code d'appairage à usage unique (valable 15 minutes), et retourne le selector de l'utilisateur, son prénom et sa langue.
- `getContacts()` : liste les contacts actuellement reliés à ce canal.

Une intégration `communication` déclare, via le champ obligatoire `messaging` du manifeste, à laquelle des **deux familles** elle appartient :

- **Les canaux de chat bidirectionnels** (`"messaging": { "receive": true }`, les bots à la Telegram) : l'utilisateur relie son compte avec un code court envoyé dans le canal, puis dialogue avec le cerveau de Gladys depuis celui-ci. `onSendMessage` reçoit `{ id }`, le contact relié.
- **Les canaux de notification en envoi seul** (`"messaging": { "receive": false }`, à la Free Mobile SMS ou CallMeBot) : il n'existe aucun chemin entrant, donc aucun code d'appairage non plus. Chaque utilisateur saisit ses propres identifiants dans le bloc « Mon compte » de l'écran de configuration, décrit par le `contact_schema` du manifeste (même format à plat que `config_schema`), et Gladys les transmet à votre gestionnaire avec chaque message sortant :

```json
"messaging": { "receive": false },
"contact_schema": [
  { "key": "username", "type": "string", "label": { "en": "Free Mobile login" }, "required": true },
  { "key": "access_token", "type": "secret", "label": { "en": "SMS API key" }, "required": true }
]
```

```js
gladys.onSendMessage(async (contact, message) => {
  // contact porte les valeurs du contact_schema de l'utilisateur ciblé
  await sendFreeMobileSms(contact.username, contact.access_token, message.text);
});
```

Les utilisateurs sans compte relié ou sans identifiants configurés sont ignorés par Gladys et n'atteignent jamais votre gestionnaire. Une intégration `communication` a un écran de Configuration (issu de son `config_schema`) mais pas d'onglet Appareils ni Découverte.

### Fournisseurs météo

*Nécessite Gladys 4.85.0 ou ultérieur.*

Mettez `"type": "weather"` dans votre manifeste et votre intégration devient un **fournisseur météo** : Météo France, Open-Meteo, AccuWeather, un service météorologique national, ou votre propre agrégation. Comme un canal de messagerie, elle n'a ni onglet Appareils ni onglet Découverte, ne publie aucun appareil ni aucun état — elle répond aux demandes météo du cœur de Gladys via une **API de fournisseur dédiée**, et Gladys en alimente le widget météo du tableau de bord, l'assistant conversationnel (« quel temps fera-t-il demain ? ») et les déclencheurs de scène sur alerte météo.

Installer une intégration météo **prend le pas sur le service OpenWeather intégré, sans aucune configuration**, et l'arrêter ou la désinstaller rebascule automatiquement. Les utilisateurs peuvent aussi épingler un fournisseur précis depuis la configuration du widget météo, quand plusieurs sont installés.

Tout passe par un seul gestionnaire, qui résout le **format pivot météo** — une structure indépendante du fournisseur, généralisée à partir de ce qu'exposent les grands fournisseurs, pour que le cœur n'ait jamais à connaître le vôtre par son nom :

```js
import {
  WEATHER_CONDITIONS,
  WEATHER_ALERT_SEVERITIES,
  WEATHER_ALERT_TYPES,
} from "@gladysassistant/integration-sdk";

gladys.onWeatherGet(async ({ latitude, longitude, language, units }) => {
  const data = await fetchProviderForecast(latitude, longitude, language, units);
  return {
    // Obligatoires : temperature, weather (la condition), datetime.
    temperature: data.current.temperature,
    weather: WEATHER_CONDITIONS.RAIN,
    datetime: new Date().toISOString(),
    // Champs actuels optionnels, simplement ignorés si votre fournisseur ne les a pas :
    apparent_temperature: data.current.feelsLike,
    humidity: 80, // les pourcentages vont de 0 à 100
    pressure: 1013,
    wind_speed: 4.2,
    wind_direction: 220,
    uv_index: 3,
    sunrise: data.current.sunrise,
    sunset: data.current.sunset,
    is_day: data.current.isDay, // booléen strict, pilote la variante d'icône jour/nuit
    // Prévisions (Gladys conserve jusqu'à 24 heures et 8 jours) :
    hours: data.hours.map((h) => ({ temperature: h.temp, weather: toCondition(h), datetime: h.time })),
    days: data.days.map((d) => ({ temperature_min: d.min, temperature_max: d.max, datetime: d.date })),
    // Alertes au format CAP, jusqu'à 10 (vigilance Météo France : jaune -> moderate, orange -> severe, rouge -> extreme) :
    alerts: [
      {
        severity: WEATHER_ALERT_SEVERITIES.SEVERE,
        event: "Orages violents",
        type: WEATHER_ALERT_TYPES.THUNDERSTORM,
      },
    ],
  };
});
```

Le contrat, point par point :

- **`units` est la préférence de l'utilisateur qui demande**, `metric` (°C, m/s, hPa, mm, km) ou `us` (°F, mph, in, mi) : retournez vos valeurs dans ce système d'unités. Les pourcentages (`humidity`, `cloud_cover`, `precipitation_probability`) vont toujours de 0 à 100, jamais sous forme de fraction entre 0 et 1.
- **`weather` est une condition de l'énumération pivot** (`WEATHER_CONDITIONS`) : `clear`, `partly-cloudy`, `cloud`, `fog`, `drizzle`, `rain`, `pouring`, `sleet`, `hail`, `snow`, `thunderstorm`, `wind`, `night`, `unknown`. Faites correspondre les codes de votre fournisseur à ces valeurs ; toute autre valeur est ramenée à `unknown` (icône neutre).
- **`is_day` porte le signal jour/nuit**, un booléen strict optionnel sur les conditions actuelles et sur chaque entrée de `hours` : `weather` porte la météo, `is_day` pilote la variante de rendu. La condition `night` reste acceptée pour compatibilité mais est **dépréciée côté fournisseurs** — une nuit pluvieuse, c'est `weather: "rain", is_day: false`, pas `"night"`.
- **Chaque entrée de prévision a ses propres champs obligatoires** : `temperature`, `weather` et `datetime` pour une entrée de `hours` ; `temperature_min`, `temperature_max` et `datetime` pour une entrée de `days`. `days` peut inclure ou non le jour courant : les consommateurs filtrent par date calendaire, vous n'avez donc jamais à commencer par aujourd'hui.
- **Les alertes suivent le standard CAP** : `severity` (`minor`, `moderate`, `severe`, `extreme`) et `event` sont obligatoires, `description`, `start`, `end` et `type` sont optionnels. Le `type` de phénomène (`wind`, `rain`, `flood`, `thunderstorm`, `snow`, `heat`, `cold`, `avalanche`, `coastal`, `fog`) permet à Gladys de traduire et d'illustrer l'alerte là où du texte libre ne le permet pas ; un type invalide est ignoré et l'alerte est conservée, rendue à partir de son seul `event`.
- **L'accusé de réception est attendu jusqu'à 15 secondes** (au lieu des 5 standard), ce qui laisse le temps à un appel frais vers l'API d'un tiers. Lever une exception — fournisseur non configuré, API en panne — met la commande en échec, et Gladys bascule sur le fournisseur disponible suivant.
- **La charge utile est normalisée et bornée par le cœur** : les champs inconnus sont ignorés, les nombres doivent être finis, les dates doivent être analysables, les tableaux sont plafonnés (24 `hours`, 8 `days`, 10 `alerts`, 3 `images`), et les chaînes des alertes sont tronquées (`event` jusqu'à 100 caractères, `description` jusqu'à 5 000 — les bulletins de vigilance sont longs).

Deux extensions optionnelles complètent le type.

**Les images du fournisseur** (une carte de vigilance, un radar de pluie, une vue satellite). La charge utile météo ne déclare jamais que des **métadonnées** — un tableau `images` d'au plus trois entrées `{ key, label? }`, où `key` respecte `^[a-z0-9][a-z0-9-]{0,31}$` — et les octets voyagent à la demande :

```js
gladys.onWeatherGetImage(async (key) => {
  const png = await fetchVigilanceMap(); // retourne un Buffer
  return png.toString("base64"); // base64 BRUT, sans préfixe « data: »
});
```

Gladys valide les octets décodés (PNG ou JPEG, jusqu'à 500 Ko), les met en cache 10 minutes par clé, et les sert au navigateur depuis sa propre origine : l'adresse IP de vos utilisateurs n'atteint donc jamais un serveur tiers. Seule une clé déclarée dans votre dernière charge utile météo peut être demandée.

**Le signal de fraîcheur.** Gladys réévalue les déclencheurs de scène sur alerte météo lors d'une vérification planifiée toutes les 30 minutes, obtenue via `onWeatherGet` et comparée sur les alertes normalisées. Un fournisseur qui *sait* que quelque chose a changé en amont peut faire mieux — jamais en poussant des données :

```js
onUpstreamVigilanceChange(() => gladys.requestWeatherRefresh());
```

`requestWeatherRefresh()` signifie uniquement « re-sollicite-moi maintenant » : les données réentrent par le chemin habituel `onWeatherGet`, et la scène se déclenche quelques secondes plus tard au lieu d'attendre 30 minutes. Le signal ne transporte rien, n'attend aucune réponse, et est limité à un par minute et par intégration (silencieusement ignoré au-delà).

Rien d'autre n'est requis de votre côté : le déclencheur de scène sur alerte météo appartient au cœur et fonctionne à l'identique avec tous les fournisseurs.

### Widgets de tableau de bord

*Nécessite Gladys 5.1.0 ou plus récent.*

Beaucoup de ce que sait une intégration n'est pas un appareil : une prévision de production, un plan de charge, la station la moins chère du coin, l'état d'un aspirateur robot. Déclarez jusqu'à cinq `widgets` dans votre manifeste et Gladys les place dans le sélecteur de widgets de l'éditeur de tableau de bord, dans leur propre section, sous le nom de votre intégration.

```json
"widgets": [
  {
    "key": "charging_plan",
    "label": { "en": "Charging plan", "fr": "Plan de charge" },
    "description": { "en": "When the car will charge tonight.", "fr": "Quand la voiture va charger cette nuit." },
    "icon": "battery-charging",
    "settings": [
      { "key": "car", "type": "select", "source": "devices", "label": { "en": "Car", "fr": "Voiture" } }
    ],
    "action_timeout_seconds": 30
  }
]
```

Le manifeste déclare l'**identité** du widget : sa `key`, son `label` multilingue (3 à 30 caractères), une `description` et une icône Feather optionnelles, et jusqu'à dix `settings` par instance, dans la grammaire du `config_schema`. Ces réglages vivent dans le JSON du tableau de bord, que tous les utilisateurs d'un tableau partagé peuvent lire : les champs `secret`, `oauth2` et `account_link` y sont donc refusés. Un réglage `source: "devices"` est la bonne façon de lier une instance de widget à l'un de vos appareils.

Le **contenu**, lui, est produit à la volée et pas stocké dans le manifeste, ce qui permet à un aspirateur en train de nettoyer de renvoyer une carte différente d'un aspirateur sur sa base :

```js
gladys.onWidgetGet("charging_plan", async ({ settings, language, units }) => {
  const plan = await computePlan(settings.car);
  return {
    ttl_seconds: 300,
    components: [
      { type: "text", variant: "caption", text: { en: "Off-peak hours", fr: "Heures creuses" } },
      { type: "value", value: plan.targetPercent, unit: "%", label: { en: "Target", fr: "Objectif" }, color: "success" },
      { type: "chart", chart_type: "area", unit: "kW", now_marker: true, series: [{ points: plan.points }] },
      { type: "button", label: { en: "Charge now", fr: "Charger maintenant" }, style: "primary",
        action: { key: "charge_now", params: {} } },
    ],
  };
});
```

Gladys récupère le contenu quand un tableau de bord affiche le widget, le met en cache par réglages, langue et unités, puis le redemande à l'expiration du `ttl_seconds` (10 à 3600 secondes, 60 par défaut). Votre handler est attendu pendant 15 secondes maximum.

**Vous décrivez quoi afficher, Gladys décide de quoi ça a l'air.** Pas de HTML, pas de CSS, pas de script, pas de couleurs ni de tailles personnalisées. Vous envoyez un arbre de contenu dans un vocabulaire fixe et le cœur fait le rendu, ce qui donne à chaque widget le thème courant, le mode sombre, la mise en page mobile, la langue et les formats de nombres de l'utilisateur, et la compatibilité avec les évolutions de l'interface.

Le vocabulaire compte huit types de composants :

| `type` | Rendu |
| --- | --- |
| `text` | Un `heading`, un paragraphe `body` ou une légende `caption` discrète, en texte brut échappé. |
| `value` | Une tuile : une valeur courte, avec `unit`, `label`, `icon` et `color` sémantique optionnels. |
| `gauge` | Un arc radial de la taille d'une tuile, entre `min` et `max`. |
| `status` | 1 à 10 lignes libellé/valeur avec une pastille de couleur. |
| `chart` | 1 à 4 séries d'au plus 300 points, ou 1 à 4 de vos `device_features` sur un `interval`, avec jusqu'à 8 `annotations` et un `now_marker` optionnel. |
| `card-list` | 1 à 12 cartes en `grid`, ou 1 à 8 lignes en `list`, chacune avec titre, date, image, badge, description et jusqu'à 3 liens. |
| `image` | Une image dans un cadre 16:9 fixe. |
| `button` | Une pastille portant exactement un `action`, un `device_feature` + `value`, ou un `link` https. |

Les couleurs sont une énumération sémantique (`neutral`, `primary`, `success`, `warning`, `danger`, `info`) que le cœur transpose dans le thème, dans les deux modes, jamais une valeur hexadécimale. Chaque champ texte accepte une chaîne simple ou un objet multilingue. Les dates sont des chaînes ISO 8601 que le cœur formate dans la locale et le fuseau horaire de l'utilisateur.

Une carte a aussi un **budget de contenu**, pour qu'un widget ne puisse pas être surchargé par construction : au plus 8 composants, 1 composant principal (`chart`, `card-list` ou `image`), 6 tuiles, 2 textes dont un `body`, 1 `status` et 4 boutons. Tout ce qui dépasse une limite est retiré dans l'ordre du contenu, donc mettez l'important en premier. Le cœur impose également l'ordre d'affichage (en-tête, tuiles, composant principal, états, boutons), quel que soit l'ordre que vous envoyez.

Trois choses de plus qu'un widget sait faire :

```js
// Un bouton qui vous rappelle. `params` vient du contenu que vous avez envoyé, jamais d'une saisie utilisateur.
gladys.onWidgetAction("charging_plan", async (actionKey, params, { settings }) => {
  await startCharge(settings.car);
  return { en: "Charging started", fr: "Charge lancée" };
});

// Une image déclarée dans le contenu, servie par Gladys plutôt que récupérée chez un tiers.
gladys.onWidgetGetImage(async (imageKey) => toBase64(await renderMap(imageKey)));

// « Redemande-moi maintenant », quand vos données ont changé avant l'expiration du TTL.
gladys.requestWidgetRefresh("charging_plan");
```

- `onWidgetAction(key, cb)` : renvoie un message toast optionnel, attendu pendant l'`action_timeout_seconds` du widget (5 à 120, 30 par défaut). Après une action réussie, le cœur jette le contenu en cache et tous les tableaux de bord ouverts le redemandent.
- `onWidgetGetImage(cb)` : enregistré une seule fois pour toutes vos clés d'image. Renvoyez du base64 brut (sans préfixe `data:`) d'un PNG, JPEG ou WebP, d'au plus 300 Ko décodés et 4096 par 4096 pixels. Le cœur valide et refuse, il ne recompresse jamais : redimensionnez de votre côté. Une image validée est mise en cache une heure par clé, donc quand les octets changent, changez la clé.
- `requestWidgetRefresh(key)` : envoi sans réponse, limité à un par 10 secondes et par widget. Les tuiles et les graphiques liés à une fonctionnalité d'appareil se mettent à jour tout seuls et n'en ont pas besoin.

Votre contenu n'est jamais considéré comme fiable : le cœur le normalise et le borne avant qu'il atteigne l'interface, en retirant les types de composants et les champs inconnus, en tronquant les textes, en limitant les tableaux et en n'acceptant que les liens `https`. Lancez votre intégration avec `DEBUG=gladys-integration-sdk` et le SDK journalise ce que le cœur retirerait ou tronquerait, ou appelez directement `validateWidgetContent(content)` et `validateWidgetImage(base64)` dans vos tests.

#### Un formulaire derrière un bouton

*Nécessite Gladys 5.2.0 ou supérieur.*

Au repos, un widget reste en lecture et en tap, mais un bouton peut demander quelques valeurs avant d'agir : le prix d'une livraison de granulés tapé sur la tablette murale, un nombre de minutes, un choix dans une liste. Déclarez des `fields` sur son `action` (4 au maximum, de type `string`, `number`, `boolean` ou `select`, dans la grammaire du `config_schema`) :

```js
gladys.onWidgetGet("pellets", async () => ({
  components: [
    { type: "value", value: stock.bags, unit: "sacs", label: { en: "Stock", fr: "Stock" } },
    {
      type: "button",
      label: { en: "Pallet delivered", fr: "Palette livrée" },
      icon: "truck",
      action: {
        key: "delivery",
        fields: [
          { key: "bags", type: "number", required: true, min: 1, max: 200, default: 72,
            label: { en: "Bags delivered", fr: "Sacs livrés" } },
          { key: "price_per_bag", type: "number", required: true, min: 0, max: 50, default: stock.lastPrice,
            label: { en: "Price per bag", fr: "Prix par sac" } },
        ],
      },
    },
  ],
}));

gladys.onWidgetAction("pellets", async (actionKey, params, { values }) => {
  await stock.recordDelivery(values.bags, values.price_per_bag); // validé par le cœur
  return { en: `${values.bags} bags added`, fr: `${values.bags} sacs ajoutés` };
});
```

Un tap sur le bouton ouvre le formulaire dans la carte, pré-rempli avec les `default`, qui sont des valeurs calculées à l'exécution : ici, le dernier prix payé. Gladys valide ce que l'utilisateur a tapé par rapport à votre déclaration avant que quoi que ce soit ne vous parvienne (clé inconnue, valeur invalide, texte de plus de 1 000 caractères ou champ obligatoire manquant sont refusés, valeurs par défaut appliquées), et vous le relaie dans `values`, à côté de `params` et jamais fusionné avec. `values` est absent d'une action sans `fields`.

Pas de `section`, `multi_select`, `secret`, `oauth2`, `account_link` ni `source` dans ces champs : le contenu est produit à l'exécution, listez donc les options vous-même. Une déclaration de `fields` invalide supprime le bouton. Une valeur tapée est un **événement** utilisateur (une livraison a eu lieu, à ce prix), jamais une écriture dans votre configuration, qui reste réservée aux administrateurs.

Un cœur plus ancien ignore `fields` et lance l'action sans `values` : déclarez un `gladys_version` qui démarre à `5.2.0`, ou refusez une action reçue sans elles.

### Déclencheurs et actions de scène

*Nécessite Gladys 5.1.0 ou plus récent.*

Une fonctionnalité d'appareil est un **état**, et `POST /state` couvre très bien ce cas. Ce qu'elle ne couvre pas, c'est ce qui **arrive** : une plaque d'immatriculation reconnue dans l'allée, une sonnette pressée, un tag NFC scanné. Et écrire une valeur n'est pas la même chose que lancer une **opération** avec des paramètres et un résultat, comme « prends un instantané et donne-moi l'image ».

Déclarez `scene_triggers` et `scene_actions` dans votre manifeste (jusqu'à 20 de chaque) et ils apparaissent dans l'éditeur de scènes à côté de ceux de Gladys, dans une catégorie « Intégrations ». N'importe quel type d'intégration peut en déclarer.

```json
"scene_triggers": [
  {
    "key": "object_detected",
    "label": { "en": "Object detected", "fr": "Objet détecté" },
    "fields": [
      { "key": "camera", "type": "select", "source": "devices", "required": true,
        "label": { "en": "Camera", "fr": "Caméra" } },
      { "key": "zone", "type": "string", "label": { "en": "Zone", "fr": "Zone" } }
    ],
    "variables": [
      { "key": "label", "type": "string", "label": { "en": "Object type", "fr": "Type d'objet" } },
      { "key": "score", "type": "number", "label": { "en": "Confidence", "fr": "Confiance" } }
    ]
  }
],
"scene_actions": [
  {
    "key": "create_snapshot",
    "label": { "en": "Take a snapshot", "fr": "Prendre un instantané" },
    "timeout_seconds": 20,
    "fields": [
      { "key": "camera", "type": "select", "source": "devices", "required": true,
        "label": { "en": "Camera", "fr": "Caméra" } }
    ],
    "outputs": [{ "key": "image", "type": "string", "label": { "en": "Snapshot", "fr": "Instantané" } }]
  }
]
```

`fields` utilise la même grammaire plate que le `config_schema` (10 au maximum par déclaration) et Gladys en génère le formulaire dans l'éditeur de scènes. Sur un déclencheur, ces champs sont les **filtres** que l'auteur de la scène configure, et un champ laissé vide accepte n'importe quelle valeur. Les `variables` (20 au maximum) sont les détails que porte votre événement, exposés aux étapes suivantes de la scène sous la forme `{{triggerEvent.data.<key>}}`. Sur une action, les `outputs` sont les valeurs que vous renvoyez, disponibles pour les étapes d'après.

On déclenche avec `publishSceneEvent` :

```js
await gladys.publishSceneEvent("object_detected", {
  camera: ids.device,
  label: "person",
  zone: "driveway",
  score: 0.92,
});
```

`data` est plat : 30 clés au maximum, chacune une chaîne d'au plus 1 000 caractères, un nombre fini, un booléen ou `null`. Jamais d'objet imbriqué ni de tableau, parce qu'un événement porte des détails, pas une charge utile à interpréter. Le cœur construit les filtres et les variables à partir de votre déclaration, compare les filtres à ce que chaque auteur de scène a configuré, et lance les scènes qui correspondent. Envoyez un événement **par transition**, pas un instantané périodique : la limite est de 300 événements par minute et par intégration.

**Vous n'apprenez jamais quelles scènes existent.** Vous émettez un événement typé, le cœur fait la correspondance. Il n'y a rien à fuiter, rien à resynchroniser quand vous vous reconnectez, et la configuration de l'utilisateur reste dans Gladys. Un `publishSceneEvent` résolu veut dire « accepté et évalué une fois », pas « une scène s'est exécutée ». La correspondance se fait par égalité et appartenance sur les champs déclarés, rien de plus : pas d'opérateur, pas de seuil, pas de durée. Si vous avez besoin d'un `>` sur une valeur, c'est que cette valeur est un état et qu'elle a sa place sur une fonctionnalité d'appareil.

On traite une action avec `onSceneAction` :

```js
gladys.onSceneAction("create_snapshot", async (fields) => {
  const image = await grabSnapshot(fields.camera);
  return { image };
});
```

Les champs arrivent **résolus** : variables de scène substituées, valeurs par défaut appliquées, validation faite par le cœur contre votre déclaration. Renvoyez un objet de vos `outputs` déclarés (des scalaires uniquement, chaînes plafonnées à 10 000 caractères) ou rien. Votre handler est attendu pendant le `timeout_seconds` déclaré (5 à 120, 30 par défaut), compté à partir du moment où la scène atteint l'action. Lever une exception fait échouer cette action uniquement : la scène le journalise et continue. Une action est émise une seule fois, sans file d'attente ni réessai.

Une image n'est pas un output : publiez-la avec `publishCameraImage` et laissez la scène utiliser les actions caméra du cœur.

### Intégrations sans appareil : le type `provider`

*Nécessite Gladys 5.1.0 ou plus récent.*

Certaines intégrations n'ont aucun appareil. Un indice de prix des carburants, un flux de sorties cinéma, une passerelle qui ne fait que relayer des événements : tout leur contrat tient dans ce qu'elles déclarent. Celles-là utilisent `"type": "provider"`, qui doit déclarer au moins un champ parmi `widgets`, `scene_triggers`, `scene_actions` et, depuis Gladys 5.2.0, `energy_contracts`.

Une intégration `provider` a les écrans Configuration, Supervision et Logs, et pas d'onglet Appareils ni Découverte, exactement comme les types `communication` et `weather`. Tout le reste du manifeste fonctionne de la même façon.

Les widgets et les déclarations de scène sont des **capacités, pas des types** : une intégration `device` peut aussi en déclarer, et devrait souvent le faire. Une intégration d'aspirateur robot publie ses appareils, un widget pour son état et une action de scène « nettoyer une pièce », le tout depuis le même manifeste.

### Calendriers : le type `calendar`

*Nécessite Gladys 5.2.0 ou supérieur.*

Un fournisseur de calendriers (un serveur CalDAV ou Nextcloud, iCloud avec un mot de passe d'application, un flux ICS public pour un emploi du temps scolaire ou la collecte des déchets...) est une intégration externe de type `"calendar"`. **L'intégration synchronise, le cœur stocke** : les calendriers et les événements que vous poussez alimentent la vue calendrier, le déclencheur et les actions de scène calendrier et l'assistant, exactement comme les calendriers de l'intégration CalDAV interne. Gladys n'écrit jamais chez le fournisseur.

Les calendriers sont des données personnelles, ils appartiennent donc aux utilisateurs. La page de l'intégration montre à **chaque utilisateur** un bloc « Mes calendriers » : les champs de votre `account_schema` facultatif (au format du `config_schema`, avec des valeurs par utilisateur) et un bouton d'activation. **Activer, c'est consentir** : vous ne synchronisez que les utilisateurs qui ont activé l'intégration, et chacun a, sur chaque calendrier que vous poussez, un interrupteur `sync` (ignorer ce calendrier) et un interrupteur `shared` (visible par le foyer, et seulement alors par les scènes).

```json
{
  "type": "calendar",
  "account_schema": [
    { "key": "server_url", "type": "string", "label": { "en": "Server URL", "fr": "URL du serveur" }, "required": true },
    { "key": "app_password", "type": "secret", "label": { "en": "App password", "fr": "Mot de passe d'application" }, "required": true }
  ]
}
```

```js
const syncUser = async ({ user, config }) => {
  const client = await caldav.connect(config.server_url, config.app_password); // votre code fournisseur
  // Chaque identifiant est propre à l'utilisateur : ext:<selector>:<user_selector>:<id fournisseur>.
  const id = (providerId) => gladys.externalId(`${user.selector}:${providerId}`);
  const calendars = await client.calendars();
  await gladys.publishCalendars(user.selector, calendars.map((c) => ({ external_id: id(c.url), name: c.name, color: c.color })));
  const skipped = new Set((await gladys.getCalendars(user.selector)).filter((c) => !c.sync).map((c) => c.external_id));
  for (const calendar of calendars) {
    if (skipped.has(id(calendar.url))) continue;
    const window = { from: startOfMonth, to: addMonths(startOfMonth, 12) };
    await gladys.publishCalendarEvents(
      id(calendar.url),
      (await client.events(calendar, window)).map((e) => ({
        external_id: id(e.uid + (e.recurrenceId || "")),
        name: e.summary,
        start: e.start, // une date-heure ISO, ou "2026-08-15" pour un événement sur la journée
        end: e.end, // exclusive pour un événement sur la journée, comme en iCalendar
        full_day: e.allDay,
        location: e.location,
      })),
      window,
    );
  }
};

gladys.on("connected", async () => {
  for (const account of await gladys.getCalendarAccounts()) await syncUser(account);
});
gladys.onCalendarAccountUpdated(async (userSelector) => {
  const account = (await gladys.getCalendarAccounts()).find((a) => a.user.selector === userSelector);
  if (account) await syncUser(account);
  else stopSyncing(userSelector); // désactivé : ses calendriers sont déjà supprimés
});
```

Les règles qui gardent une synchronisation juste :

- **Des identifiants propres à l'utilisateur** : chaque `external_id` de calendrier et d'événement commence par `ext:<selector>:<user_selector>:` (255 caractères au maximum). Deux utilisateurs qui synchronisent le même calendrier chez le fournisseur n'entrent jamais en collision, et un événement republié sous un autre calendrier du même utilisateur est déplacé, pas dupliqué.
- **Qui possède quel champ** : `name`, `description` et `color` sont à vous, écrasés à chaque envoi. `sync`, `shared` et `selector` appartiennent à l'utilisateur et ne sont jamais touchés. Un calendrier poussé commence privé.
- **Une fenêtre remplace son contenu** : avec `window: { from, to }`, vos événements qui chevauchent la fenêtre et qui sont absents de la liste sont supprimés, une suppression côté fournisseur se propage donc en republiant simplement. Les événements créés à la main dans Gladys ne sont jamais supprimés. Une fenêtre, une requête : au-delà de 500 événements, découpez la période en sous-fenêtres disjointes. Sans `window`, c'est un simple upsert.
- **Des limites** : 50 calendriers par utilisateur, 500 événements par requête, 30 écritures de calendrier par minute et par intégration. Dépliez vous-même les récurrences, sur un horizon borné.
- **Prévenu dans les deux sens** : `onCalendarAccountUpdated(userSelector)` se déclenche quand un utilisateur active ou désactive l'intégration, change ses valeurs de compte ou bascule un interrupteur. Il est perdu pendant que vous êtes déconnecté : relisez donc `getCalendarAccounts()` et `getCalendars()` à chaque connexion.

Vous ne voyez jamais que vos propres calendriers, jamais les autres calendriers de l'utilisateur. L'OAuth par utilisateur (Google Agenda, Outlook) n'est pas disponible dans cette première version : les champs `oauth2` et `account_link` sont refusés dans un `account_schema`.

### Contrats d'énergie

*Nécessite Gladys 5.2.0 ou supérieur.*

Depuis Gladys 5.2, un contrat d'énergie est un ensemble de règles interprétées par un moteur de tarification dans le cœur (plages horaires, jours de la semaine, saisons, calendriers tarifaires, tranches de consommation, prix spot, frais fixes, taxes, composante de puissance). Une intégration peut publier un contrat **entièrement**, sans aucune modification de Gladys, avec le champ de capacité `energy_contracts`, utilisable par tous les types d'intégration :

- des **modèles** (`templates`) : les contrats qu'elle propose, affichés dans l'assistant de création de contrat à côté du catalogue communautaire. En mode `"rules"`, le modèle porte une définition de tarif calculée par le moteur. En mode `"delegated"`, l'intégration tarifie elle-même les créneaux de 30 minutes ;
- des **calendriers** : les valeurs datées que lisent les modèles, et que l'intégration alimente : couleurs de jour, jours fériés, jours de pointe, prix spot par 30 ou 15 minutes.

```json
"energy_contracts": {
  "templates": [
    { "key": "hydro-quebec-d", "name": { "en": "Hydro-Québec Rate D", "fr": "Hydro-Québec tarif D" }, "country": "CA", "currency": "CAD",
      "timezone": "America/Toronto", "pricing_mode": "rules", "version": "2026-04-01",
      "calendars": ["hq-critical-peaks"], "inputs": [{ "key": "subscribed_power", "type": "number", "unit": "kW" }],
      "tariff": { "tariff_version": 1, "calendars": ["hq-critical-peaks"], "components": ["…"] } },
    { "key": "octopus-agile", "name": { "en": "Octopus Agile" }, "country": "GB", "currency": "GBP",
      "timezone": "Europe/London", "pricing_mode": "delegated", "version": "1",
      "inputs": [{ "key": "region", "type": "select", "options": ["A", "B", "C"] }] }
  ],
  "calendars": [
    { "key": "hq-critical-peaks", "granularity": "day", "values": ["normal", "critical-peak"], "timezone": "America/Toronto" },
    { "key": "spot-fi", "granularity": "fifteen_minutes", "currency": "EUR", "timezone": "Europe/Helsinki" }
  ]
}
```

```js
// Alimenter un calendrier : upsert par date de début. Une valeur modifiée recalcule les coûts qui la lisent.
await gladys.publishEnergyCalendar("hq-critical-peaks", [{ date: "2026-01-12", value: "critical-peak" }]);
await gladys.publishEnergyCalendar("spot-fi", slots.map((s) => ({ starts_at: s.start, price: s.eurPerKwh })));

// Tarification déléguée : un coût par créneau d'une demi-heure d'une période de facturation.
gladys.onEnergyPrice(async ({ contract, billing_period, cumulative_before, intervals }) => {
  const prices = await agile.getPrices(contract.inputs.region, intervals);
  return intervals.map(({ starts_at, kwh }) => ({ starts_at, cost: kwh * prices.get(starts_at), label: "Agile" }));
});
// Le prix actuel, pour le widget du tableau de bord et la condition de scène.
gladys.onEnergyCurrent(async ({ contract }) => {
  const slot = await agile.getCurrentSlot(contract.inputs.region);
  return { price: slot.price, valid_until: slot.end, next_price: slot.nextPrice };
});
```

À savoir :

- **Jusqu'à 20 modèles et 10 calendriers.** La `key` d'un modèle ne change jamais une fois publiée : les contrats la stockent.
- **Les clés de calendrier sont globales** : un calendrier par clé dans une instance Gladys, possédé par la première intégration installée qui le déclare. Une clé ne porte jamais de préfixe de fournisseur, un modèle écrit pour `spot-fr` marche donc quelle que soit l'intégration qui alimente `spot-fr`. Sa granularité (`day`, `thirty_minutes` ou `fifteen_minutes`) ne change jamais.
- **Les entrées de calendrier sont bornées** : 2 000 par appel, de 5 ans en arrière à 7 jours en avant, alignées sur la granularité, avec exactement un `value` (parmi les `values` déclarées) ou un `price` (par kWh, éventuellement négatif).
- **La tarification déléguée n'est jamais crue sur parole** : chaque créneau demandé doit recevoir exactement un coût fini, sous une borne de bon sens. Une réponse invalide ou une exception échoue comme un timeout : les créneaux ne reçoivent pas de nouveau coût (jamais un zéro silencieux), et le passage suivant réessaie, la même requête doit donc donner la même réponse. Vous ne recevez jamais le compteur ni son historique, seulement les créneaux à tarifer.
- **Cycle de vie** : une intégration arrêtée garde ses contrats `rules` calculés tant que ses calendriers sont alimentés. Une désinstallation conserve les contrats et les calendriers.

#### Les fournisseurs dont les relevés arrivent après coup

Un compteur connecté publie un **index** cumulé, et le cœur en déduit le reste : la consommation 30 minutes, son coût, le rattachement au compteur principal. Ce chemin est en direct, en revanche : un index publié avec un jour de retard (Hydro-Québec, et tous les portails de fournisseurs qui servent les relevés de la veille) écraserait une journée entière dans une seule demi-heure. Une telle intégration ne publie **pas d'index** mais une fonctionnalité de consommation qu'elle alimente elle-même, `energy-sensor` / `thirty-minutes-consumption` (ce dont a besoin un tarif à plages horaires ou à pointes) ou `daily-consumption`, et date chaque créneau :

```js
// 30-minute slots of the Gladys timezone, or `date` (the local YYYY-MM-DD) on a daily feature.
// Upserted by instant: a corrected reading replaces the stored value, an unchanged one writes nothing.
const { count, changed_from } = await gladys.publishEnergyConsumption(ids.feature("consumption"), [
  { starts_at: "2026-01-12T05:00:00Z", kwh: 0.42 },
  { starts_at: "2026-01-12T05:30:00Z", kwh: 0.38 },
]);
```

Le cœur dérive la fonctionnalité de coût de cette consommation et recalcule les coûts depuis la plus ancienne valeur modifiée (au plus une fois par compteur toutes les 10 minutes). Les créneaux sont bornés : 2 000 par appel, `kwh` fini et ≥ 0, alignés, écoulés et vieux de 5 ans au plus. La fonctionnalité doit appartenir à votre intégration et avoir été créée par l'utilisateur (`404` d'ici là : réessayez une fois l'appareil créé). Ces états ne passent jamais par `publishStates`. Déclarez un `gladys_version` qui démarre à `5.2.0`.

La grammaire des tarifs du mode `rules` est décrite dans [la spécification des contrats d'énergie](https://github.com/GladysAssistant/Gladys/blob/master/docs/specs/energy-contracts.md) du dépôt Gladys.

### Fournisseurs d'IA : le type `ai`

*Nécessite Gladys 5.3.0 ou supérieur.*

Avec `"type": "ai"`, votre intégration devient un **fournisseur d'IA** : Claude, OpenAI, Mistral, DeepSeek, un modèle qui tourne sur votre machine. Elle a les écrans Configuration, Supervision et Logs, sans onglet Appareils ni Découverte. Tout ce que l'assistant fait avec une IA (le chat, le routeur d'intentions, l'action de scène « Demander à l'IA », le résumé hebdomadaire) s'exécute sur l'instance Gladys. La seule chose qui vous est envoyée est une **requête de chat completion compatible OpenAI**, et vous répondez par une completion compatible OpenAI. Vous n'affichez rien et n'appelez aucun outil vous-même.

```js
client.onAiChat(async (request) => {
  // request : messages, tools, tool_choice, max_tokens, purpose, categories
  const completion = await callMyModel(request);
  return completion; // une completion compatible OpenAI : choices[0].message
});
```

- `purpose` vaut `chat`, `intent-classification` ou `weekly-digest`, ce qui vous permet de choisir un modèle économique pour le routeur et un modèle puissant pour la création de scènes. Gladys retire le champ `model` : vous choisissez le modèle dans votre propre `config_schema`.
- Gladys ne garde que `choices[0].message` (`content` jusqu'à 50 000 caractères, jusqu'à 20 `tool_calls`) et ignore le reste. Une réponse invalide fait échouer la requête.
- Vous avez 120 secondes pour répondre (20 secondes pour `intent-classification`), et 4 requêtes au plus s'exécutent en même temps : les suivantes échouent aussitôt avec une réponse « fournisseur occupé ».
- Un administrateur choisit le fournisseur dans la page des réglages de l'IA. Gladys ne bascule jamais en silence vers Gladys Plus : un fournisseur arrêté ou en erreur fait échouer la requête. L'écran d'installation prévient l'utilisateur qu'un fournisseur d'IA voit tous les messages du chat et pilote l'assistant avec l'autorité de l'utilisateur.
- Un modèle local sur l'hôte (Ollama, par exemple) s'atteint à l'adresse `172.30.0.1`, l'adresse de l'hôte sur le réseau des intégrations. Les moteurs locaux tronquent souvent le début d'une requête quand leur fenêtre de contexte est petite : une requête de création de scène atteint 10 000 à 15 000 tokens, configurez-la donc (par exemple `OLLAMA_CONTEXT_LENGTH=16384`) et exposez-la dans votre `config_schema`.
- Déclarez la catégorie `assistants`.

Le contrat est dans [la spécification des fournisseurs d'IA](https://github.com/GladysAssistant/Gladys/blob/master/docs/specs/external-integrations/capabilities/ai-type.md).

### Fournisseurs de synthèse vocale : le type `tts`

*Nécessite Gladys 5.3.0 ou supérieur.*

Avec `"type": "tts"`, votre intégration devient **la voix de l'instance** : un moteur auto-hébergé ou une API de synthèse vocale dans le cloud. Elle a les mêmes écrans qu'un fournisseur d'IA. Le cœur décide de ce qui est dit, où et quand. Vous transformez seulement un texte en audio :

```js
client.onTtsSynthesize(async (text, language) => {
  // language est la langue de l'utilisateur demandeur, ou null
  const mp3 = await synthesize(text, language);
  return `audio/mpeg;base64,${mp3.toString('base64')}`;
});
```

- Renvoyez une data URI sans le préfixe `data:`. Types acceptés : `audio/mpeg`, `audio/wav`, `audio/ogg`, `audio/aac`. L'audio décodé fait 5 Mo au plus, et le texte est coupé à 2 000 caractères avant de vous parvenir.
- Vous avez 30 secondes pour répondre.
- Gladys garde le clip en mémoire pendant 10 minutes et le sert à l'enceinte (Sonos, Google Cast, AirPlay) sur une URL du réseau local. Avec un fournisseur d'intégration, la réponse de l'assistant vocal reste textuelle.
- Un administrateur choisit la voix dans la carte « Voix » de la page de l'intégration « Intelligence artificielle ». Un fournisseur arrêté fait échouer l'annonce, sans bascule silencieuse.
- Déclarez la catégorie `assistants`.

Le contrat est dans [la spécification des fournisseurs TTS](https://github.com/GladysAssistant/Gladys/blob/master/docs/specs/external-integrations/capabilities/tts-type.md).

### Lecteurs de musique

*Nécessite Gladys 5.3.0 ou supérieur.*

Un lecteur de musique est une intégration de type `device`. Son « en cours de lecture » est un ensemble de fonctionnalités de la catégorie `music` : `title`, `artist`, `album` et `artwork` (texte), `duration`, `position`, `shuffle`, `repeat`, `mute`, `volume`, et un `playback_state` modifiable (`0` en pause, `1` en lecture, `2` inactif, `3` mise en mémoire tampon, en lecture seule). Quatre règles le gardent léger :

- Les fonctionnalités musicales ne conservent jamais d'historique d'états.
- Publiez `position` uniquement lors d'un événement (lecture, pause, déplacement, nouveau morceau), jamais sur un minuteur. Le tableau de bord calcule la progression à partir de l'heure de la dernière valeur.
- Publiez uniquement les changements : la limite de `POST /state` est de 300 états par minute.
- Effacez un texte avec une chaîne vide explicite `''`. Une clé absente veut dire « inchangé ».

```js
client.publishNowPlaying('speaker-kitchen', {
  playback_state: 1,
  title: 'Titre du morceau',
  artist: 'Artiste',
  artwork_url: 'https://example.com/cover.jpg',
  duration: 215,
  position: 0,
});
```

`publishNowPlaying(deviceExternalId, nowPlaying)` compare avec le dernier instantané et envoie un seul lot avec les valeurs modifiées. `artworkKey(url)` transforme l'URL d'une image en la clé qui va dans l'état `artwork` : le navigateur ne charge jamais une URL tierce, Gladys demande les octets de l'image à votre intégration avec `onMusicGetArtwork` (PNG, JPEG ou WebP, 300 Ko au plus, 4096 par 4096 pixels au plus), et un gestionnaire par défaut récupère l'URL pour vous.

Pour laisser les utilisateurs parcourir, rechercher et lancer des médias, déclarez le champ `music` du manifeste et implémentez les gestionnaires : `onMusicBrowse`, `onMusicSearch`, `onMusicPlay`, `onMusicQueueGet` et `onMusicQueuePlay`. Les éléments sont des objets `MediaItem` (`id`, `type` parmi `track`, `album`, `artist`, `playlist`, `radio`, `folder`, `title`, `subtitle`, `duration`, `artwork_key`, `browsable`, `playable`), 100 par réponse au plus. Les utilisateurs retrouvent votre lecteur dans le [widget Musique](/fr/docs/dashboard/music).

Le contrat est dans [la spécification de la musique](https://github.com/GladysAssistant/Gladys/blob/master/docs/specs/external-integrations/capabilities/music.md).

### Coordonnées des maisons

*Nécessite Gladys 4.85.0 ou ultérieur.*

Une intégration dont la logique dépend de l'endroit où vit l'utilisateur — qualité de l'air, pollens, restrictions d'eau, marées — peut lire les coordonnées des maisons configurées dans Gladys, au lieu de demander à l'utilisateur de ressaisir une latitude et une longitude dans votre formulaire de configuration.

La localisation du domicile est une donnée personnelle sensible : l'accès est donc un **contrat d'autorisation**, comme les captures réseau. Déclarez `"location": true` dans votre manifeste (la demande est alors affichée à l'utilisateur sur l'écran d'installation) et Gladys sert `GET /house` sur l'API hôte. Une intégration qui ne l'a pas déclaré reçoit un `403`.

Le SDK JavaScript n'encapsule pas encore ce point d'entrée : appelez-le avec les identifiants que Gladys injecte dans votre conteneur.

```js
const response = await fetch(`${process.env.GLADYS_HOST_API_URL}/api/integration/v1/house`, {
  headers: { Authorization: `Bearer ${process.env.GLADYS_INTEGRATION_TOKEN}` },
});
const houses = await response.json();
// [{ id, name, selector, latitude, longitude }], triées par nom
```

`latitude` et `longitude` valent `null` quand l'utilisateur n'a pas localisé la maison, et plusieurs maisons peuvent exister : gérez les deux cas. Seuls ces cinq champs sont retournés — jamais le mode d'alarme, le code ni le délai. Les coordonnées changent rarement : les récupérer au démarrage et à la reconnexion est le schéma nominal.

Une intégration `weather` n'a besoin ni de ce point d'entrée ni de `location: true` : les coordonnées de la maison affichée voyagent dans les `options` de chaque demande météo.

### Webhooks entrants (Gladys Plus)

Quand l'instance de l'utilisateur est connectée à **Gladys Plus**, votre intégration peut recevoir des **webhooks entrants** sur des URLs HTTPS publiques, ce qui est pratique pour les fournisseurs cloud qui poussent des événements ou qui ont besoin d'une URL de callback. Déclarez-en jusqu'à trois dans le champ `webhooks` du manifeste, puis traitez-les :

```js
// Fire-and-forget : acquitté immédiatement, les erreurs du gestionnaire sont ignorées.
gladys.onWebhook("events", async ({ body }) => {
  await refreshFromApi();
});

// Sync : vous retournez la réponse HTTP (statut de 200 à 499, corps jusqu'à 64 Ko).
gladys.onWebhook("callback", async ({ query }) => ({
  status: 200,
  contentType: "application/json",
  body: JSON.stringify({ "hub.challenge": query["hub.challenge"] }),
}));
```

- `getWebhooks()` : retourne `{ available, webhooks: [{ key, mode, url }] }`. L'URL publique n'existe que lorsque Gladys Plus est relié, enregistrez-la donc auprès du service tiers à l'exécution.
- `onWebhook(key, cb)` : le callback reçoit `{ method, query, body, contentType }`.
- `onWebhookUpdated(cb)` : se déclenche quand Gladys Plus est relié ou délié, ou qu'une URL change, pour que vous puissiez ré-enregistrer vos webhooks.

## Étape 3 : Écrire le manifeste

Chaque intégration externe est décrite par un unique fichier nommé `gladys-assistant-integration.json`, placé à la **racine de votre dépôt** :

```json
{
  "manifest_version": 1,
  "type": "device",
  "name": "Mon Intégration",
  "description": {
    "en": "Control my devices from Gladys Assistant.",
    "fr": "Contrôlez mes appareils depuis Gladys Assistant."
  },
  "version": "1.0.0",
  "docker_image": "ghcr.io/yourname/my-integration:1.0.0",
  "gladys_version": ">=4.86.0",
  "cover_image": "https://raw.githubusercontent.com/yourname/my-integration/main/cover.jpg",
  "categories": ["lighting", "energy"],
  "transports": ["local", "cloud"],
  "config_schema": [
    {
      "key": "api_key",
      "type": "secret",
      "label": { "en": "API key", "fr": "Clé d'API" },
      "placeholder": { "en": "sk-1234...", "fr": "sk-1234..." },
      "required": true
    }
  ]
}
```

### Champs du manifeste

| Champ | Requis | Description |
| --- | --- | --- |
| `manifest_version` | Oui | Doit valoir `1`. |
| `type` | Oui | `"device"` (expose des appareils), `"communication"` (un canal de messagerie), `"weather"` (un fournisseur météo), `"calendar"` (un fournisseur de calendriers, Gladys 5.2.0 ou supérieur), `"provider"` (aucun appareil, uniquement des capacités), `"ai"` (un fournisseur d'IA, Gladys 5.3 ou supérieur) ou `"tts"` (un fournisseur de synthèse vocale, Gladys 5.3 ou supérieur). |
| `name` | Oui | Nom d'affichage, de 3 à 30 caractères. |
| `description` | Oui | Un objet indexé par langue. `en` est obligatoire, chaque texte fait de 10 à 100 caractères. |
| `version` | Oui | [Version sémantique](https://semver.org/) stricte. L'incrémenter notifie les utilisateurs qu'une mise à jour est disponible. |
| `docker_image` | Oui | Une référence d'image bien formée avec un tag ou un digest explicite. Elle doit exister et être téléchargeable de façon anonyme. |
| `gladys_version` | Oui | Une plage semver (syntaxe npm) utilisée pour filtrer les instances compatibles. |
| `cover_image` | Non | URL HTTPS directe vers une image de couverture (voir les règles ci-dessous). |
| `categories` | Non | De 1 à 3 catégories de navigation du catalogue (voir ci-dessous). Nécessite une plage `gladys_version` qui démarre à `4.86.0`. |
| `keywords` | Non | De 1 à 10 termes de recherche, de 2 à 30 caractères chacun : marques et modèles pris en charge, synonymes, villes ou réseaux desservis. Jamais affichés, ils sont utilisés par la recherche du catalogue. Nécessite une plage `gladys_version` qui démarre à `5.3.0`. |
| `countries` | Non | De 1 à 20 codes ISO 3166-1 alpha-2 en majuscules (`["FR", "BE"]`) des pays où l'intégration est utilisable. Absent, elle est utilisable partout. Le catalogue d'une instance située ailleurs la masque des vues par catégorie, jamais de la recherche. Nécessite une plage `gladys_version` qui démarre à `5.3.0`. |
| `music` | Non, type `device` uniquement | Ce qu'un lecteur de musique sait faire à la demande : `{ "browse": true, "search": true, "queue": true, "append": false }`, chaque booléen valant `false` par défaut. `{}` suffit pour un lecteur qui publie seulement son état et sa pochette. Nécessite une plage `gladys_version` qui démarre à `5.3.0`. |
| `config_schema` | Non | La liste des champs de configuration affichés à l'utilisateur. |
| `transports` | Non | Sous-ensemble non vide de `local` et `cloud`, si votre intégration est à double canal. |
| `actions` | Non | De 1 à 10 boutons d'action, chacun avec une `key`, un `label` multilingue, un `timeout_seconds` (de 5 à 120) et des `fields` optionnels. |
| `network_discovery` | Non | De 1 à 5 méthodes de capture médiée (`udp-broadcast`, `udp-active-broadcast`, `mdns`, `ssdp`). |
| `containers` | Non | Jusqu'à 5 conteneurs compagnons, chacun avec `name`, `docker_image`, `start` (`auto` ou `manual`), et optionnellement `env`, `volumes`, `ports` (jusqu'à 3, chacun avec `container_port`, `protocol`, un `label` multilingue, un `name` optionnel et `browsable`), `devices` (`coral-usb`, `coral-pcie`, `gpu`, `video`), `read_only`, `command`, `memory_mb` (de 32 à 4096), `cpu` (de 0,1 à 2), `shm_mb` (de 64 à 512). |
| `location` | Non | `true` demande l'accès aux coordonnées des maisons de l'utilisateur (`GET /house`). Affiché sur l'écran d'installation, appliqué côté serveur. |
| `network_wake` | Non | `true` demande l'autorisation d'émettre des magic packets Wake-on-LAN via le cœur. Affiché sur l'écran d'installation, appliqué côté serveur. |
| `messaging` | Obligatoire pour `communication` | `{ "receive": true }` pour un canal de chat bidirectionnel, `{ "receive": false }` pour un canal de notification en envoi seul. Interdit pour les autres types. |
| `contact_schema` | Obligatoire quand `messaging.receive` vaut `false` | Les identifiants propres à chaque utilisateur d'un canal en envoi seul, même format de champs que `config_schema` (hors champs `oauth2`). Interdit sinon. |
| `webhooks` | Non | Jusqu'à 3 webhooks entrants (Gladys Plus), chacun avec une `key`, un `label` multilingue, et un `mode` (`fire_and_forget` ou `sync`). |
| `widgets` | Non | 1 à 5 widgets de tableau de bord, chacun avec une `key`, un `label` multilingue, une `description` et une `icon` optionnelles, jusqu'à 10 `settings` et un `action_timeout_seconds` (5 à 120). Nécessite un `gladys_version` qui démarre à `5.1.0`. |
| `scene_triggers` | Non | 1 à 20 déclencheurs de scène, chacun avec une `key`, un `label` multilingue, jusqu'à 10 `fields` et jusqu'à 20 `variables`. Nécessite un `gladys_version` qui démarre à `5.1.0`. |
| `scene_actions` | Non | 1 à 20 actions de scène, chacune avec une `key`, un `label` multilingue, un `timeout_seconds` (5 à 120), jusqu'à 10 `fields` et jusqu'à 20 `outputs`. Nécessite un `gladys_version` qui démarre à `5.1.0`. |
| `account_schema` | Non, type `calendar` uniquement | Les champs de compte par utilisateur d'une intégration de calendriers, même format que le `config_schema` (sans `oauth2` ni `account_link`). Nécessite un `gladys_version` qui démarre à `5.2.0`. |
| `energy_contracts` | Non | Jusqu'à 20 `templates` de contrats d'énergie et 10 `calendars` tarifaires (voir [Contrats d'énergie](#contrats-dénergie)). Nécessite un `gladys_version` qui démarre à `5.2.0`. |

### Catégories du store

*Nécessite Gladys 4.86.0 ou ultérieur.*

Depuis Gladys 4.86, le catalogue se parcourt : une barre latérale de catégories, des filtres à facettes (native, communautaire, local, cloud, Gladys Plus) et un tri « Plus récentes ». Le champ `categories` est ce qui range votre intégration dans le bon rayon — un domaine d'usage, découplé du `type` technique du manifeste :

```json
"categories": ["lighting", "energy"],
"gladys_version": ">=4.86.0"
```

Les règles :

- **1 à 3 catégories**, parmi le vocabulaire officiel : `climate`, `lighting`, `energy`, `security`, `multimedia`, `appliances`, `environment`, `protocols`, `network`, `notifications`, `assistants`, `services`, `transport`, `vehicles`, `servers`, `leisure`.
- **`gladys_version` doit démarrer à `4.86.0`** dès que vous déclarez le champ. Les versions plus anciennes du cœur rejettent tout champ inconnu du manifeste, donc le validateur du store refuse un manifeste qui déclare `categories` avec un minimum plus bas — les deux vont ensemble.
- Une clé inconnue est **ignorée avec un avertissement** plutôt que de rejeter le manifeste : une intégration publiée avec un vocabulaire plus récent que le Gladys qui tourne s'installe quand même.
- Sans ce champ, votre intégration reste visible sous « Toutes » et dans la recherche, mais elle n'apparaît sur aucun rayon.

Les intégrations publiées avant la 4.86 ont été catégorisées une première fois via un fichier de correspondance conservé dans le [dépôt du store](https://github.com/GladysAssistant/integration-store), mais **c'est votre manifeste qui fait foi** dès qu'il déclare le champ : c'est l'occasion de vérifier que les catégories attribuées vous conviennent, et de les ajuster si non.

### Le schéma de configuration

`config_schema` est une liste plate de champs. Chaque champ a une `key` (en minuscules, correspondant à `[a-z0-9_]`), un `type`, et un `label` multilingue (avec `en` obligatoire). Les types pris en charge sont `string`, `number`, `boolean`, `select`, `multi_select`, `secret`, `oauth2`, `account_link` et `section`. Selon le type, un champ peut aussi déclarer `placeholder` (pour `string`/`number`/`secret`), `required`, `default`, `min`/`max` (pour les nombres) et `options` (pour `select`/`multi_select`).

Un `select` ou un `multi_select` peut soit lister des `options` statiques, soit tirer ses choix dynamiquement d'une `source` : `source: "devices"` liste les appareils de votre intégration (vous recevez l'`external_id` choisi), et `source: "houses"` (Gladys 5.2.0 ou supérieur) liste les maisons de Gladys (vous recevez le `selector` de la maison choisie, à comparer à `GET /house`). Choisir une maison de cette façon ne demande pas `location: true` : seule la maison choisie par l'utilisateur vous parvient. Les deux s'affichent en `dropdown` ou en `radio` (`display`). Un champ `section` est purement présentationnel : il affiche une `description` et jusqu'à cinq liens de documentation (`links`), et ne stocke aucune valeur.

Gladys génère automatiquement le formulaire de configuration à partir de cette liste, vous n'écrivez donc jamais de code frontend. Les valeurs marquées `secret` sont stockées de façon sécurisée et ne sont jamais renvoyées au frontend.

### Guider vos utilisateurs dans le formulaire

Un formulaire généré est compact, mais il ne donne à lui seul aucune aide à la prise en main : devant un champ « Client ID », l'utilisateur doit d'abord savoir qu'il lui faut créer une application sur la plateforme développeur du fabricant. C'est le rôle des champs `section` : des blocs purement présentationnels qui découpent le formulaire en chapitres, avec un titre, une `description` en texte brut (jusqu'à 1 000 caractères par langue) et jusqu'à cinq `links` (HTTPS uniquement), ouverts dans un nouvel onglet avec leur domaine cible affiché :

```json
"config_schema": [
  {
    "key": "intro",
    "type": "section",
    "label": { "en": "Getting started", "fr": "Pour commencer" },
    "description": {
      "en": "Create a developer account to get your API key.",
      "fr": "Créez un compte développeur pour obtenir votre clé d'API."
    },
    "links": [{ "url": "https://open-meteo.com/en/docs", "label": { "fr": "Doc Open-Meteo", "en": "Open-Meteo docs" } }]
  },
  { "key": "api_key", "type": "secret", "label": { "en": "API key", "fr": "Clé d'API" }, "required": true }
]
```

Les sections sont aussi autorisées dans les `fields` d'une action et dans un `contact_schema`, qui partagent le même format. Elles ne stockent aucune valeur : leur clé n'apparaît jamais dans `gladys.config`, dans `onConfigUpdated`, ni dans les champs reçus par le gestionnaire d'une action.

Depuis Gladys 4.85.0, le `label` et la `description` d'une section peuvent contenir deux **placeholders en texte brut**, substitués par le frontend de Gladys au moment du rendu du formulaire :

| Placeholder | Remplacé par |
| --- | --- |
| `{{gladys_host}}` | Le nom d'hôte de l'adresse par laquelle le navigateur atteint actuellement Gladys. |
| `{{port:<name>}}` | Le port hôte que Gladys a attribué au port de sous-conteneur déclarant ce `name`. |

C'est la façon déclarative d'écrire une adresse de l'instance elle-même — le cas d'un appareil qui doit se connecter *à* Gladys, comme une borne de recharge OCPP :

```json
"containers": [
  {
    "name": "ocpp",
    "docker_image": "ghcr.io/acme/ocpp:1.2.0",
    "ports": [
      { "container_port": 9000, "name": "ocpp", "label": { "en": "OCPP endpoint" }, "browsable": false }
    ]
  }
],
"config_schema": [
  {
    "key": "charge_point",
    "type": "section",
    "label": { "en": "Connect your charge point", "fr": "Connectez votre borne" },
    "description": {
      "en": "Point your charge point to ws://{{gladys_host}}:{{port:ocpp}}/",
      "fr": "Pointez votre borne vers ws://{{gladys_host}}:{{port:ocpp}}/"
    }
  }
]
```

La syntaxe est exacte — aucun espace dans les accolades, aucune expression, aucun code injecté — et quatre règles sont à connaître :

- un `{{port:<name>}}` qui référence un nom déclaré par aucun port de votre manifeste **rejette le manifeste**, aussi bien dans l'indexeur du store que sur le serveur ;
- `{{port:<name>}}` est refusé dans un `contact_schema` : ce bloc est le seul écran qu'atteint un utilisateur non-administrateur, et sa vue réduite ne porte aucun état des conteneurs. `{{gladys_host}}`, lui, fonctionne partout ;
- un `{{port:<name>}}` valide dont le port n'a pas encore de port hôte attribué (le sous-conteneur n'a jamais démarré) est laissé tel quel à l'écran, et se résout au prochain chargement de l'écran. Démarrez le conteneur qui publie le port avant de renvoyer l'utilisateur vers la phrase ;
- en navigant via Gladys Plus ou un reverse proxy, `{{gladys_host}}` se résout en nom d'hôte du tunnel ou du proxy, pas en adresse locale de l'instance. Si l'appareil doit joindre Gladys sur le réseau local, dites-le dans la documentation de votre dépôt.

Pour tout ce qui dépasse deux ou trois phrases (captures d'écran, pas-à-pas complet), le bon support reste la documentation obligatoire de votre dépôt : l'écran de configuration porte un lien **« Documentation »** permanent vers celle-ci, dans la langue de l'utilisateur, et c'est précisément au moment de configurer qu'il en a le plus besoin.

### Règles de l'image de couverture

Si vous fournissez une `cover_image`, elle doit être :

- au format JPEG ou PNG,
- exactement de **800 x 534 pixels**,
- de moins de **150 Ko**,
- servie en HTTPS avec une URL directe (sans redirection).

L'option la plus simple est de commiter l'image directement dans votre dépôt GitHub et d'utiliser son URL brute (`https://raw.githubusercontent.com/...`), comme montré dans l'exemple de manifeste ci-dessus.

Une couverture manquante ou invalide ne rejette pas votre intégration : elle est indexée avec une image par défaut et signalée par un avertissement.

### Documentation (obligatoire)

Chaque intégration doit fournir deux fichiers de documentation à la racine de son dépôt : `docs/en.md` et `docs/fr.md`, d'au moins **300 caractères** chacun. Le store les ré-héberge et les affiche aux utilisateurs dans le catalogue, si bien qu'un dépôt sans ces fichiers est **rejeté**. Couvrez l'essentiel : ce que fait l'intégration, ses prérequis, comment la configurer, et le dépannage. Le template inclut déjà les deux fichiers, prêts à compléter.

Le site existe aussi en allemand et en espagnol. Leur page pour votre intégration utilise la `description` et les libellés de configuration allemands ou espagnols de votre manifeste quand vous les fournissez (une clé `"de"` ou `"es"` à côté de `"en"` et `"fr"`), et votre documentation anglaise sinon.

## Étape 4 : Construire et tester en local

Vous pouvez tout itérer sur votre machine avant de publier quoi que ce soit.

**Exécuter l'intégration directement (boucle la plus rapide).** Pendant le développement, exécutez votre code comme un simple processus Node.js contre une instance Gladys en cours d'exécution. Installez votre intégration dans Gladys en mode développeur pour obtenir un token et un selector, puis démarrez-la avec les trois variables d'environnement que Gladys injecterait sinon :

```bash
npm install
GLADYS_HOST_API_URL="http://localhost:1443" \
GLADYS_INTEGRATION_TOKEN="<token>" \
GLADYS_INTEGRATION_SELECTOR="my-integration" \
LOG_LEVEL=debug \
npm start
```

**Construire l'image Docker** pour tester l'artefact réel, conteneurisé :

```bash
docker build -t ghcr.io/yourname/my-integration:1.0.0 .
```

Depuis Gladys 4.86, le mode développeur installe cette image **directement depuis votre démon Docker local**, avec un manifeste optionnel et sans rien pousser sur un registre : construisez-la sur la machine qui fait tourner Gladys, puis installez le tag depuis le lien « Mode développeur : installer depuis une image Docker » du catalogue. C'est la façon la plus rapide de tester un vrai conteneur.

**Ou construisez-la sur GitHub en un clic.** Si vous préférez ne pas construire en local (ou si vous n'avez pas de builder multi-architectures configuré), le template fournit aussi un workflow **Build** que vous pouvez lancer à la main : allez dans l'onglet **Actions**, sélectionnez **Build**, cliquez sur **Run workflow**, et définissez éventuellement un tag d'image (il prend par défaut le nom de votre branche). GitHub construit l'image multi-architectures (`linux/amd64` et `linux/arm64`) et la pousse sur `ghcr.io` sous ce tag, sans jamais toucher `:latest`. Vous pouvez ensuite installer ce tag précis dans votre instance Gladys pour tester une vraie image, sans Docker en local. C'est une image de test, pas une release : utilisez l'[Étape 5](#étape-5--publier-votre-intégration) quand vous êtes prêt à publier pour tout le monde.

**Valider votre manifeste hors ligne** avec exactement les vérifications que fait l'indexeur du store, avant d'attendre le cycle horaire :

```bash
npx github:GladysAssistant/integration-store .
```

Il se termine avec le code 0 si votre `gladys-assistant-integration.json` est valide, et affiche les raisons sinon.

Une fois installée dans Gladys, regardez le statut passer de `LOADING` à `RUNNING`, ouvrez l'onglet **Configuration** généré, lancez un **scan** depuis l'onglet **Découverte**, créez un appareil, et actionnez-le pour vérifier que votre gestionnaire `onSetValue` reçoit bien la commande.

### Les trois onglets de toute intégration externe

Gladys affiche une interface générique pour chaque intégration externe, avec trois onglets :

- **Appareils** : les appareils que l'utilisateur a créés, avec des contrôles standards.
- **Découverte** : les appareils que votre intégration a publiés, chacun avec un bouton « créer » en un clic.
- **Configuration** : le formulaire généré à partir de votre `config_schema`, vos boutons d'action, un lien permanent vers votre documentation, ainsi que les contrôles de supervision (démarrer, arrêter, redémarrer, mettre à jour, voir les logs, désinstaller).

Les intégrations `communication` et `weather` n'exposent aucun appareil : elles n'ont donc que l'onglet Configuration.

### Environnement du conteneur

Gladys injecte ces variables d'environnement dans votre conteneur. Le SDK les lit pour vous :

- `GLADYS_HOST_API_URL` : l'URL de base de l'API hôte.
- `GLADYS_INTEGRATION_TOKEN` : le token bearer utilisé pour s'authentifier.
- `GLADYS_INTEGRATION_SELECTOR` : le selector unique de votre instance d'intégration.
- `TZ` : le fuseau horaire de l'instance Gladys.

## Étape 5 : Publier votre intégration

La publication est volontairement triviale. Il n'y a **aucune soumission, aucune review, et aucune attente d'un mainteneur**.

Si vous êtes parti du template officiel, toute la publication est automatisée par un workflow GitHub Actions :

1. **Ajoutez le topic GitHub** `gladys-assistant-integration` à votre dépôt (l'engrenage à côté de « About » sur la page d'accueil du dépôt). C'est ce qui permet à l'indexeur de le découvrir.

2. **Lancez le workflow Release** : allez dans l'onglet **Actions**, sélectionnez **Release**, cliquez sur **Run workflow**, et choisissez l'incrément de version (`patch`, `minor` ou `major`). Le workflow va alors :
   - incrémenter la version dans `package.json` et dans le manifeste (`version` et `docker_image`),
   - créer et pousser un tag git `vX.Y.Z`,
   - construire des images **multi-architectures** (`linux/amd64` et `linux/arm64`),
   - les publier sur `ghcr.io` avec les tags `:X.Y.Z` et `:latest` (pensez à rendre le package public).

Et c'est tout. Un indexeur automatisé (une GitHub Action qui tourne toutes les heures) découvre chaque dépôt public portant le topic, lit et valide le manifeste, vérifie que l'image Docker est téléchargeable, ré-héberge l'image de couverture, et publie un catalogue mis à jour. En moins d'une heure, **votre intégration apparaît dans le store de chaque instance Gladys**, installable en un clic.

**Publier manuellement** (sans le workflow du template) fonctionne aussi : construisez et poussez vous-même votre image multi-architectures sur un registre public, mettez à jour `version` et `docker_image` dans le manifeste, puis taguez et poussez :

```bash
docker push ghcr.io/yourname/my-integration:1.0.0
git tag v1.0.0
git push --tags
```

Pensez simplement à incrémenter `version` et `docker_image` dans le manifeste avant de taguer, sinon l'indexeur continue de servir l'ancienne version.

Le mainteneur ne valide rien et n'est jamais un goulot d'étranglement.

## Étape 6 : Les utilisateurs installent en un clic

Depuis le catalogue de Gladys, les intégrations externes apparaissent aux côtés des intégrations intégrées, avec un **badge communautaire**, les badges local/cloud déduits de vos `transports`, et un indicateur de statut en direct. Les utilisateurs parcourent le catalogue par catégorie (la vôtre vient du champ `categories` de votre manifeste), le filtrent, et le trient par nouveauté. Un utilisateur clique sur **Installer**, et Gladys télécharge votre image, démarre le conteneur, et affiche l'interface générée. Les utilisateurs peuvent aussi installer directement depuis une URL de dépôt GitHub, sans attendre le prochain cycle d'indexation.

Avant l'installation, l'écran montre tout ce que votre manifeste a déclaré : votre documentation, les sous-conteneurs qui vont tourner et les ports qu'ils vont exposer, le matériel que vous demandez, les captures réseau, l'autorisation Wake-on-LAN, les webhooks, et l'accès aux coordonnées des maisons. Ne déclarez que ce dont vous vous servez réellement : chaque ligne est une question à laquelle l'utilisateur doit répondre avant de vous faire confiance.

## Mettre à jour votre intégration

Livrer une nouvelle version tient en un clic : relancez le workflow **Release** et choisissez le niveau d'incrément. Il reconstruit l'image multi-architectures, pousse les nouveaux tags, et met à jour le manifeste pour vous. Au prochain cycle d'indexation, les utilisateurs voient qu'une mise à jour est disponible — avec un compteur dans l'en-tête de Gladys et une vue dédiée listant toutes les intégrations à mettre à jour — et peuvent l'appliquer en un clic.

Si vous publiez manuellement, faites les deux mêmes choses à la main : construisez et poussez un nouveau tag d'image (par exemple `ghcr.io/yourname/my-integration:1.1.0`), puis incrémentez `version` et `docker_image` dans le manifeste et poussez.

Suivre une nouvelle version de Gladys est un exercice tout aussi court : passez `@gladysassistant/integration-sdk` à la version suivante (les versions du SDK sont additives, le code existant continue de fonctionner), déclarez les champs de manifeste dont les nouvelles capacités ont besoin, relevez la plage `gladys_version` en conséquence, validez avec `npx github:GladysAssistant/integration-store .`, et publiez. Pour la 4.86, cela veut dire `^0.12.0`, un champ `categories`, et `">=4.86.0"`. Pour la 5.3, cela veut dire `^0.16.0` et `">=5.3.0"`, plus `keywords` et `countries` si elles conviennent à votre intégration.

## Dépannage

Installer votre intégration depuis l'URL de son dépôt (ou en mode développeur) affiche les **erreurs de validation détaillées** de votre manifeste, champ par champ, pour les corriger sans attendre le prochain cycle d'indexation.

L'indexeur est totalement transparent. Si votre intégration n'apparaît pas dans le catalogue, consultez le fichier `rejected.json` publié : il liste chaque dépôt qui a échoué à la validation, avec la raison et un niveau de sévérité (manifeste invalide, référence d'image mal formée ou non téléchargeable, plage `gladys_version` incompatible, `categories` déclaré avec un minimum `gladys_version` inférieur à 4.86.0, couverture trop lourde ou aux mauvaises dimensions, `docs/en.md` ou `docs/fr.md` manquant, etc.). Les avertissements méritent aussi une lecture : une clé de catégorie inconnue est ignorée, et une intégration qui n'en déclare aucune est indexée sans catégorie. Vous pouvez détecter la plupart de ces problèmes avant de publier en lançant `npx github:GladysAssistant/integration-store .` en local. Corrigez le problème, republiez, et attendez le prochain cycle.

## Modèle de sécurité

Les intégrations externes peuvent être exécutées sans review car le **bac à sable Docker est la première ligne de défense** :

- des limites de ressources (256 Mo de mémoire, 0,5 CPU, 100 processus) pour le conteneur principal,
- un système de fichiers racine en lecture seule sans capacité supplémentaire,
- un réseau bridge isolé,
- aucun accès direct aux périphériques de l'hôte (le matériel n'est accessible que via des sous-conteneurs explicitement autorisés par l'utilisateur).

En v1, il n'y a ni modération, ni liste de blocage, ni retrait manuel. Avant d'installer, les utilisateurs voient le nombre d'étoiles GitHub du dépôt, son ancienneté et le badge communautaire, et chaque installation affiche un avertissement clair.

Ce bac à sable limite les dégâts au niveau de l'hôte et empêche une intégration boguée de déstabiliser le cœur de Gladys. Il ne supprime pas l'accès applicatif que détient l'intégration : elle a son propre token, un accès à l'API REST et WebSocket qui lui est réservé, et, en v1, un accès réseau sortant complet. Une intégration malveillante peut donc agir dans les limites de cet accès, alors **n'installez que des images de confiance.**

## Des questions ?

Vous avez des questions ou vous voulez partager votre intégration ? Venez en parler [sur le forum](https://community.gladysassistant.com/), la communauté est là pour vous aider !
