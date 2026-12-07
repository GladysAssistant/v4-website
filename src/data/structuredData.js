import ogImages from "./ogImages.json";
import { ogImageLocale } from "./ogImageLocale";

// Shared JSON-LD builders. Page-specific schemas live in ./schemas/, one file
// per page, so a page only bundles its own content: importing every page's
// FAQ from here used to add ~850 KB of JavaScript to each landing page.

export const SITE_URL = "https://gladysassistant.com";

const SAME_AS = [
  "https://github.com/GladysAssistant/Gladys",
  "https://twitter.com/gladysassistant",
  "https://community.gladysassistant.com",
  "https://www.youtube.com/c/GladysAssistant",
];

const homepageFaqEn = [
  {
    question: "Is Gladys really free?",
    answer:
      "Yes, 100% free and open-source. Gladys Assistant installs on a mini-PC from a USB drive with Gladys Assistant OS. No subscription, limitations, or credit card required. It also runs with Docker on hardware you already own: NAS, Raspberry Pi, or server.",
  },
  {
    question: "Is it hard to install?",
    answer:
      "It's guided step by step. On a mini-PC, Gladys Assistant OS, our official installer, does everything for you: write it to a USB drive, start the mini-PC from it, answer a few questions, and Gladys installs itself, automatic updates included. No command line needed. Already have a server or a NAS? Gladys also installs there with Docker.",
  },
  {
    question: "Is my data really private?",
    answer:
      "Yes, by design. Gladys runs at home on your machine. Smart home data stays on your local network. No mandatory cloud, no tracking, no data selling. Optional Gladys Plus adds remote access and AI without changing the self-hosted core.",
  },
  {
    question: "Does Gladys work with my devices?",
    answer:
      "Very likely. Gladys has more than 1,000 integrations, each installed in one click: popular brands like Philips Hue, SmartThings, TP-Link Kasa and Tapo, Shelly, Sonos, Reolink cameras and LG ThinQ, and open protocols like Zigbee (Zigbee2MQTT), Z-Wave, Matter and MQTT that cover thousands of devices from any brand. Most of them are built by the community, the list grows every week, and anyone can create one.",
  },
  {
    question: "How much does Gladys Plus cost?",
    answer:
      "Gladys itself is free, forever. Gladys Plus is an optional subscription that adds encrypted remote access, Google Home and Alexa, backups, and AI. It starts at $7.99/month in the US and Canada (€6.99/month in Europe), with a 1-month free trial, no credit card required, and you can cancel anytime.",
  },
  {
    question: "Can I access Gladys remotely?",
    answer:
      "Yes. Gladys Plus provides end-to-end encrypted remote access from anywhere (iOS/Android app). Alternatively, advanced users can set up their own VPN or reverse proxy while keeping Gladys free.",
  },
];

const homepageFaqFr = [
  {
    question: "Gladys est-elle vraiment gratuite ?",
    answer:
      "Oui, 100 % gratuite et open-source. Gladys Assistant s'installe sur un mini-PC depuis une clé USB avec Gladys Assistant OS, sans abonnement, sans limitation ni carte bancaire. Elle tourne aussi avec Docker sur le matériel que vous avez déjà : NAS, Raspberry Pi ou serveur.",
  },
  {
    question: "Est-ce compliqué à installer ?",
    answer:
      "C'est guidé pas à pas. Sur un mini-PC, Gladys Assistant OS, notre installeur officiel, s'occupe de tout : vous l'écrivez sur une clé USB, vous démarrez le mini-PC dessus, vous répondez à quelques questions, et Gladys s'installe toute seule, mises à jour automatiques comprises. Aucune ligne de commande. Pour aller plus vite, le kit de démarrage arrive avec Gladys déjà installée.",
  },
  {
    question: "Mes données sont-elles vraiment privées ?",
    answer:
      "Oui, par conception. Gladys tourne chez vous, sur votre machine. Vos données domotiques restent sur votre réseau local. Pas de cloud obligatoire, pas de tracking, pas de revente de données. Gladys Plus est optionnel.",
  },
  {
    question: "Gladys fonctionne-t-elle avec mes appareils ?",
    answer:
      "Très probablement. Gladys compte plus de 1 000 intégrations, installables en un clic : les grandes marques comme Philips Hue, SmartThings, Tapo, Shelly, Sonos, Netatmo ou les caméras Reolink, et les protocoles ouverts Zigbee (Zigbee2MQTT), Z-Wave, Matter et MQTT, qui couvrent des milliers d'appareils de toutes marques. La plupart sont créées par la communauté, la liste s'agrandit chaque semaine, et n'importe qui peut en créer une.",
  },
  {
    question: "Puis-je accéder à Gladys depuis l'extérieur ?",
    answer:
      "Oui. Gladys Plus offre un accès distant chiffré de bout en bout depuis n'importe où (app iOS/Android). Les experts peuvent aussi configurer leur propre VPN ou reverse proxy en gardant Gladys gratuite.",
  },
];

