const fs = require("fs");
const path = require("path");
const {
  AMAZON_STORES,
  amazonSearchLink,
} = require("../src/utils/affiliateLinks");
const INTEGRATION_PRODUCTS = require("../src/data/integrationProducts");

// The full index, not index-lite.json like the catalog page: the configuration
// table of each generated page needs the manifests' `config_schema`, which the
// lite index leaves out.
const STORE_INDEX_URL =
  "https://integration-store-storage.gladysassistant.com/index.json";
const OUTPUT_FILE = path.join(
  __dirname,
  "../src/data/externalIntegrations.json"
);
const NATIVE_DOCS_DIR = path.join(__dirname, "../docs/integrations");
const DOCS_DIRS = {
  en: path.join(__dirname, "../docs/integrations/external"),
  fr: path.join(
    __dirname,
    "../i18n/fr/docusaurus-plugin-content-docs/current/integrations/external"
  ),
  de: path.join(
    __dirname,
    "../i18n/de/docusaurus-plugin-content-docs/current/integrations/external"
  ),
  es: path.join(
    __dirname,
    "../i18n/es/docusaurus-plugin-content-docs/current/integrations/external"
  ),
};
const LOCALES = ["en", "fr", "de", "es"];
// Downloading the documentation one file at a time takes about 30 minutes for
// the whole store: the time is spent waiting on the network, so several
// integrations are handled at once.
const DOWNLOAD_CONCURRENCY = 16;

// Every generated page starts with this marker, so the cleanup step only ever
// removes files this script owns.
const GENERATED_MARKER = "{/* GENERATED FILE";

// "MELCloud Home" -> "melcloud-home"
const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const owner = (storeSlug) => storeSlug.split("/")[0];

// Native integrations already have a documentation page under
// /docs/integrations/. When an external integration carries the same name, its
// page gets a different title so the two don't compete on the same query.
const nativeDocSlugs = () =>
  new Set(
    fs
      .readdirSync(NATIVE_DOCS_DIR)
      .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
      .map((file) => file.replace(/\.mdx?$/, ""))
  );

// Two integrations with the same name (different authors) would fight for the
// same URL: the second one gets its owner appended. The order of the store index
// says nothing about which one came first, so the integrations of the previous
// snapshot (`published`, by store slug) are served before the new ones, and keep
// the URL they already have until they are renamed.
const buildSlugs = (integrations, published) => {
  const taken = new Set();
  const slugs = {};
  const assign = (integration, slug) => {
    taken.add(slug);
    slugs[integration.store_slug] = slug;
  };
  integrations.forEach((integration) => {
    const previous = published.get(integration.store_slug);
    if (
      previous &&
      slugify(previous.name) === slugify(integration.manifest.name)
    ) {
      assign(integration, previous.slug);
    }
  });
  integrations
    .filter(({ store_slug }) => !slugs[store_slug])
    .forEach((integration) => {
      const base = slugify(integration.manifest.name);
      const withOwner = `${base}-${slugify(owner(integration.store_slug))}`;
      let slug = taken.has(base) ? withOwner : base;
      // An integration named "Demo Alice" may already use the URL of the
      // "Demo" of alice.
      for (let n = 2; taken.has(slug); n += 1) {
        slug = `${withOwner}-${n}`;
      }
      assign(integration, slug);
    });
  return slugs;
};

