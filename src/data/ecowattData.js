// Content for the "Ecowatt" page (France).
// "ecowatt", "ecowatt rte", "signal ecowatt", "alerte ecowatt" come back every
// winter in the French autocomplete, and the site had no page for them while
// Gladys reads Ecowatt natively (dashboard widget and scene condition since
// Gladys 4.13, through the Gladys servers) and through the community
// integration "RTE éCO2mix, EcoWatt & EcoGaz"
// (docs/integrations/external/rte-eco2mix-ecowatt-ecogaz.mdx).
//
// Facts, checked in December 2026 on RTE's open data (ODRÉ, Licence Ouverte):
// - dataset nouveau_signal_ecowatt (national signal since 1 September 2022):
//   1,555 days up to 6 December 2026, every one of them green
//   (couleur_du_jour = 1), so not a single orange or red day since the
//   current signal started;
// - dataset signal-ecowatt (former regional signal, 16 November 2020 to
//   31 August 2022): orange or red mornings on a few days, among them
//   8 January 2021 and 4 April 2022 in every region, and several days in
//   January 2022.
// The page shows the latest published day and the count of alert days live
// from ODRÉ (src/pages/ecowatt.js), so these numbers never go stale. The
// open data is published the day after: for today's and the next days'
// forecast, the page sends people to monecowatt.fr or to the Gladys widget.
// Primarily a French page; the English version serves English speakers in
// France.

// RTE's national Ecowatt signal on ODRÉ: one record per day,
// couleur_du_jour 1 green, 2 orange, 3 red.
export const ECOWATT_DATASET_URL =
  "https://odre.opendatasoft.com/api/explore/v2.1/catalog/datasets/nouveau_signal_ecowatt/records";