const homepageFaqDe = [
  {
    question: "Ist Gladys wirklich kostenlos?",
    answer:
      "Ja, 100 % kostenlos und Open Source. Gladys Assistant installierst du mit Gladys Assistant OS von einem USB-Stick auf einem Mini-PC. Kein Abo, keine Einschränkungen, keine Kreditkarte nötig. Gladys läuft auch mit Docker auf Hardware, die du schon hast: NAS, Raspberry Pi oder Server.",
  },
  {
    question: "Ist die Installation kompliziert?",
    answer:
      "Wir führen dich Schritt für Schritt. Auf einem Mini-PC erledigt Gladys Assistant OS, unser offizielles Installationsprogramm, alles für dich: Du schreibst es auf einen USB-Stick, startest den Mini-PC davon, beantwortest ein paar Fragen, und Gladys installiert sich von selbst, inklusive automatischer Updates. Keine Kommandozeile nötig. Du hast schon einen Server oder ein NAS? Dann installierst du Gladys dort mit Docker.",
  },
  {
    question: "Bleiben meine Daten wirklich privat?",
    answer:
      "Ja, und zwar von Grund auf. Gladys läuft bei dir zu Hause auf deinem eigenen Rechner. Deine Smart-Home-Daten bleiben in deinem lokalen Netzwerk. Keine Cloud-Pflicht, kein Tracking, kein Verkauf von Daten. Das optionale Gladys Plus bietet Fernzugriff und KI, ohne den selbst gehosteten Kern zu verändern.",
  },
  {
    question: "Funktioniert Gladys mit meinen Geräten?",
    answer:
      "Sehr wahrscheinlich. Gladys bietet über 1.000 Integrationen, jede mit einem Klick installiert: beliebte Marken wie Philips Hue, SmartThings, TP-Link Kasa und Tapo, Shelly, Sonos, Reolink-Kameras und LG ThinQ, und offene Protokolle wie Zigbee (Zigbee2MQTT), Z-Wave, Matter und MQTT, die tausende Geräte jeder Marke abdecken. Die meisten werden von der Community entwickelt, die Liste wächst jede Woche, und jeder kann selbst eine erstellen.",
  },
  {
    question: "Was kostet Gladys Plus?",
    answer:
      "Gladys selbst ist kostenlos, für immer. Gladys Plus ist ein optionales Abo, das verschlüsselten Fernzugriff, Google Home und Alexa, Backups und KI hinzufügt. Es kostet ab 6,99 €/Monat in Europa (7,99 $/Monat in den USA und Kanada), mit einem kostenlosen Probemonat ohne Kreditkarte, und du kannst jederzeit kündigen.",
  },
  {
    question: "Kann ich auch von unterwegs auf Gladys zugreifen?",
    answer:
      "Ja. Gladys Plus bietet Ende-zu-Ende-verschlüsselten Fernzugriff von überall (App für iOS/Android). Alternativ können erfahrene Nutzer ihr eigenes VPN oder einen Reverse Proxy einrichten, und Gladys bleibt kostenlos.",
  },
];