// Landing pages (src/pages) that go deeper on what an integration is used
// for, linked from its generated page. Keyed by the integration's page slug.
const RELATED_GUIDES = {
  "philips-hue": [
    {
      href: "/philips-hue-without-bridge/",
      en: ["Philips Hue without the bridge", "pair Hue bulbs directly with a Zigbee dongle instead."],
      fr: ["Philips Hue sans le pont", "associer ses ampoules Hue directement à une clé Zigbee."],
      de: ["Philips Hue ohne Bridge", "Hue-Lampen direkt mit einem Zigbee-Stick koppeln."],
      es: ["Philips Hue sin el puente", "vincula tus bombillas Hue directamente a un dongle Zigbee."],
    },
  ],
  tuya: [
    {
      href: "/tuya-zigbee-without-hub/",
      en: ["Tuya Zigbee without the Tuya app", "local control for Tuya Zigbee devices through Zigbee2MQTT."],
      fr: ["Tuya Zigbee sans l'application Tuya", "le contrôle local des appareils Tuya Zigbee via Zigbee2MQTT."],
      de: ["Tuya Zigbee ohne Tuya-App", "lokale Steuerung von Tuya-Zigbee-Geräten über Zigbee2MQTT."],
      es: ["Tuya Zigbee sin la app de Tuya", "control local de los dispositivos Tuya Zigbee mediante Zigbee2MQTT."],
    },
  ],
  "hydro-quebec": [
    {
      href: "/hydro-quebec-peak-events/",
      en: ["Hydro-Québec peak events today", "live Flex D and Winter Credit peak events."],
      fr: ["Événements de pointe Hydro-Québec aujourd'hui", "les pointes Flex D et crédit hivernal en direct."],
      de: ["Hydro-Québec-Spitzenereignisse heute", "Flex-D- und Winterkredit-Spitzen live."],
      es: ["Eventos de punta de Hydro-Québec hoy", "las puntas de Flex D y del crédito de invierno en directo."],
    },
    {
      href: "/hydro-quebec-flex-d/",
      en: ["Hydro-Québec Rate Flex D", "how Flex D works and the automations that make it pay off."],
      fr: ["Tarif Flex D d'Hydro-Québec", "comment fonctionne le Flex D et les automatisations qui le rentabilisent."],
      de: ["Hydro-Québec-Tarif Flex D", "wie Flex D funktioniert und welche Automationen sich lohnen."],
      es: ["Tarifa Flex D de Hydro-Québec", "cómo funciona Flex D y las automatizaciones que lo hacen rentable."],
    },
  ],
  reolink: [
    {
      href: "/reolink-rtsp-url/",
      en: ["Reolink RTSP URL", "how to enable RTSP and find your camera's stream URL."],
      fr: ["URL RTSP Reolink", "activer le RTSP et trouver l'URL du flux de votre caméra."],
      de: ["Reolink RTSP-URL", "RTSP aktivieren und die Stream-URL deiner Kamera finden."],
      es: ["URL RTSP de Reolink", "activa RTSP y encuentra la URL del flujo de tu cámara."],
    },
  ],
  smartthings: [
    {
      href: "/smartthings-alternative/",
      en: ["SmartThings alternative", "how to move from SmartThings to a local platform."],
      fr: ["Alternative à SmartThings", "comment passer de SmartThings à une plateforme locale."],
      de: ["SmartThings-Alternative", "so wechselst du von SmartThings zu einer lokalen Plattform."],
      es: ["Alternativa a SmartThings", "cómo pasar de SmartThings a una plataforma local."],
    },
  ],
  "z-wave-js-ui": [
    {
      href: "/z-wave-js-ui-without-home-assistant/",
      en: ["Z-Wave JS UI without Home Assistant", "your Z-Wave network with a simple interface."],
      fr: ["Z-Wave JS UI sans Home Assistant", "votre réseau Z-Wave avec une interface simple."],
      de: ["Z-Wave JS UI ohne Home Assistant", "dein Z-Wave-Netz mit einer einfachen Oberfläche."],
      es: ["Z-Wave JS UI sin Home Assistant", "tu red Z-Wave con una interfaz sencilla."],
    },
  ],
  shelly: [
    {
      href: "/shelly-without-cloud/",
      en: ["Shelly without the cloud", "local control of Shelly relays, plugs and energy meters."],
      fr: ["Shelly sans le cloud", "le contrôle local des relais, prises et compteurs Shelly."],
      de: ["Shelly ohne Cloud", "lokale Steuerung von Shelly-Relais, -Steckdosen und -Energiezählern."],
      es: ["Shelly sin la nube", "control local de los relés, enchufes y medidores de energía Shelly."],
    },
  ],
};