const ecowattContent = {
  en: {
    meta: {
      title: "Ecowatt (RTE): the French grid alert signal, explained",
      description:
        "What the Ecowatt green, orange and red signals mean, how often RTE has issued an alert (none from September 2022 to December 2026), and how to cut your consumption automatically when the grid is tight.",
    },
    screenshotCaption:
      "Gladys shows the Ecowatt forecast on your dashboard, and your scenes react to it.",
    hero: {
      title: "Ecowatt: France's electricity weather",
      subtitle:
        "The RTE signal that warns when the French grid is tight, what each colour means, how often alerts actually happen, and how your home can react on its own.",
      intro: [
        "Ecowatt is the signal published by RTE, the operator of the French high-voltage grid. For today and the next three days, hour by hour, it says whether electricity supply is comfortable (green), tight (orange) or very tight (red).",
        "When the signal turns orange or red, every kilowatt saved at peak times helps avoid power cuts. A smart home can do it for you: lower the heating a little, delay the water heater and the car charge, and tell you about it.",
      ],
      primaryCta: { label: "Ecowatt in Gladys", href: "/docs/integrations/external/rte-eco2mix-ecowatt-ecogaz/" },
      secondaryCta: { label: "EDF Tempo colour of the day →", href: "/edf-tempo/" },
    },
    status: {
      title: "The Ecowatt signal in RTE's open data",
      latest: "Latest day published",
      alerts: "Orange or red days since September 2022",
      outOf: (days) => `out of ${days} days`,
      colors: { 1: "Green, no alert", 2: "Orange, tight grid", 3: "Red, very tight grid" },
      loading: "Loading…",
      note: "RTE publishes this data the day after. For today's and the next three days' forecast, see monecowatt.fr or the Ecowatt widget in Gladys.",
      source: "Source: RTE, signal Ecowatt (ODRÉ open data)",
      locale: "en-GB",
    },
    problem: {
      title: "The three Ecowatt colours",
      intro: "Each hour of today and the next three days gets a colour:",
      points: [
        "Green: no particular tension, normal consumption.",
        "Orange: the grid is tight; saving energy at peak times is welcome.",
        "Red: the grid is very tight; scheduled, rotating power cuts are possible if consumption doesn't go down.",
        "The tense hours are usually the winter peaks, in the morning and in the early evening, when heating, cooking and lighting add up.",
      ],
      outro:
        "Ecowatt is a national signal: an orange or red alert concerns the whole of mainland France, even if cuts, when they happen, are organised area by area.",
    },
    guides: [
      {
        id: "history",
        title: "How often does Ecowatt actually turn orange or red?",
        intro: "Rarely. What RTE's open data says:",
        table: {
          columns: ["Period", "Signal", "Alerts"],
          rows: [
            ["Since 1 September 2022", "National signal, hour by hour, today and the next three days", "No orange or red day up to December 2026 (the counter above updates live)"],
            ["November 2020 to August 2022", "Former regional signal, by part of the day", "A few orange or red mornings, for example 8 January 2021 and 4 April 2022 in every region"],
          ],
        },
        outro:
          "The current signal was launched for the winter of 2022-2023, when supply was feared to be short; no alert was finally needed. Alerts are rare, which is exactly why automating the reaction makes sense: nobody watches a signal that almost never changes.",
      },
    ],
    features: {
      title: "What your home can do when Ecowatt turns orange",
      intro: "A few automations, set once, that run on their own:",
      cards: [
        { icon: "🌡️", title: "Heating one degree lower", text: "On tense hours, lower the setpoint of your thermostats or pilot-wire heaters by a degree, and restore it afterwards." },
        { icon: "🚿", title: "Water heater later", text: "Pause the water heater during tense hours: the tank keeps the hot water you already heated." },
        { icon: "🚗", title: "Car charge delayed", text: "Push the electric car charge out of the peak, to the night." },
        { icon: "🔔", title: "A warning the day before", text: "Get a notification as soon as an orange or red day is announced, to plan ahead." },
        { icon: "🌱", title: "Cleanest hours", text: "With the éCO2mix data, start the dishwasher or the washing machine when electricity emits the least CO₂." },
        { icon: "🔥", title: "Gas too", text: "The EcoGaz signal of GRTgaz and Teréga does the same for the gas network." },
      ],
    },
    how: {
      title: "How it works in Gladys",
      intro: "Two ways, both local and free:",
      points: [
        "Built in: the Ecowatt (France) dashboard widget shows the hour-by-hour forecast of today and the next days, and the \"Condition on Ecowatt (France)\" scene condition lets a scene continue only when the grid is ok, tight or critical. Gladys gets the data through its own servers, with no subscription and no account to create.",
        "A typical scene: every hour, if the grid is tight, lower the heating and pause the water heater; otherwise, restore them.",
        "For more: the community integration \"RTE éCO2mix, EcoWatt & EcoGaz\" adds an Ecowatt device, an \"EcoWatt alert announced\" trigger, the CO₂ intensity of French electricity and the EcoGaz signal, read with your own free RTE key.",
      ],
      outro: "Everything runs on your own machine, alongside the rest of your home.",
    },
    solution: {
      title: "Let your home follow the grid",
      paragraphs: [
        "Ecowatt, Tempo days, off-peak hours: electricity in France increasingly depends on when you use it. Watching signals by hand doesn't last; a local automation platform does it every hour, for years.",
        "Gladys Assistant is free and open source, runs on a mini-PC or a Raspberry Pi, and controls your heating, plugs and water heater locally.",
      ],
      link: { label: "Reduce your electricity bill →", href: "/home-energy-monitoring/" },
    },
    related: {
      title: "Go further",
      intro: "More energy tools for France:",
      links: [
        { label: "EDF Tempo colour of the day", href: "/edf-tempo/", text: "Today's and tomorrow's Tempo colour, live, and the days left." },
        { label: "France's new off-peak hours", href: "/heures-creuses/", text: "What the heures creuses reform changes, and how to adapt." },
        { label: "Reduce your electricity bill", href: "/home-energy-monitoring/", text: "Track your consumption and act on the data." },
      ],
    },
    faqTitle: "Frequently asked questions",
    cta: {
      title: "Make your home react to Ecowatt",
      text: "Gladys is free, open source and installs on a mini-PC from a USB drive. Lower your consumption automatically when the grid is tight.",
      primary: { label: "Get started", href: "/docs/" },
      secondary: { label: "The Ecowatt integration", href: "/docs/integrations/external/rte-eco2mix-ecowatt-ecogaz/" },
    },
  },

  fr: {
    meta: {
      title: "Ecowatt (RTE) : le signal d'alerte du réseau électrique expliqué",
      description:
        "Ce que veulent dire les signaux Ecowatt vert, orange et rouge, combien d'alertes RTE a émises (aucune de septembre 2022 à décembre 2026), et comment baisser sa consommation automatiquement quand le réseau est tendu.",
    },
    screenshotCaption:
      "Gladys affiche les prévisions Ecowatt sur votre tableau de bord, et vos scènes y réagissent.",
    hero: {
      title: "Ecowatt : la météo de l'électricité",
      subtitle:
        "Le signal de RTE qui prévient quand le réseau électrique est tendu, ce que veut dire chaque couleur, la fréquence réelle des alertes, et comment votre maison peut réagir toute seule.",
      intro: [
        "Ecowatt est le signal publié par RTE, le gestionnaire du réseau de transport d'électricité. Pour aujourd'hui et les trois jours suivants, heure par heure, il indique si l'approvisionnement est confortable (vert), tendu (orange) ou très tendu (rouge).",
        "Quand le signal passe à l'orange ou au rouge, chaque kilowatt économisé aux heures de pointe aide à éviter les coupures. Une maison connectée peut le faire pour vous : baisser un peu le chauffage, décaler le chauffe-eau et la recharge de la voiture, et vous prévenir.",
      ],
      primaryCta: { label: "Ecowatt dans Gladys", href: "/docs/integrations/external/rte-eco2mix-ecowatt-ecogaz/" },
      secondaryCta: { label: "Couleur Tempo demain →", href: "/edf-tempo/" },
    },
    status: {
      title: "Le signal Ecowatt dans les données ouvertes de RTE",
      latest: "Dernier jour publié",
      alerts: "Jours orange ou rouges depuis septembre 2022",
      outOf: (days) => `sur ${days} jours`,
      colors: { 1: "Vert, pas d'alerte", 2: "Orange, réseau tendu", 3: "Rouge, réseau très tendu" },
      loading: "Chargement…",
      note: "RTE publie ces données le lendemain. Pour la prévision du jour et des trois jours suivants, voir monecowatt.fr ou le widget Ecowatt de Gladys.",
      source: "Source : RTE, signal Ecowatt (données ouvertes ODRÉ)",
      locale: "fr-FR",
    },
    problem: {
      title: "Les trois couleurs Ecowatt",
      intro: "Chaque heure d'aujourd'hui et des trois jours suivants reçoit une couleur :",
      points: [
        "Vert : pas de tension particulière, consommation normale.",
        "Orange : le réseau est tendu ; les écogestes aux heures de pointe sont les bienvenus.",
        "Rouge : le réseau est très tendu ; des coupures programmées et tournantes sont possibles si la consommation ne baisse pas.",
        "Les heures tendues sont en général les pointes d'hiver, le matin et en début de soirée, quand chauffage, cuisine et éclairage s'additionnent.",
      ],
      outro:
        "Ecowatt est un signal national : une alerte orange ou rouge concerne toute la France métropolitaine, même si les coupures, quand elles ont lieu, sont organisées zone par zone.",
    },
    guides: [
      {
        id: "history",
        title: "Ecowatt passe-t-il souvent à l'orange ou au rouge ?",
        intro: "Rarement. Ce que disent les données ouvertes de RTE :",
        table: {
          columns: ["Période", "Signal", "Alertes"],
          rows: [
            ["Depuis le 1er septembre 2022", "Signal national, heure par heure, aujourd'hui et les trois jours suivants", "Aucun jour orange ou rouge jusqu'en décembre 2026 (le compteur plus haut se met à jour en direct)"],
            ["Novembre 2020 à août 2022", "Ancien signal régional, par moment de la journée", "Quelques matinées orange ou rouges, par exemple le 8 janvier 2021 et le 4 avril 2022 dans toutes les régions"],
          ],
        },
        outro:
          "Le signal actuel a été lancé pour l'hiver 2022-2023, quand on craignait de manquer d'électricité ; aucune alerte n'a finalement été nécessaire. Les alertes sont rares, et c'est justement pour ça qu'il vaut mieux automatiser la réaction : personne ne surveille un signal qui ne change presque jamais.",
      },
    ],
    features: {
      title: "Ce que votre maison peut faire quand Ecowatt passe à l'orange",
      intro: "Quelques automatisations, réglées une fois, qui tournent toutes seules :",
      cards: [
        { icon: "🌡️", title: "Chauffage un degré plus bas", text: "Aux heures tendues, baissez d'un degré la consigne des thermostats ou des radiateurs fil pilote, puis remettez-la ensuite." },
        { icon: "🚿", title: "Chauffe-eau décalé", text: "Coupez le chauffe-eau pendant les heures tendues : le ballon garde l'eau déjà chauffée." },
        { icon: "🚗", title: "Recharge repoussée", text: "Décalez la recharge de la voiture électrique hors de la pointe, la nuit." },
        { icon: "🔔", title: "Prévenu la veille", text: "Recevez une notification dès qu'un jour orange ou rouge est annoncé, pour vous organiser." },
        { icon: "🌱", title: "Heures les plus propres", text: "Avec les données éCO2mix, lancez le lave-vaisselle ou le lave-linge quand l'électricité émet le moins de CO₂." },
        { icon: "🔥", title: "Le gaz aussi", text: "Le signal EcoGaz de GRTgaz et Teréga fait la même chose pour le réseau de gaz." },
      ],
    },
    how: {
      title: "Comment ça marche dans Gladys",
      intro: "Deux façons, locales et gratuites :",
      points: [
        "En natif : le widget Ecowatt (France) du tableau de bord affiche la prévision heure par heure du jour et des jours suivants, et la condition de scène Ecowatt (France) ne laisse continuer une scène que si le réseau est normal, tendu ou critique. Gladys récupère les données via ses propres serveurs, sans abonnement ni compte à créer.",
        "Une scène type : toutes les heures, si le réseau est tendu, baisser le chauffage et couper le chauffe-eau ; sinon, les remettre.",
        "Pour aller plus loin : l'intégration communautaire « RTE éCO2mix, EcoWatt & EcoGaz » ajoute un appareil Ecowatt, un déclencheur « Alerte EcoWatt annoncée », l'intensité CO₂ de l'électricité française et le signal EcoGaz, avec votre propre clé RTE gratuite.",
      ],
      outro: "Tout tourne sur votre propre machine, avec le reste de votre maison.",
    },
    solution: {
      title: "Une maison qui suit le réseau",
      paragraphs: [
        "Ecowatt, jours Tempo, heures creuses : en France, l'électricité dépend de plus en plus du moment où on la consomme. Surveiller des signaux à la main ne dure pas ; une domotique locale le fait toutes les heures, pendant des années.",
        "Gladys Assistant est gratuite et open source, tourne sur un mini-PC ou un Raspberry Pi, et pilote en local votre chauffage, vos prises et votre chauffe-eau.",
      ],
      link: { label: "Réduire sa facture d'électricité →", href: "/home-energy-monitoring/" },
    },
    related: {
      title: "Aller plus loin",
      intro: "Les autres outils énergie pour la France :",
      links: [
        { label: "Couleur Tempo demain", href: "/edf-tempo/", text: "La couleur Tempo du jour et de demain en direct, et les jours restants." },
        { label: "Heures creuses : ce qui change", href: "/heures-creuses/", text: "Ce que change la réforme des heures creuses, et comment s'adapter." },
        { label: "Réduire sa facture d'électricité", href: "/home-energy-monitoring/", text: "Suivez votre consommation et agissez sur les données." },
      ],
    },
    faqTitle: "Questions fréquentes",
    cta: {
      title: "Une maison qui réagit à Ecowatt",
      text: "Gladys est gratuite, open source et s'installe sur un mini-PC depuis une clé USB. Baissez votre consommation automatiquement quand le réseau est tendu.",
      primary: { label: "Commencer", href: "/fr/docs/" },
      secondary: { label: "L'intégration Ecowatt", href: "/fr/docs/integrations/external/rte-eco2mix-ecowatt-ecogaz/" },
    },
  },
};