const homepageFaqEs = [
  {
    question: "¿Gladys es realmente gratis?",
    answer:
      "Sí, 100 % gratis y de código abierto. Gladys Assistant se instala en un mini-PC desde una memoria USB con Gladys Assistant OS. Sin suscripción, sin limitaciones y sin tarjeta de crédito. También funciona con Docker en el equipo que ya tienes: NAS, Raspberry Pi o servidor.",
  },
  {
    question: "¿Es difícil de instalar?",
    answer:
      "Te guiamos paso a paso. En un mini-PC, Gladys Assistant OS, nuestro instalador oficial, se encarga de todo: lo grabas en una memoria USB, arrancas el mini-PC desde ella, respondes a unas pocas preguntas y Gladys se instala sola, con actualizaciones automáticas. Sin línea de comandos. ¿Ya tienes un servidor o un NAS? Gladys también se instala ahí con Docker.",
  },
  {
    question: "¿Mis datos son realmente privados?",
    answer:
      "Sí, desde su diseño. Gladys funciona en tu casa, en tu propia máquina. Los datos de tu hogar inteligente se quedan en tu red local. Sin nube obligatoria, sin rastreo, sin venta de datos. El servicio opcional Gladys Plus añade acceso remoto e IA sin cambiar el núcleo autoalojado.",
  },
  {
    question: "¿Gladys funciona con mis dispositivos?",
    answer:
      "Muy probablemente. Gladys tiene más de 1.000 integraciones, que se instalan con un clic: marcas populares como Philips Hue, SmartThings, TP-Link Kasa y Tapo, Shelly, Sonos, cámaras Reolink y LG ThinQ, y protocolos abiertos como Zigbee (Zigbee2MQTT), Z-Wave, Matter y MQTT, que cubren miles de dispositivos de cualquier marca. La mayoría las crea la comunidad, la lista crece cada semana, y cualquiera puede crear la suya.",
  },
  {
    question: "¿Cuánto cuesta Gladys Plus?",
    answer:
      "Gladys en sí es gratis, para siempre. Gladys Plus es una suscripción opcional que añade acceso remoto cifrado, Google Home y Alexa, copias de seguridad e IA. Cuesta desde 6,99 €/mes en Europa (7,99 $/mes en EE. UU. y Canadá), con un mes de prueba gratis sin tarjeta de crédito, y puedes cancelar cuando quieras.",
  },
  {
    question: "¿Puedo acceder a Gladys desde fuera de casa?",
    answer:
      "Sí. Gladys Plus ofrece acceso remoto cifrado de extremo a extremo desde cualquier lugar (app para iOS/Android). Como alternativa, los usuarios avanzados pueden configurar su propia VPN o un reverse proxy, y Gladys sigue siendo gratis.",
  },
];

const plusFaqEn = [
  {
    question: "Why should I subscribe to Gladys Plus?",
    answer:
      "Gladys Plus unlocks secure remote access, encrypted daily backups, Enedis energy monitoring, Open-Weight AI models hosted in France (Scaleway), camera streaming, and an MCP server for AI agents. It supports a growing French open-source project.",
  },
  {
    question: "What's the difference between the Lite and Plus plans?",
    answer:
      "Lite covers encrypted remote access, an email alert when your Gladys goes offline, Google Home/Alexa, open REST API, an MCP server, and family accounts. Plus adds daily encrypted backups, remote camera streaming, Open-Weight AI models, and Enedis integration. See the pricing section for current rates in your region.",
  },
  {
    question: "Is the price per user or per home?",
    answer:
      "Per home. One subscription covers your Gladys instance and everyone in your household, at no extra cost. Each person gets their own login and encryption keys, but they all share your subscription. Invite them from Settings → Users in your Gladys: they must create their account from the link in the invitation email, not by signing up on the Gladys Plus page, which would start a separate subscription.",
  },
  {
    question: "How do I activate Gladys Plus on my existing Gladys instance?",
    answer:
      "After subscribing, you receive an email with your activation link. Open your local Gladys instance, go to Settings → Gladys Plus, sign in with your email and password. No reset, no configuration lost.",
  },
  {
    question: "Can Gladys Plus warn me if my Gladys goes down?",
    answer:
      "Yes. Gladys Plus sees your instance connect and disconnect. If it stays unreachable (power cut, internet box down, dead SD card) for longer than the delay you choose, from 10 minutes to 24 hours, Gladys Plus emails the admins of your account, then emails them again once it is back online. On by default, on both plans.",
  },
  {
    question: "Can I unsubscribe at any time?",
    answer:
      "Yes. You can cancel in one click from the Gladys Plus interface. Gladys is an open-source project, not a subscription trap.",
  },
  {
    question: "Satisfied or refunded?",
    answer:
      "Yes. If you are not satisfied, email the founder for a full refund, no questions asked.",
  },
  {
    question: "Why isn't Gladys Plus free?",
    answer:
      "Gladys core is free and open-source forever. Gladys Plus funds servers, domains, community, and development time. No investors, no ads, no data resale.",
  },
  {
    question: "Can you explain how end-to-end encryption works?",
    answer:
      "Commands and backups are end-to-end encrypted. Even if Gladys Plus servers were compromised, data cannot be read without your local instance private key. Encryption uses AES-GCM 256-bit, RSA-OAEP 2048-bit, and ECDSA P-256 with manual public key validation.",
  },
];