// Docusaurus already appends " | Gladys Assistant" to every docs title, so the
// titles target what people search for (the brand plus "smart home" /
// "domotique") instead of repeating the product name.
const TEXTS = {
  en: {
    title: (name) => `${name} smart home integration, free and open source`,
    titleWithNative: (name) =>
      `${name} community integration, free and open source`,
    descriptionSuffix: "Free, open source, installable in one click.",
    keywordSmartHome: (name) => `${name} smart home`,
    keywordExternal: "external integration",
    keywordOpenSource: "open source home automation",
    docSourceMissing:
      "The author of this integration has not published a documentation page yet.",
    configTitle: "Configuration settings",
    configIntro: (name) =>
      `These are the settings ${name} asks for in its configuration screen in Gladys.`,
    configColumns: ["Setting", "Type", "Required", "Description"],
    required: "Yes",
    optional: "No",
    installTitle: (name) => `How to install ${name} in Gladys`,
    installSteps: (name, dockerImage, repoUrl) => [
      `In Gladys, open **Integrations**: ${name} appears in the catalog, next to the native integrations, with a community badge.`,
      `Click **Install**. Gladys pulls the Docker image (\`${dockerImage}\`), starts it in a sandbox isolated from the core, and generates the integration's interface (devices, discovery and configuration).`,
      `Open the **Configuration** screen of the integration, fill in the settings, and save.`,
      `You can also install it directly from its repository URL: [${repoUrl}](${repoUrl}).`,
    ],
    installRequirement: (name, gladysVersion) =>
      `${name} requires Gladys \`${gladysVersion}\`. The catalog inside Gladys is rebuilt every hour and cached for up to 30 minutes, so a new version becomes available at most 1h30 after its release.`,
    installNoGladys:
      "Not running Gladys yet? It is free and open source: [follow the installation guide](/docs/) to get started.",
    relatedTitle: "Related guides",
    localePrefix: "",
    aboutTitle: "About external integrations",
    aboutBody: (name, ownerName, ownerUrl) =>
      `${name} is an **external integration**: a community integration packaged as a Docker container and published on GitHub, that Gladys installs in one click and runs in a sandbox isolated from its core. It is published and maintained by [${ownerName}](${ownerUrl}), not by the Gladys core team.`,
    aboutLinks: (repoUrl, docPath) => [
      `[Browse all integrations](/docs/integrations/), native and community`,
      `[Build and publish your own external integration](/docs/dev/external-integrations/)`,
      `[Source code on GitHub](${repoUrl}) — [source of this documentation](${repoUrl}/blob/HEAD/${docPath})`,
    ],
  },
  fr: {
    title: (name) => `Intégration domotique ${name}, gratuite et open source`,
    titleWithNative: (name) =>
      `Intégration communautaire ${name}, gratuite et open source`,
    descriptionSuffix: "Gratuite, open source, installable en un clic.",
    keywordSmartHome: (name) => `domotique ${name}`,
    keywordExternal: "intégration externe",
    keywordOpenSource: "domotique open source",
    docSourceMissing:
      "L'auteur de cette intégration n'a pas encore publié de page de documentation.",
    configTitle: "Paramètres de configuration",
    configIntro: (name) =>
      `Voici les paramètres demandés par ${name} dans son écran de configuration dans Gladys.`,
    configColumns: ["Paramètre", "Type", "Obligatoire", "Description"],
    required: "Oui",
    optional: "Non",
    installTitle: (name) => `Comment installer ${name} dans Gladys`,
    installSteps: (name, dockerImage, repoUrl) => [
      `Dans Gladys, ouvrez **Intégrations** : ${name} apparaît dans le catalogue, aux côtés des intégrations natives, avec un badge communautaire.`,
      `Cliquez sur **Installer**. Gladys télécharge l'image Docker (\`${dockerImage}\`), la démarre dans un bac à sable isolé du cœur, et génère l'interface de l'intégration (appareils, découverte et configuration).`,
      `Ouvrez l'écran **Configuration** de l'intégration, remplissez les paramètres, puis enregistrez.`,
      `Vous pouvez aussi l'installer directement depuis l'URL de son dépôt : [${repoUrl}](${repoUrl}).`,
    ],
    installRequirement: (name, gladysVersion) =>
      `${name} nécessite Gladys \`${gladysVersion}\`. Le catalogue dans Gladys est reconstruit toutes les heures puis mis en cache jusqu'à 30 minutes : une nouvelle version est donc disponible au plus tard 1 h 30 après sa sortie.`,
    installNoGladys:
      "Vous n'utilisez pas encore Gladys ? C'est gratuit et open source : [suivez le guide d'installation](/fr/docs/) pour démarrer.",
    relatedTitle: "Guides associés",
    localePrefix: "/fr",
    aboutTitle: "À propos des intégrations externes",
    aboutBody: (name, ownerName, ownerUrl) =>
      `${name} est une **intégration externe** : une intégration communautaire empaquetée dans un conteneur Docker et publiée sur GitHub, que Gladys installe en un clic et exécute dans un bac à sable isolé de son cœur. Elle est publiée et maintenue par [${ownerName}](${ownerUrl}), et non par l'équipe cœur de Gladys.`,
    aboutLinks: (repoUrl, docPath) => [
      `[Parcourir toutes les intégrations](/fr/docs/integrations/), natives et communautaires`,
      `[Créer et publier votre propre intégration externe](/fr/docs/dev/external-integrations/)`,
      `[Code source sur GitHub](${repoUrl}) — [source de cette documentation](${repoUrl}/blob/HEAD/${docPath})`,
    ],
  },
  de: {
    title: (name) => `${name} Smart-Home-Integration, kostenlos und Open Source`,
    titleWithNative: (name) =>
      `${name} Community-Integration, kostenlos und Open Source`,
    descriptionSuffix: "Kostenlos, Open Source, mit einem Klick installiert.",
    keywordSmartHome: (name) => `${name} smart home`,
    keywordExternal: "externe Integration",
    keywordOpenSource: "Open-Source-Hausautomation",
    docSourceMissing:
      "Der Autor dieser Integration hat noch keine Dokumentation veröffentlicht.",
    docInEnglish:
      ":::info\n\nDie Dokumentation dieser Integration wird von ihrem Autor geschrieben und ist bisher nur auf Englisch verfügbar.\n\n:::",
    configTitle: "Konfigurationseinstellungen",
    configIntro: (name) =>
      `Diese Einstellungen fragt ${name} in seinem Konfigurationsbildschirm in Gladys ab.`,
    configColumns: ["Einstellung", "Typ", "Pflichtfeld", "Beschreibung"],
    required: "Ja",
    optional: "Nein",
    installTitle: (name) => `So installierst du ${name} in Gladys`,
    installSteps: (name, dockerImage, repoUrl) => [
      `Öffne in Gladys **Integrationen**: ${name} erscheint im Katalog neben den nativen Integrationen, mit einem Community-Badge.`,
      `Klicke auf **Installieren**. Gladys lädt das Docker-Image (\`${dockerImage}\`) herunter, startet es in einer vom Kern isolierten Sandbox und erzeugt die Oberfläche der Integration (Geräte, Erkennung und Konfiguration).`,
      `Öffne den Bildschirm **Konfiguration** der Integration, fülle die Einstellungen aus und speichere.`,
      `Du kannst sie auch direkt über die URL ihres Repositorys installieren: [${repoUrl}](${repoUrl}).`,
    ],
    installRequirement: (name, gladysVersion) =>
      `${name} benötigt Gladys \`${gladysVersion}\`. Der Katalog in Gladys wird stündlich neu erstellt und bis zu 30 Minuten zwischengespeichert, eine neue Version ist also spätestens 1 Std. 30 Min. nach ihrer Veröffentlichung verfügbar.`,
    installNoGladys:
      "Du nutzt Gladys noch nicht? Es ist kostenlos und Open Source: [folge der Installationsanleitung](/de/docs/), um loszulegen.",
    relatedTitle: "Passende Ratgeber",
    localePrefix: "/de",
    aboutTitle: "Über externe Integrationen",
    aboutBody: (name, ownerName, ownerUrl) =>
      `${name} ist eine **externe Integration**: eine Community-Integration, die als Docker-Container verpackt und auf GitHub veröffentlicht wird. Gladys installiert sie mit einem Klick und führt sie in einer vom Kern isolierten Sandbox aus. Sie wird von [${ownerName}](${ownerUrl}) veröffentlicht und gepflegt, nicht vom Gladys-Kernteam.`,
    aboutLinks: (repoUrl, docPath) => [
      `[Alle Integrationen durchsuchen](/de/docs/integrations/), native und aus der Community`,
      `[Deine eigene externe Integration bauen und veröffentlichen](/de/docs/dev/external-integrations/)`,
      `[Quellcode auf GitHub](${repoUrl}) — [Quelle dieser Dokumentation](${repoUrl}/blob/HEAD/${docPath})`,
    ],
  },
  es: {
    title: (name) =>
      `Integración domótica ${name}, gratuita y de código abierto`,
    titleWithNative: (name) =>
      `Integración comunitaria ${name}, gratuita y de código abierto`,
    descriptionSuffix: "Gratuita, de código abierto, se instala con un clic.",
    keywordSmartHome: (name) => `domótica ${name}`,
    keywordExternal: "integración externa",
    keywordOpenSource: "domótica de código abierto",
    docSourceMissing:
      "El autor de esta integración todavía no ha publicado una página de documentación.",
    docInEnglish:
      ":::info\n\nLa documentación de esta integración la escribe su autor y, por ahora, solo está disponible en inglés.\n\n:::",
    configTitle: "Parámetros de configuración",
    configIntro: (name) =>
      `Estos son los parámetros que ${name} te pide en su pantalla de configuración en Gladys.`,
    configColumns: ["Parámetro", "Tipo", "Obligatorio", "Descripción"],
    required: "Sí",
    optional: "No",
    installTitle: (name) => `Cómo instalar ${name} en Gladys`,
    installSteps: (name, dockerImage, repoUrl) => [
      `En Gladys, abre **Integraciones**: ${name} aparece en el catálogo junto a las integraciones nativas, con una insignia de comunidad.`,
      `Haz clic en **Instalar**. Gladys descarga la imagen Docker (\`${dockerImage}\`), la ejecuta en un entorno aislado del núcleo y genera la interfaz de la integración (dispositivos, descubrimiento y configuración).`,
      `Abre la pantalla de **Configuración** de la integración, rellena los parámetros y guarda.`,
      `También puedes instalarla directamente desde la URL de su repositorio: [${repoUrl}](${repoUrl}).`,
    ],
    installRequirement: (name, gladysVersion) =>
      `${name} requiere Gladys \`${gladysVersion}\`. El catálogo de Gladys se reconstruye cada hora y se guarda en caché hasta 30 minutos, así que una nueva versión está disponible como máximo 1 h 30 después de publicarse.`,
    installNoGladys:
      "¿Todavía no usas Gladys? Es gratuito y de código abierto: [sigue la guía de instalación](/es/docs/) para empezar.",
    relatedTitle: "Guías relacionadas",
    localePrefix: "/es",
    aboutTitle: "Sobre las integraciones externas",
    aboutBody: (name, ownerName, ownerUrl) =>
      `${name} es una **integración externa**: una integración comunitaria empaquetada como contenedor Docker y publicada en GitHub. Gladys la instala con un clic y la ejecuta en un entorno aislado del núcleo. La publica y mantiene [${ownerName}](${ownerUrl}), no el equipo principal de Gladys.`,
    aboutLinks: (repoUrl, docPath) => [
      `[Explorar todas las integraciones](/es/docs/integrations/), nativas y de la comunidad`,
      `[Crear y publicar tu propia integración externa](/es/docs/dev/external-integrations/)`,
      `[Código fuente en GitHub](${repoUrl}) — [fuente de esta documentación](${repoUrl}/blob/HEAD/${docPath})`,
    ],
  },
};