export const ecowattFaqEn = [
  {
    question: "What is Ecowatt?",
    answer:
      "Ecowatt is the signal published by RTE, the French high-voltage grid operator, that says hour by hour, for today and the next three days, whether electricity supply is comfortable (green), tight (orange) or very tight (red).",
  },
  {
    question: "Has there been an Ecowatt alert recently?",
    answer:
      "Not as of December 2026. According to RTE's open data, the national Ecowatt signal had not had a single orange or red day between its start on 1 September 2022 and 6 December 2026. The counter at the top of this page updates from that data.",
  },
  {
    question: "What happens on a red Ecowatt day?",
    answer:
      "The grid is very tight: if consumption doesn't go down enough, scheduled, rotating power cuts can be organised area by area. Saving energy at peak times, in the morning and early evening, is what helps most.",
  },
  {
    question: "Where can I see today's Ecowatt signal?",
    answer:
      "On monecowatt.fr and the Ecowatt app from RTE, where you can also sign up for alerts. In Gladys, the Ecowatt (France) dashboard widget shows the forecast for today and the next days.",
  },
  {
    question: "How do I lower my consumption automatically during an Ecowatt alert?",
    answer:
      "With Gladys, create a scene that runs every hour with the \"Condition on Ecowatt (France)\" condition: when the grid is tight, it lowers the heating and pauses the water heater or the car charge, then restores them. It's free and runs locally.",
  },
];