const plusFaqFr = [
  {
    question: "Pourquoi s'inscrire à Gladys Plus ?",
    answer:
      "Gladys Plus débloque l'accès distant sécurisé, les sauvegardes quotidiennes chiffrées, Enedis, des modèles d'IA Open-Weight hébergés en France (Scaleway), le streaming caméra et un serveur MCP. Il soutient un projet open-source français en pleine croissance.",
  },
  {
    question: "Quelle différence entre la formule Lite et la formule Plus ?",
    answer:
      "Lite couvre l'accès distant chiffré, l'alerte email quand votre Gladys est hors ligne, Google Home/Alexa, l'API REST ouverte, le serveur MCP et les comptes famille. Plus ajoute les sauvegardes chiffrées, le streaming caméra, l'IA Open-Weight et Enedis. Voir la section tarifs pour les prix actuels dans votre région.",
  },
  {
    question: "Le prix est-il par utilisateur ou par maison ?",
    answer:
      "Par maison. Un abonnement couvre votre instance Gladys et toutes les personnes de votre foyer, sans surcoût. Chacun a son propre identifiant et ses propres clés de chiffrement, mais tous partagent votre abonnement. Invitez-les depuis Paramètres → Utilisateurs dans votre Gladys : ils doivent créer leur compte depuis le lien de l'email d'invitation, pas en s'inscrivant sur la page Gladys Plus, ce qui démarrerait un abonnement séparé.",
  },
  {
    question:
      "Comment activer Gladys Plus depuis mon instance Gladys existante ?",
    answer:
      "Après abonnement, vous recevez un email avec le lien d'activation. Connectez-vous à votre instance locale, allez dans Paramètres → Gladys Plus, connectez-vous avec email/mot de passe. Aucun reset, aucune perte de configuration.",
  },
  {
    question: "Gladys Plus peut-il me prévenir si ma Gladys tombe en panne ?",
    answer:
      "Oui. Gladys Plus voit votre instance se connecter et se déconnecter. Si elle reste injoignable (coupure de courant, box internet plantée, carte SD morte) plus longtemps que le délai choisi, de 10 minutes à 24 heures, Gladys Plus envoie un email aux administrateurs du compte, puis un second quand elle revient en ligne. Activée par défaut, dans les deux formules.",
  },
  {
    question: "Est-ce que je peux me désabonner à tout moment ?",
    answer:
      "Oui. Vous pouvez annuler en un clic depuis l'interface Gladys Plus. Gladys est un projet open-source, pas une grosse entreprise sans scrupule.",
  },
  {
    question: "Satisfait ou remboursé ?",
    answer:
      "Oui. Si Gladys Plus ne vous convient pas, envoyez un email pour un remboursement sans discussion.",
  },
  {
    question:
      "Que se passe-t-il à la fin des 6 mois offerts du kit de démarrage ?",
    answer:
      "Le kit de démarrage inclut 6 mois Gladys Plus offerts. Avant la fin, vous recevez un email et choisissez librement de vous abonner ou non. Aucun prélèvement automatique caché.",
  },
  {
    question: "Pourquoi Gladys Plus est-il payant ?",
    answer:
      "Gladys reste gratuite et open-source pour toujours. Gladys Plus finance les serveurs, domaines, communauté et le temps de développement. Pas d'investisseurs, pas de publicité, pas de revente de données.",
  },
  {
    question: "Peux-tu parler du chiffrement de bout en bout ?",
    answer:
      "Les commandes et sauvegardes sont chiffrées de bout en bout. Même si les serveurs Gladys Plus étaient compromis, personne ne peut lire vos données sans la clé privée de votre instance locale. Chiffrement AES-GCM 256 bits, RSA-OAEP 2048 bits, ECDSA P-256.",
  },
];