// Keep only what the website needs. `categories` (browse categories of the
// in-app catalog, from the store index entry rather than the manifest, so the
// store's fallback mapping applies), `transports` and `first_seen_at` feed the
// filters and the sorting of the integrations catalog. `keywords` (search-only
// terms of the manifest, when declared) feed its search, and `countries` (entry
// level, empty = worldwide) are kept for the country of the integration.
const trimIntegration = (integration, slug) => ({
  slug,
  store_slug: integration.store_slug,
  repo_url: integration.repo_url,
  name: integration.manifest.name,
  type: integration.manifest.type,
  version: integration.manifest.version,
  description: Object.fromEntries(
    LOCALES.filter((locale) => integration.manifest.description[locale]).map(
      (locale) => [locale, integration.manifest.description[locale]]
    )
  ),
  cover_url: integration.cover_url,
  docker_image: integration.manifest.docker_image,
  gladys_version: integration.manifest.gladys_version,
  config_schema: integration.manifest.config_schema || [],
  categories: integration.categories || [],
  transports: integration.manifest.transports || [],
  keywords: integration.manifest.keywords || [],
  countries: integration.countries || [],
  stars: integration.github ? integration.github.stars : 0,
  first_seen_at: integration.first_seen_at || null,
  pushed_at: integration.github ? integration.github.pushed_at : null,
  owner_avatar_url: integration.github
    ? integration.github.owner_avatar_url
    : null,
});