export const ecowattFaqFr = [
  {
    question: "Qu'est-ce que Ecowatt ?",
    answer:
      "Ecowatt est le signal publié par RTE, le gestionnaire du réseau de transport d'électricité, qui indique heure par heure, pour aujourd'hui et les trois jours suivants, si l'approvisionnement en électricité est confortable (vert), tendu (orange) ou très tendu (rouge).",
  },
  {
    question: "Y a-t-il eu une alerte Ecowatt récemment ?",
    answer:
      "Pas en décembre 2026. D'après les données ouvertes de RTE, le signal Ecowatt national n'avait connu aucun jour orange ou rouge entre son lancement le 1er septembre 2022 et le 6 décembre 2026. Le compteur en haut de cette page se met à jour à partir de ces données.",
  },
  {
    question: "Que se passe-t-il un jour Ecowatt rouge ?",
    answer:
      "Le réseau est très tendu : si la consommation ne baisse pas assez, des coupures programmées et tournantes peuvent être organisées zone par zone. Économiser l'énergie aux heures de pointe, le matin et en début de soirée, est ce qui aide le plus.",
  },
  {
    question: "Où voir le signal Ecowatt du jour ?",
    answer:
      "Sur monecowatt.fr et l'application Ecowatt de RTE, où l'on peut aussi s'inscrire aux alertes. Dans Gladys, le widget Ecowatt (France) du tableau de bord affiche la prévision du jour et des jours suivants.",
  },
  {
    question: "Comment baisser sa consommation automatiquement pendant une alerte Ecowatt ?",
    answer:
      "Avec Gladys, créez une scène qui tourne toutes les heures avec la condition Ecowatt (France) : quand le réseau est tendu, elle baisse le chauffage et coupe le chauffe-eau ou la recharge de la voiture, puis les remet. C'est gratuit et ça tourne en local.",
  },
];

export default ecowattContent;