const plusFaqDe = [
  {
    question: "Warum sollte ich Gladys Plus abonnieren?",
    answer:
      "Gladys Plus schaltet sicheren Fernzugriff, verschlüsselte tägliche Backups, Enedis-Energiemonitoring, in Frankreich gehostete Open-Weight-KI-Modelle (Scaleway), Kamera-Streaming und einen MCP-Server für KI-Agenten frei. Damit unterstützt du ein wachsendes französisches Open-Source-Projekt.",
  },
  {
    question: "Was ist der Unterschied zwischen den Tarifen Lite und Plus?",
    answer:
      "Lite umfasst verschlüsselten Fernzugriff, eine E-Mail-Warnung, wenn deine Gladys offline geht, Google Home/Alexa, offene REST-API, einen MCP-Server und Familienkonten. Plus bietet zusätzlich tägliche verschlüsselte Backups, Kamera-Streaming von unterwegs, Open-Weight-KI-Modelle und die Enedis-Integration. Die aktuellen Preise für deine Region findest du im Preisbereich.",
  },
  {
    question: "Gilt der Preis pro Benutzer oder pro Zuhause?",
    answer:
      "Pro Zuhause. Ein Abonnement deckt deine Gladys-Instanz und alle Menschen in deinem Haushalt ab, ohne Zusatzkosten. Jede Person hat eigene Zugangsdaten und Verschlüsselungsschlüssel, aber alle teilen sich dein Abonnement. Lade sie in deiner Gladys unter Einstellungen → Benutzer ein: Sie müssen ihr Konto über den Link in der Einladungs-E-Mail erstellen, nicht über eine Anmeldung auf der Gladys-Plus-Seite, die ein separates Abonnement starten würde.",
  },
  {
    question:
      "Wie aktiviere ich Gladys Plus auf meiner bestehenden Gladys-Instanz?",
    answer:
      "Nach dem Abschluss des Abos bekommst du eine E-Mail mit deinem Aktivierungslink. Öffne deine lokale Gladys-Instanz, geh zu Einstellungen → Gladys Plus und melde dich mit deiner E-Mail und deinem Passwort an. Kein Zurücksetzen, keine Konfiguration geht verloren.",
  },
  {
    question: "Kann Gladys Plus mich warnen, wenn meine Gladys ausfällt?",
    answer:
      "Ja. Gladys Plus sieht, wenn sich deine Instanz verbindet und trennt. Bleibt sie länger als die von dir gewählte Zeit (zwischen 10 Minuten und 24 Stunden) unerreichbar, etwa wegen eines Stromausfalls, eines abgestürzten Routers oder einer defekten SD-Karte, schickt Gladys Plus den Admins deines Kontos eine E-Mail und eine weitere, sobald sie wieder online ist. Standardmäßig aktiv, in beiden Tarifen.",
  },
  {
    question: "Kann ich jederzeit kündigen?",
    answer:
      "Ja. Du kannst dein Abo mit einem Klick in der Oberfläche von Gladys Plus kündigen. Gladys ist ein Open-Source-Projekt und keine Abo-Falle.",
  },
  {
    question: "Zufrieden oder Geld zurück?",
    answer:
      "Ja. Wenn du nicht zufrieden bist, schreib dem Gründer eine E-Mail und du bekommst den vollen Betrag zurück, ohne Wenn und Aber.",
  },
  {
    question: "Warum ist Gladys Plus nicht kostenlos?",
    answer:
      "Der Kern von Gladys ist und bleibt kostenlos und Open Source. Gladys Plus finanziert Server, Domains, Community und Entwicklungszeit. Keine Investoren, keine Werbung, kein Verkauf von Daten.",
  },
  {
    question: "Wie funktioniert die Ende-zu-Ende-Verschlüsselung?",
    answer:
      "Befehle und Backups sind Ende-zu-Ende-verschlüsselt. Selbst wenn die Server von Gladys Plus kompromittiert würden, könnte niemand deine Daten ohne den privaten Schlüssel deiner lokalen Instanz lesen. Verschlüsselt wird mit AES-GCM 256 Bit, RSA-OAEP 2048 Bit und ECDSA P-256, mit manueller Bestätigung der öffentlichen Schlüssel.",
  },
];