// What the integrations catalog needs from each integration. The snapshot is
// bundled with the catalog page only (every integration page gets its own
// header data inline, see headerProps), so it can grow to thousands of
// entries without weighing on the rest of the site.
const catalogEntry = ({
  slug,
  store_slug,
  repo_url,
  name,
  type,
  description,
  cover_url,
  categories,
  transports,
  keywords,
  countries,
  stars,
  first_seen_at,
  pushed_at,
  owner_avatar_url,
}) => ({
  slug,
  store_slug,
  repo_url,
  name,
  type,
  description,
  cover_url,
  categories,
  transports,
  keywords,
  countries,
  stars,
  first_seen_at,
  pushed_at,
  owner_avatar_url,
});

// Data of the header of a generated page, in the page's language.
const headerProps = (integration, locale) => ({
  name: integration.name,
  description:
    integration.description[locale] || integration.description.en || "",
  owner: owner(integration.store_slug),
  owner_avatar_url: integration.owner_avatar_url,
  repo_url: integration.repo_url,
  cover_url: integration.cover_url,
  type: integration.type,
  version: integration.version,
  gladys_version: integration.gladys_version,
  stars: integration.stars,
  pushed_at: integration.pushed_at,
});

// The hardware to buy for an integration (src/data/integrationProducts.js), as
// Amazon search links of the page's language. A product is either a string,
// used in every language, or an object with the wording of each language it
// is sold in. Languages with no Amazon partner id get no products box.
const productLinks = (slug, locale) => {
  if (!AMAZON_STORES[locale]) {
    return [];
  }
  return (INTEGRATION_PRODUCTS[slug] || [])
    .map((product) => (typeof product === "string" ? product : product[locale]))
    .filter(Boolean)
    .map((label) => ({ label, href: amazonSearchLink(label, locale) }));
};

// A JavaScript literal for an MDX expression. MDX finds the end of an
// expression by balancing braces before parsing it, so the braces inside
// strings (an author's description can contain `{{gladys_host}}`) are written
// as escapes.
const jsLiteral = (value) =>
  JSON.stringify(value).replace(/"(?:[^"\\]|\\.)*"/g, (string) =>
    string.replace(/[{}]/g, (brace) =>
      brace === "{" ? "\\u007b" : "\\u007d"
    )
  );