const plusFaqEs = [
  {
    question: "¿Por qué suscribirme a Gladys Plus?",
    answer:
      "Gladys Plus desbloquea el acceso remoto seguro, las copias de seguridad diarias cifradas, el seguimiento energético de Enedis, modelos de IA Open-Weight alojados en Francia (Scaleway), el streaming de cámaras y un servidor MCP para agentes de IA. Además, apoyas un proyecto francés de código abierto en pleno crecimiento.",
  },
  {
    question: "¿Qué diferencia hay entre el plan Lite y el plan Plus?",
    answer:
      "Lite incluye acceso remoto cifrado, una alerta por correo electrónico cuando tu Gladys se desconecta, Google Home/Alexa, API REST abierta, un servidor MCP y cuentas familiares. Plus añade copias de seguridad diarias cifradas, streaming de cámaras a distancia, modelos de IA Open-Weight y la integración con Enedis. Consulta la sección de precios para ver las tarifas actuales en tu región.",
  },
  {
    question: "¿El precio es por usuario o por hogar?",
    answer:
      "Por hogar. Una suscripción cubre tu instancia de Gladys y a todas las personas de tu hogar, sin coste adicional. Cada persona tiene su propio acceso y sus propias claves de cifrado, pero todos comparten tu suscripción. Invítalos desde Configuración → Usuarios en tu Gladys: deben crear su cuenta desde el enlace del correo de invitación, no registrándose en la página de Gladys Plus, lo que iniciaría una suscripción aparte.",
  },
  {
    question: "¿Cómo activo Gladys Plus en mi instancia de Gladys actual?",
    answer:
      "Después de suscribirte, recibirás un correo electrónico con tu enlace de activación. Abre tu instancia local de Gladys, ve a Ajustes → Gladys Plus e inicia sesión con tu correo electrónico y tu contraseña. Sin reinicios y sin perder ninguna configuración.",
  },
  {
    question: "¿Puede Gladys Plus avisarme si mi Gladys deja de funcionar?",
    answer:
      "Sí. Gladys Plus ve cuándo tu instancia se conecta y se desconecta. Si sigue inaccesible (corte de luz, router caído, tarjeta SD averiada) durante más tiempo del que elijas, de 10 minutos a 24 horas, Gladys Plus envía un correo electrónico a los administradores de tu cuenta, y otro cuando vuelve a estar en línea. Activada por defecto en los dos planes.",
  },
  {
    question: "¿Puedo cancelar mi suscripción en cualquier momento?",
    answer:
      "Sí. Puedes cancelar con un solo clic desde la interfaz de Gladys Plus. Gladys es un proyecto de código abierto, no una trampa de suscripción.",
  },
  {
    question: "¿Satisfecho o te devolvemos el dinero?",
    answer:
      "Sí. Si no estás satisfecho, escribe un correo electrónico al fundador y te devolverá el importe completo, sin preguntas.",
  },
  {
    question: "¿Por qué Gladys Plus no es gratis?",
    answer:
      "El núcleo de Gladys es y seguirá siendo gratuito y de código abierto. Gladys Plus financia los servidores, los dominios, la comunidad y el tiempo de desarrollo. Sin inversores, sin publicidad, sin venta de datos.",
  },
  {
    question: "¿Cómo funciona el cifrado de extremo a extremo?",
    answer:
      "Los comandos y las copias de seguridad están cifrados de extremo a extremo. Aunque los servidores de Gladys Plus se vieran comprometidos, nadie podría leer tus datos sin la clave privada de tu instancia local. El cifrado usa AES-GCM de 256 bits, RSA-OAEP de 2048 bits y ECDSA P-256, con validación manual de las claves públicas.",
  },
];

export function toFaqPage(faqs, pageUrl) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function getOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Gladys Assistant",
    url: SITE_URL,
    logo: `${SITE_URL}/img/logo.svg`,
    description:
      "Privacy-first, open-source, self-hosted home automation platform. A simpler alternative to Home Assistant, focused on local control and European privacy standards.",
    foundingDate: "2013",
    sameAs: SAME_AS,
    founder: {
      "@type": "Person",
      name: "Pierre-Gilles Leymarie",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@gladysassistant.com",
      contactType: "customer support",
      availableLanguage: ["English", "French"],
    },
  };
}

export function getWebSiteNode(lang) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Gladys Assistant",
    url: `${SITE_URL}${prefix}/`,
    inLanguage: ["fr", "de", "es"].includes(lang) ? lang : "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getHomepageSchema(lang) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  const pageUrl = `${SITE_URL}${prefix}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebSiteNode(lang),
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "Gladys Assistant",
        applicationCategory: "HomeAutomationApplication",
        operatingSystem: "Linux, Docker, Raspberry Pi",
        description:
          lang === "fr"
            ? "Logiciel de domotique open-source, auto-hébergé et respectueux de la vie privée. Alternative à Home Assistant, centrée sur la simplicité et le contrôle local."
            : lang === "de"
              ? "Datenschutzfreundliche, selbst gehostete Open-Source-Software für die Hausautomation. Eine Alternative zu Home Assistant mit Fokus auf Einfachheit und lokale Steuerung."
              : lang === "es"
                ? "Software de domótica de código abierto, autoalojado y respetuoso con la privacidad. Una alternativa a Home Assistant centrada en la sencillez y el control local."
                : "Privacy-first, open-source, self-hosted home automation software. Alternative to Home Assistant, focused on simplicity and local control.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        url: pageUrl,
        downloadUrl: "https://github.com/GladysAssistant/Gladys",
        softwareVersion: "5",
        author: { "@id": `${SITE_URL}/#organization` },
        sameAs: SAME_AS,
      },
      toFaqPage(
        lang === "fr"
          ? homepageFaqFr
          : lang === "de"
            ? homepageFaqDe
            : lang === "es"
              ? homepageFaqEs
              : homepageFaqEn,
        pageUrl,
      ),
    ],
  };
}

export function getPlusPageSchema(lang) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  const pageUrl = `${SITE_URL}${prefix}/plus/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebSiteNode(lang),
      {
        // Gladys Plus is a digital subscription, not a shippable retail
        // product. We model it as a Service (with priced Offers) rather than a
        // Product, so Google doesn't treat it as a merchant/shopping listing
        // and require shipping & return-policy fields that don't apply.
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Gladys Plus",
        serviceType:
          lang === "fr"
            ? "Abonnement domotique"
            : lang === "de"
              ? "Hausautomations-Abonnement"
              : lang === "es"
                ? "Suscripción de domótica"
                : "Home automation subscription",
        description:
          lang === "fr"
            ? "Abonnement optionnel pour Gladys Assistant : accès distant chiffré, alerte email si Gladys est hors ligne, sauvegardes, IA, Enedis et serveur MCP."
            : lang === "de"
              ? "Optionales Abo für Gladys Assistant: verschlüsselter Fernzugriff, E-Mail-Warnung, wenn Gladys offline geht, Backups, KI, Enedis und MCP-Server."
              : lang === "es"
                ? "Suscripción opcional para Gladys Assistant: acceso remoto cifrado, alerta por correo electrónico si Gladys se desconecta, copias de seguridad, IA, Enedis y servidor MCP."
                : "Optional subscription for Gladys Assistant: encrypted remote access, email alert when Gladys goes offline, backups, AI, Enedis, and MCP server.",
        image: [
          `${SITE_URL}/img/presentation/gladys-assistant-og-image-v5-${
            lang === "fr" ? "fr" : "en"
          }.jpg`,
        ],
        brand: { "@type": "Brand", name: "Gladys Assistant" },
        provider: { "@id": `${SITE_URL}/#organization` },
        // Prices are only advertised in the schema for the French locale, where
        // the page always shows EUR. The English page is multi-currency (USD for
        // US/Canada, EUR elsewhere, resolved client-side), so a fixed EUR Offer
        // would conflict with the price a US visitor actually sees and is billed.
        ...(lang === "fr"
          ? {
              offers: [
                {
                  "@type": "Offer",
                  name: "Gladys Plus Lite",
                  price: "6.99",
                  priceCurrency: "EUR",
                  priceValidUntil: "2027-12-31",
                  availability: "https://schema.org/InStock",
                  url: pageUrl,
                },
                {
                  "@type": "Offer",
                  name: "Gladys Plus",
                  price: "9.99",
                  priceCurrency: "EUR",
                  priceValidUntil: "2027-12-31",
                  availability: "https://schema.org/InStock",
                  url: pageUrl,
                },
              ],
            }
          : {}),
      },
      toFaqPage(
        lang === "fr"
          ? plusFaqFr
          : lang === "de"
            ? plusFaqDe
            : lang === "es"
              ? plusFaqEs
              : plusFaqEn,
        pageUrl,
      ),
    ],
  };
}