const oneLine = (value) =>
  String(value === undefined || value === null ? "" : value)
    .replace(/\r?\n/g, " ")
    .trim();

const yaml = (value) =>
  `"${oneLine(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

// Escape `<`, `{` and `}` so MDX reads them as text. Authors sometimes escape
// them already (`\<locality\>`): adding a second backslash would escape the
// backslash instead, and leave a bare `<` that fails the build.
const escapeJsx = (value) =>
  value.replace(/(\\*)([<{}])/g, (match, backslashes, character) =>
    backslashes.length % 2 === 1 ? match : `${backslashes}\\${character}`
  );

// Manifest values are written by the integration author too, so they get the
// same treatment as the documentation below: a configuration description
// containing `{{gladys_host}}` would otherwise reach the MDX compiler as a JSX
// expression and fail the build. A bare URL (`https://…` or `www.…`) would
// become a link, and an example one such as `https://sqs.…` is not a valid URL,
// which fails the build too. Escaping its slashes is not enough: GFM finds
// these links in the text once the escapes are resolved. Writing `://` and
// `www.` as MDX expressions splits the text around them, so no link is found
// and the page still shows the same characters. Code spans and the destination
// of a Markdown link keep them as written: an expression would show as is in
// code, and break the link.
const text = (value) =>
  escapeJsx(oneLine(value))
    .split(/(`+[^`]*`+|\]\([^)]*\))/)
    .map((part, index) =>
      index % 2 === 1
        ? part
        : part.replace(/:\/\//g, '{"://"}').replace(/\b(www)\./gi, '$1{"."}')
    )
    .join("");

const cell = (value) => text(value).replace(/\|/g, "\\|");

// MDX leaves the content of a code span alone: only its delimiters matter.
const code = (value) => oneLine(value).replace(/`/g, "");

// A space or a parenthesis would cut a Markdown link destination short.
const url = (value) => oneLine(value).replace(/[ ()<>]/g, encodeURIComponent);