export function getStarterKitPageSchema(lang) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  const pageUrl = `${SITE_URL}${prefix}/starter-kit/`;

  // The two kit prices are fetched at runtime from a Cloudflare worker and are
  // not available at build time. Rather than hardcode (and risk shipping a
  // stale/invented price), we expose the Product with priced-less Offers:
  // availability + URL only. No price means no shopping rich result, which is
  // the intended, honest tradeoff.
  const offer = (name) => ({
    "@type": "Offer",
    name,
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    priceCurrency: "EUR",
    url: pageUrl,
    seller: { "@id": `${SITE_URL}/#organization` },
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebSiteNode(lang),
      {
        "@type": "Product",
        "@id": `${pageUrl}#product`,
        name: "Kit de démarrage Gladys",
        description:
          lang === "fr"
            ? "Box domotique clé en main : un mini-PC Beelink avec Gladys installée, configurée et testée, 6 mois de Gladys Plus inclus, formation vidéo et support direct. Aucune installation ni compétence technique requise."
            : "Turnkey home automation box: a Beelink mini-PC with Gladys installed, configured and tested, 6 months of Gladys Plus included, video training and direct support. No installation or technical skills required.",
        image: [`${SITE_URL}/img/starter-kit/beelink_s13_spec.jpg`],
        brand: { "@type": "Brand", name: "Gladys Assistant" },
        category: lang === "fr" ? "Box domotique" : "Home automation kit",
        url: pageUrl,
        offers: [
          offer("Kit de démarrage Gladys - Beelink mini S12"),
          offer("Kit de démarrage Gladys - Beelink S13"),
        ],
      },
    ],
  };
}

// The page's own Open Graph image (scripts/generate_og_images.js), as the same
// absolute URL as its og:image, or undefined (dropped from the JSON) when the
// page has none.
export function getOgImageUrl(pageUrl, lang) {
  const slug = pageUrl
    .replace(SITE_URL, "")
    .replace(/^\/(fr|de|es)\//, "/")
    .replace(/^\/|\/$/g, "");
  return ogImages.includes(slug)
    ? `${SITE_URL}/img/og/${slug}-${ogImageLocale(slug, lang)}.jpg`
    : undefined;
}

// Shared builder for the guide / use-case pages whose headline and description
// are the page's own meta title and description.
export function getGuidePageSchema(
  lang,
  { path, content, faqEn, faqFr, faqDe, faqEs, about },
) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  const pageUrl = `${SITE_URL}${prefix}${path}`;
  const meta = (content[lang] || content.en).meta;
  const faq = { fr: faqFr, de: faqDe, es: faqEs }[lang] || faqEn;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebSiteNode(lang),
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: meta.title,
        description: meta.description,
        image: getOgImageUrl(pageUrl, lang),
        url: pageUrl,
        inLanguage: content[lang] ? lang : "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: {
          "@type": "Person",
          name: "Pierre-Gilles Leymarie",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about,
      },
      toFaqPage(faq, pageUrl),
    ],
  };
}