// The documentation is written by the integration author, so it can contain
// anything: `<`, `{` and `}` outside code would be read as JSX by the MDX
// compiler and break the build. Escape them, leaving code untouched.
const escapeForMdx = (markdown) => {
  let insideFence = false;
  return markdown
    .split("\n")
    .map((line) => {
      if (/^\s{0,3}(```|~~~)/.test(line)) {
        insideFence = !insideFence;
        return line;
      }
      if (insideFence) {
        return line;
      }
      // Split on inline code spans: odd indexes are code, left as-is.
      return line
        .split(/(`+[^`]*`+)/)
        .map((part, index) =>
          index % 2 === 1
            ? part
            : escapeJsx(part)
        )
        .join("");
    })
    .join("\n");
};

const prepareAuthorDoc = (markdown, integration) => {
  let content = markdown.replace(/\r\n/g, "\n").trim();
  // Drop a frontmatter block, if the author shipped one.
  content = content.replace(/^---\n[\s\S]*?\n---\n/, "");
  // The page already has an H1 coming from the frontmatter title: remove the
  // first one, and demote the remaining ones so the outline stays valid.
  content = content.replace(/^\s*#\s+.*\n/, "");
  content = content.replace(/^#\s+/gm, "## ");
  // Autolinks would be escaped below, losing the link: expand them first.
  content = content.replace(
    /<((?:https?:\/\/|mailto:)[^\s>]+)>/g,
    (match, url) => `[${url}](${url})`
  );
  // Relative links and images only resolve inside the author's repository.
  content = content.replace(
    /(!?)\[([^\]]*)\]\((?!https?:|mailto:|#|\/)\.?\/?([^)\s]+)\)/g,
    (match, bang, label, target) =>
      `${bang}[${label}](${integration.repo_url}/${
        bang ? "raw" : "blob"
      }/HEAD/${target})`
  );
  return escapeForMdx(content).trim();
};

const configTable = (integration, texts, locale) => {
  if (!integration.config_schema.length) {
    return "";
  }
  const rows = integration.config_schema.map((field) => {
    const label = field.label ? field.label[locale] || field.label.en : "";
    const description = field.description
      ? field.description[locale] || field.description.en
      : "";
    return `| ${cell(label || field.key)} | \`${code(field.type)}\` | ${
      field.required ? texts.required : texts.optional
    } | ${cell(description)} |`;
  });
  return [
    `## ${texts.configTitle}`,
    "",
    texts.configIntro(text(integration.name)),
    "",
    `| ${texts.configColumns.join(" | ")} |`,
    `| --- | --- | --- | --- |`,
    ...rows,
    "",
  ].join("\n");
};

const relatedGuides = (slug, texts, locale) => {
  const guides = RELATED_GUIDES[slug];
  if (!guides) return [];
  return [
    `## ${texts.relatedTitle}`,
    "",
    ...guides.map(({ href, ...labels }) => {
      const [label, description] = labels[locale];
      return `- [${label}](${texts.localePrefix}${href}): ${description}`;
    }),
    "",
  ];
};

// `docLocale` is the language of the author's documentation, which can differ
// from the page's when the author did not write one in that language.
const buildPage = (integration, authorDoc, locale, docLocale, hasNativeDoc) => {
  const texts = TEXTS[locale];
  // A description missing in this language falls back to English, with the
  // English suffix, so the meta description never mixes two languages.
  const descriptionLocale = integration.description[locale] ? locale : "en";
  const description = integration.description[descriptionLocale];
  const title = hasNativeDoc
    ? texts.titleWithNative(integration.name)
    : texts.title(integration.name);
  const ownerName = owner(integration.store_slug);
  // Everything below the frontmatter is Markdown compiled as MDX: what the
  // manifest provides has to be escaped for the context it lands in (prose,
  // code span or link destination). The frontmatter itself is YAML, quoted by
  // `yaml()`.
  const name = text(integration.name);
  const repoUrl = url(integration.repo_url);
  const metaDescription =
    description.length > 120
      ? description
      : `${description} ${TEXTS[descriptionLocale].descriptionSuffix}`;
  const docPath = `docs/${docLocale}.md`;
  const lowerName = integration.name.toLowerCase();
  const products = productLinks(integration.slug, locale);

  const frontmatter = [
    "---",
    `title: ${yaml(title)}`,
    `sidebar_label: ${yaml(integration.name)}`,
    `description: ${yaml(metaDescription)}`,
    `image: ${yaml(integration.cover_url)}`,
    "keywords:",
    ...[
      lowerName,
      texts.keywordSmartHome(lowerName),
      `gladys ${lowerName}`,
      `${lowerName} gladys assistant`,
      texts.keywordExternal,
      texts.keywordOpenSource,
    ].map((keyword) => `  - ${yaml(keyword)}`),
    "custom_edit_url: null",
    "---",
  ].join("\n");

  return `${[
    frontmatter,
    "",
    `${GENERATED_MARKER}: built by \`yarn load-external-integrations\` from the`,
    `integration store. Do not edit by hand, edit ${docPath} in`,
    `${repoUrl} instead. */}`,
    "",
    `import ExternalIntegrationHeader from "@site/src/components/ExternalIntegrationHeader";`,
    ...(products.length
      ? [
          `import ExternalIntegrationProducts from "@site/src/components/ExternalIntegrationProducts";`,
        ]
      : []),
    "",
    `<ExternalIntegrationHeader integration={${jsLiteral(
      headerProps(integration, locale)
    )}} />`,
    "",
    ...(products.length
      ? [
          `<ExternalIntegrationProducts name={${jsLiteral(
            integration.name
          )}} products={${jsLiteral(products)}} />`,
          "",
        ]
      : []),
    ...(authorDoc && docLocale !== locale && texts.docInEnglish
      ? [texts.docInEnglish, ""]
      : []),
    authorDoc || texts.docSourceMissing,
    "",
    configTable(integration, texts, locale),
    `## ${texts.installTitle(name)}`,
    "",
    ...texts
      .installSteps(name, code(integration.docker_image), repoUrl)
      .map((step, index) => `${index + 1}. ${step}`),
    "",
    texts.installRequirement(name, code(integration.gladys_version)),
    "",
    texts.installNoGladys,
    "",
    ...relatedGuides(integration.slug, texts, locale),
    `## ${texts.aboutTitle}`,
    "",
    texts.aboutBody(
      name,
      text(ownerName),
      url(`https://github.com/${ownerName}`)
    ),
    "",
    ...texts.aboutLinks(repoUrl, docPath).map((link) => `- ${link}`),
  ].join("\n")}\n`;
};

const downloadDoc = async (url) => {
  if (!url) {
    return null;
  }
  const response = await fetch(url);
  if (!response.ok) {
    console.warn(`  ! Unable to download ${url}: HTTP ${response.status}`);
    return null;
  }
  return response.text();
};

// Run `worker` on every item, with at most `concurrency` of them in flight.
const forEachConcurrently = async (items, concurrency, worker) => {
  let next = 0;
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (next < items.length) {
        await worker(items[next++]);
      }
    })
  );
};

// Remove the pages of integrations that left the store, without touching
// anything a human may have added in the same folder.
const removeStalePages = (directory, keptFiles) => {
  fs.readdirSync(directory)
    .filter((file) => file.endsWith(".mdx") && !keptFiles.has(file))
    .forEach((file) => {
      const fullPath = path.join(directory, file);
      if (fs.readFileSync(fullPath, "utf8").includes(GENERATED_MARKER)) {
        fs.unlinkSync(fullPath);
        console.log(
          `> Removed stale page ${path.relative(process.cwd(), fullPath)}`
        );
      }
    });
};

(async () => {
  console.log(`> Downloading external integrations index`);
  const response = await fetch(STORE_INDEX_URL);
  if (!response.ok) {
    throw new Error(`Unable to download store index: HTTP ${response.status}`);
  }
  const index = await response.json();
  // Read before the snapshot is overwritten: it holds the URLs already
  // published, and the integrations it does not list yet are the ones new to
  // the store.
  const published = new Map(
    JSON.parse(fs.readFileSync(OUTPUT_FILE, "utf8")).integrations.map(
      (integration) => [integration.store_slug, integration]
    )
  );
  const slugs = buildSlugs(index.integrations, published);
  const nativeSlugs = nativeDocSlugs();

  const integrations = index.integrations.map((integration) =>
    trimIntegration(integration, slugs[integration.store_slug])
  );
  // Alphabetical, so that a refresh only adds or edits lines (the catalog
  // sorts on its own). Among integrations of the same name, the one with the
  // short URL comes first: the homepage links to the first of each name.
  integrations.sort(
    (a, b) => a.name.localeCompare(b.name) || a.slug.localeCompare(b.slug)
  );

  const snapshot = {
    generated_at: index.generated_at,
    integrations: integrations.map(catalogEntry),
  };
  fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(
    `> Wrote ${integrations.length} external integrations to ${path.relative(
      process.cwd(),
      OUTPUT_FILE
    )}`
  );

  LOCALES.forEach((locale) =>
    fs.mkdirSync(DOCS_DIRS[locale], { recursive: true })
  );

  const written = Object.fromEntries(
    LOCALES.map((locale) => [locale, new Set()])
  );
  const trimmedBySlug = new Map(
    integrations.map((integration) => [integration.store_slug, integration])
  );
  await forEachConcurrently(
    index.integrations,
    DOWNLOAD_CONCURRENCY,
    async (integration) => {
      const trimmed = trimmedBySlug.get(integration.store_slug);
      // The store requires English and French documentation; other languages
      // are optional and fall back to the English one, downloaded only once.
      const docs = integration.docs || {};
      const downloads = {};
      await Promise.all(
        LOCALES.map(async (locale) => {
          const docLocale = docs[locale] ? locale : "en";
          downloads[docLocale] =
            downloads[docLocale] || downloadDoc(docs[docLocale]);
          const authorDoc = await downloads[docLocale];
          const page = buildPage(
            trimmed,
            authorDoc ? prepareAuthorDoc(authorDoc, trimmed) : null,
            locale,
            docLocale,
            nativeSlugs.has(trimmed.slug)
          );
          const fileName = `${trimmed.slug}.mdx`;
          fs.writeFileSync(path.join(DOCS_DIRS[locale], fileName), page);
          written[locale].add(fileName);
        })
      );
      console.log(`  > ${trimmed.slug}`);
    }
  );

  LOCALES.forEach((locale) =>
    removeStalePages(DOCS_DIRS[locale], written[locale])
  );
  console.log(`> Generated ${integrations.length} pages per locale`);

  // Nobody is told when an integration joins the store: list the new ones
  // that have no hardware to buy in src/data/integrationProducts.js, so the
  // pull request of the weekly refresh asks the question.
  const withoutProducts = integrations.filter(
    ({ slug, store_slug }) =>
      !published.has(store_slug) && !INTEGRATION_PRODUCTS[slug]
  );
  const unknownSlugs = Object.keys(INTEGRATION_PRODUCTS).filter(
    (slug) => !integrations.some((integration) => integration.slug === slug)
  );
  const report = [
    ...(withoutProducts.length
      ? [
          "New integrations without products in `src/data/integrationProducts.js` (add an entry to the ones that need hardware sold on Amazon):",
          "",
          ...withoutProducts.map(
            ({ slug, name, description }) =>
              `- \`${slug}\`: ${name}, ${oneLine(description.en)}`
          ),
          "",
        ]
      : []),
    ...(unknownSlugs.length
      ? [
          "Entries of `src/data/integrationProducts.js` that match no integration of the store (renamed or removed):",
          "",
          ...unknownSlugs.map((slug) => `- \`${slug}\``),
          "",
        ]
      : []),
  ].join("\n");
  if (report) {
    console.log(`\n${report}`);
  }
  if (process.env.PRODUCTS_REPORT_FILE) {
    fs.writeFileSync(process.env.PRODUCTS_REPORT_FILE, report);
  }
})();
