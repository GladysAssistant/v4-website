// Content for the "DIY home alarm system" use-case page.
// Problem-led intent ("build your own home alarm", "DIY alarm system").
// Leans on Gladys' native alarm mode (armed / partial / panic), arming delay and
// code, and scene-based intrusion strategies. Angle: ownership, privacy and
// flexibility, you own a local system that behaves exactly how you design it.
//
// December 2026: the English page had ~4,900 impressions in three months at
// position 19 ("home alarm systems diy" at 26). The searches are about cost
// and the monthly fee ("diy home security systems no monthly fee", "home
// alarm system without subscription", "self monitored home security
// systems"; FR "alarme maison sans abonnement", "fabriquer son alarme
// maison"). The page now answers them with practical sections (budget, where
// to put the sensors, power and internet cuts, the three kinds of alarm) in
// `guides`, rendered by UseCasePage. Prices are rough street prices of
// December 2026: keep them as ranges.

const alarmContent = {
  en: {
    meta: {
      title: "DIY Home Alarm System With No Monthly Fee (Self-Monitored)",
      description:
        "Build a self-monitored home alarm with no monthly fee: what it costs (about $150 to $300 of sensors), where to put them, what happens in a power or internet cut, and how it compares to SimpliSafe-style kits and monitored alarms.",
    },
    screenshotCaption:
      "Arm, disarm and monitor your home from Gladys, locally and on your own terms.",
    hero: {
      title: "Build a DIY home alarm system with no monthly fee",
      subtitle:
        "A real self-monitored alarm with motion sensors, door contacts, a siren and instant alerts on your phone, running locally on hardware you own, without a subscription.",
      intro: [
        "Traditional alarm systems lock you into proprietary hardware, a company's cloud, and rules you can't change. Your home security shouldn't be a black box you rent from someone else.",
        "With Gladys Assistant you build a real alarm system from affordable, off-the-shelf sensors. It runs locally on your own machine, alerts you instantly, and behaves exactly the way you decide.",
      ],
      primaryCta: { label: "Get started free", href: "/docs/" },
      secondaryCta: {
        label: "Alarm setup guide →",
        href: "/docs/dashboard/alarm/",
      },
    },
    problem: {
      title: "The problem with traditional monitored alarms",
      intro: "Off-the-shelf monitored alarms (Verisure, ADT, Ring Alarm and the like) are convenient, but the trade-offs are steep:",
      points: [
        "Proprietary hardware and sensors locked to a single vendor.",
        "Your security data and camera feeds routed through a company's cloud.",
        "Rigid scenarios: you get their rules, not yours.",
        "If the company changes its terms or shuts down, your system can be left useless.",
        "You never really own the system, you rent it.",
      ],
      outro:
        "A self-hosted alarm flips all of that: your rules, your hardware, your data, kept at home.",
    },
    comparison: {
      title: "Gladys DIY alarm vs a monitored subscription alarm",
      intro:
        "How a self-hosted Gladys alarm compares to a traditional monitored alarm (Verisure, ADT, Ring Alarm and similar):",
      cols: {
        feature: "",
        gladys: "Gladys DIY alarm",
        other: "Monitored subscription alarm",
      },
      rows: [
        {
          feature: "Ownership",
          gladys: "You own the hardware and your installation",
          other: "You rent the whole system",
        },
        {
          feature: "Your data",
          gladys: "Stays on your local network",
          other: "Routed through their cloud",
        },
        {
          feature: "Works offline",
          gladys: "Yes, fully local",
          other: "Limited without their service",
        },
        {
          feature: "Sensors & hardware",
          gladys: "Any Zigbee or Matter sensor, your choice",
          other: "Proprietary, locked to them",
        },
        {
          feature: "Rules & automations",
          gladys: "Your own, fully customizable",
          other: "Theirs, fixed scenarios",
        },
        {
          feature: "Subscription",
          gladys: "Optional Gladys Plus for remote access, backups and camera streaming",
          other: "Mandatory, the system is the subscription",
        },
        {
          feature: "If the company shuts down",
          gladys: "Keeps working, it's yours",
          other: "Can be left useless",
        },
      ],
      outro:
        "Both can involve a subscription. The difference is what you get for it: with Gladys you own your hardware and your installation, everything runs locally, and your data stays home, instead of renting a system you never control.",
    },
    guides: [
      {
        id: "cost",
        title: "What a DIY alarm costs, with no monthly fee",
        intro:
          "A typical apartment or small house needs a handful of battery-powered Zigbee sensors, a siren and a USB Zigbee adapter. Rough street prices in December 2026:",
        table: {
          columns: ["Part", "What it's for", "How many", "Approximate price"],
          rows: [
            ["Zigbee USB adapter", "Lets Gladys talk to the sensors", "1", "$25 to $40"],
            ["Door / window contact", "Detects an opening", "1 per outside door, plus accessible windows", "$10 to $20 each"],
            ["Motion sensor", "Detects someone inside", "1 to 3, in rooms an intruder must cross", "$15 to $30 each"],
            ["Indoor siren", "Scares the intruder off, warns the neighbours", "1 (2 for a large house)", "$25 to $50"],
            ["Camera (optional)", "Shows you what happened", "1 at the entrance", "$50 to $100"],
            ["Computer running Gladys", "The brain of the alarm", "1 mini-PC or Raspberry Pi, if you don't have one", "$100 to $250"],
          ],
        },
        outro:
          "Without the computer and the camera, that's about $150 to $300 for 4 contacts, 2 motion sensors and a siren. Gladys itself is free, and alerts through Telegram cost nothing: there is no monthly fee unless you choose Gladys Plus for remote access and camera streaming.",
      },
      {
        id: "plan",
        title: "Where to put the sensors",
        intro: "An intruder has to open something and then cross a room. Cover both:",
        points: [
          "A contact on every door to the outside, garage door included.",
          "A contact on the windows that can be reached from the ground or a balcony.",
          "A motion sensor in the hallway or the living room, the rooms an intruder has to cross, pointed away from windows and heaters.",
          "The siren inside, high up and out of reach; an outdoor siren with a light is a visible deterrent.",
          "A keypad or a wall tablet near the entrance, with an arming delay long enough to leave. To come back in, add a pause to the intrusion scene of the entrance door (wait 30 seconds, then check that the alarm is still armed), so you have time to disarm before the siren.",
          "For the night, partial mode: only the contacts are watched, so you can walk around the house.",
        ],
      },
      {
        id: "outages",
        title: "What happens in a power cut, an internet cut or a jamming attempt",
        intro: "The questions to ask of any alarm, and how a Gladys alarm answers them:",
        points: [
          "Power cut: Zigbee sensors run on batteries for a year or more. Put the computer running Gladys and your router on a small UPS: a mini-PC draws about 10 W, so a basic UPS keeps it running for hours. Choose a siren with a backup battery.",
          "Internet cut: detection, the siren and your scenes keep working, because everything runs locally. Only notifications to your phone need a connection: a 4G router or a 4G backup on your box keeps them going.",
          "Batteries: Gladys shows the battery level of each sensor, and a scene can warn you when one gets low.",
          "Jamming: like any wireless alarm, Zigbee can be jammed. Certified professional alarms detect jamming; a DIY alarm generally doesn't. If that's in your threat model, add wired contacts or a monitored service.",
        ],
      },
      {
        id: "kinds",
        title: "DIY, self-monitored kit or professional monitoring?",
        intro: "Three ways to secure a home, and what each one costs you:",
        table: {
          highlightFirst: true,
          columns: ["", "DIY alarm with Gladys", "Self-monitored kit (SimpliSafe, Ring Alarm…)", "Professional monitoring (ADT, Verisure…)"],
          rows: [
            ["Monthly fee", "None required", "Optional plan, often needed for some features", "Mandatory contract"],
            ["Who reacts to an alarm", "You, alerted on your phone", "You, or a monitoring centre with a paid plan", "A monitoring centre, which can send someone"],
            ["Hardware", "Any Zigbee or Matter sensor, from any brand", "The vendor's own sensors", "The provider's, often leased"],
            ["Works without the internet", "Yes, detection and siren are local", "Partly, depending on the base station", "Usually with a cellular backup"],
            ["Your data", "Stays at home", "In the vendor's cloud", "In the provider's systems"],
            ["Effort", "You install and maintain it", "Quick to set up", "Installed for you"],
          ],
        },
        outro:
          "A DIY alarm is the right choice when you want no fee and full control, and are happy to react yourself. If you need someone to respond when you can't, or your insurer asks for a certified, monitored system, a professional service is the better fit, and you can still run Gladys alongside it for everything else.",
      },
    ],
    features: {
      title: "What your Gladys alarm can do",
      intro: "You get a real alarm system, assembled from simple, affordable parts:",
      cards: [
        {
          icon: "🛡️",
          title: "Armed, partial & panic modes",
          text: "Arm the whole house when you leave, use partial mode at night to watch only the outside, or trigger a panic alarm instantly.",
        },
        {
          icon: "🚪",
          title: "Motion & door sensors",
          text: "Use affordable Zigbee motion detectors and door/window contacts as triggers, mix and match any brand.",
        },
        {
          icon: "📷",
          title: "Camera snapshots",
          text: "On intrusion, have Gladys send you a camera snapshot so you can instantly see what's happening.",
        },
        {
          icon: "📲",
          title: "Instant alerts",
          text: "Get notified on Telegram, SMS or other channels the moment something trips while the alarm is armed.",
        },
        {
          icon: "🔢",
          title: "Keypad & arming delay",
          text: "Disarm from a wall tablet with a numeric code, and set an arming delay so you can leave before it activates.",
        },
        {
          icon: "🔔",
          title: "Sirens & deterrents",
          text: "Sound a siren, flash the lights, or run any scene you like, the response is entirely yours to design.",
        },
      ],
    },
    how: {
      title: "How a Gladys alarm works",
      intro: "You assemble it from simple building blocks, no installer required:",
      points: [
        "Add the Alarm widget to your dashboard, with four modes: armed, disarmed, partial and panic.",
        "Set an alarm code and an arming delay in your house settings.",
        "Create a scene for arming (notify yourself, flash the lights), and the key one for intrusion.",
        "The intrusion scene triggers on motion or a door opening, with a condition that the alarm is armed, then sends alerts, a camera snapshot, and sounds a siren.",
        "Everything runs locally and reacts in real time, even if your internet is down.",
      ],
      outro: "Affordable sensors, your own rules, and a system you fully own.",
    },
    solution: {
      title: "Local, private, and truly yours",
      paragraphs: [
        "Because Gladys runs on your own machine, your alarm keeps working without the internet, and your sensor data and camera feeds stay on your local network, not on a security company's servers.",
        "The Gladys core is free and open-source, so you own your whole setup. If you want to check in from afar, optional Gladys Plus adds encrypted remote access and camera streaming, on your terms, without ever handing your data to a third party.",
      ],
      link: {
        label: "Read the full alarm setup guide →",
        href: "/docs/dashboard/alarm/",
      },
    },
    related: {
      title: "Go further",
      intro: "Set it up, or combine it with the rest of your local smart home:",
      links: [
        {
          label: "Water leak detection",
          href: "/water-leak-detection/",
          text: "Detect leaks and shut the water off automatically.",
        },
        {
          label: "The alarm setup guide",
          href: "/docs/dashboard/alarm/",
          text: "Step by step: modes, arming delay, code and intrusion scenes.",
        },
        {
          label: "Presence simulation",
          href: "/presence-simulation/",
          text: "Make your home look occupied while you're away, a perfect companion to your alarm.",
        },
        {
          label: "Control your home with AI",
          href: "/ai-smart-home/",
          text: "Let AI check a camera on intrusion and decide whether to alert you.",
        },
        {
          label: "Build a local smart home",
          href: "/local-smart-home/",
          text: "The bigger picture: a private, local smart home built on open standards.",
        },
      ],
    },
    faqTitle: "Frequently asked questions",
    cta: {
      title: "Build a home alarm you actually own",
      text: "Gladys is free, open-source and local-first. Build a real alarm from affordable sensors, running on your own hardware with your data kept at home.",
      primary: { label: "Get started", href: "/docs/" },
      secondary: { label: "See the alarm guide", href: "/docs/dashboard/alarm/" },
    },
  },

  fr: {
    meta: {
      title: "Alarme maison sans abonnement : fabriquer son alarme DIY",
      description:
        "Fabriquez votre alarme maison sans abonnement : ce qu'elle coûte (150 à 300 € de capteurs), où placer les détecteurs, ce qui se passe en cas de coupure, et comment elle se compare à Verisure ou Homiris.",
    },
    screenshotCaption:
      "Armez, désarmez et surveillez votre maison depuis Gladys, en local et selon vos règles.",
    hero: {
      title: "Fabriquer son alarme maison sans abonnement",
      subtitle:
        "Une vraie alarme DIY avec détecteurs de mouvement, contacts d'ouverture, caméras et alertes instantanées, qui tourne en local sur du matériel qui vous appartient et que vous contrôlez de bout en bout.",
      intro: [
        "Les systèmes d'alarme classiques vous enferment dans du matériel propriétaire, le cloud d'une entreprise, et des règles que vous ne pouvez pas changer. La sécurité de votre maison ne devrait pas être une boîte noire que vous louez à quelqu'un d'autre.",
        "Avec Gladys Assistant, vous construisez une vraie alarme à partir de capteurs abordables du commerce. Elle tourne en local sur votre propre machine, vous alerte instantanément, et se comporte exactement comme vous l'avez décidé.",
      ],
      primaryCta: { label: "Commencer gratuitement", href: "/docs/" },
      secondaryCta: {
        label: "Guide de configuration de l'alarme →",
        href: "/docs/dashboard/alarm/",
      },
    },
    problem: {
      title: "Le problème des alarmes télésurveillées classiques",
      intro:
        "Les alarmes télésurveillées classiques (Homiris, Verisure et compagnie) sont pratiques, mais les compromis sont lourds :",
      points: [
        "Du matériel et des capteurs propriétaires, verrouillés sur un seul fournisseur.",
        "Vos données de sécurité et vos flux de caméra qui transitent par le cloud d'une entreprise.",
        "Des scénarios rigides : vous avez leurs règles, pas les vôtres.",
        "Si l'entreprise change ses conditions ou ferme, votre système peut devenir inutilisable.",
        "Vous ne possédez jamais vraiment le système : vous le louez.",
      ],
      outro:
        "Une alarme auto-hébergée inverse tout cela : vos règles, votre matériel, vos données, gardées chez vous.",
    },
    comparison: {
      title: "Alarme DIY Gladys vs alarme télésurveillée sur abonnement",
      intro:
        "Comment une alarme Gladys auto-hébergée se compare à une alarme télésurveillée classique (Homiris, Verisure et similaires) :",
      cols: {
        feature: "",
        gladys: "Alarme DIY Gladys",
        other: "Alarme télésurveillée sur abonnement",
      },
      rows: [
        {
          feature: "Propriété",
          gladys: "Vous possédez le matériel et votre installation",
          other: "Vous louez tout le système",
        },
        {
          feature: "Vos données",
          gladys: "Restent sur votre réseau local",
          other: "Transitent par leur cloud",
        },
        {
          feature: "Fonctionne hors ligne",
          gladys: "Oui, 100 % local",
          other: "Limité sans leur service",
        },
        {
          feature: "Capteurs & matériel",
          gladys: "N'importe quel capteur Zigbee ou Matter, à votre choix",
          other: "Propriétaire, verrouillé chez eux",
        },
        {
          feature: "Règles & automatisations",
          gladys: "Les vôtres, entièrement personnalisables",
          other: "Les leurs, scénarios figés",
        },
        {
          feature: "Abonnement",
          gladys: "Gladys Plus en option pour l'accès distant, les sauvegardes et le streaming caméra",
          other: "Obligatoire, le système est l'abonnement",
        },
        {
          feature: "Si l'entreprise ferme",
          gladys: "Continue de fonctionner, il est à vous",
          other: "Peut devenir inutilisable",
        },
      ],
      outro:
        "Les deux peuvent impliquer un abonnement. La différence, c'est ce qu'il recouvre : avec Gladys, vous possédez votre matériel et votre installation, tout tourne en local et vos données restent chez vous, au lieu de louer un système que vous ne contrôlez jamais.",
    },
    guides: [
      {
        id: "cost",
        title: "Combien coûte une alarme maison sans abonnement",
        intro:
          "Un appartement ou une petite maison demande une poignée de capteurs Zigbee sur pile, une sirène et une clé Zigbee USB. Prix constatés, à peu près, en décembre 2026 :",
        table: {
          columns: ["Élément", "À quoi il sert", "Combien", "Prix approximatif"],
          rows: [
            ["Clé Zigbee USB", "Permet à Gladys de parler aux capteurs", "1", "25 à 40 €"],
            ["Détecteur d'ouverture", "Détecte une porte ou une fenêtre qui s'ouvre", "1 par porte extérieure, plus les fenêtres accessibles", "10 à 20 € pièce"],
            ["Détecteur de mouvement", "Détecte une présence à l'intérieur", "1 à 3, dans les pièces de passage", "15 à 30 € pièce"],
            ["Sirène intérieure", "Fait fuir l'intrus, alerte le voisinage", "1 (2 pour une grande maison)", "25 à 50 €"],
            ["Caméra (optionnelle)", "Vous montre ce qui se passe", "1 à l'entrée", "50 à 100 €"],
            ["Ordinateur qui fait tourner Gladys", "Le cerveau de l'alarme", "1 mini-PC ou Raspberry Pi, si vous n'en avez pas", "100 à 250 €"],
          ],
        },
        outro:
          "Sans l'ordinateur ni la caméra, comptez environ 150 à 300 € pour 4 détecteurs d'ouverture, 2 détecteurs de mouvement et une sirène. Gladys est gratuite et les alertes Telegram ne coûtent rien : aucun abonnement, sauf si vous choisissez Gladys Plus pour l'accès à distance et le flux des caméras.",
      },
      {
        id: "plan",
        title: "Où placer les capteurs",
        intro: "Un intrus doit ouvrir quelque chose, puis traverser une pièce. Couvrez les deux :",
        points: [
          "Un détecteur d'ouverture sur chaque porte donnant sur l'extérieur, porte de garage comprise.",
          "Un détecteur sur les fenêtres accessibles depuis le sol ou un balcon.",
          "Un détecteur de mouvement dans le couloir ou le séjour, les pièces de passage obligé, orienté loin des fenêtres et des radiateurs.",
          "La sirène à l'intérieur, en hauteur et hors de portée ; une sirène extérieure avec flash est dissuasive.",
          "Un clavier ou une tablette murale près de l'entrée, avec un délai d'armement suffisant pour sortir. Pour rentrer, ajoutez une pause à la scène d'intrusion de la porte d'entrée (attendre 30 secondes, puis vérifier que l'alarme est toujours armée) : vous avez le temps de désarmer avant la sirène.",
          "La nuit, le mode partiel : seuls les détecteurs d'ouverture sont surveillés, vous pouvez circuler dans la maison.",
        ],
      },
      {
        id: "outages",
        title: "Coupure de courant, coupure d'internet, brouillage : que se passe-t-il ?",
        intro: "Les questions à poser à toute alarme, et les réponses d'une alarme Gladys :",
        points: [
          "Coupure de courant : les capteurs Zigbee fonctionnent sur pile pendant un an ou plus. Branchez l'ordinateur qui fait tourner Gladys et votre box sur un petit onduleur : un mini-PC consomme environ 10 W, un onduleur d'entrée de gamme le maintient des heures. Choisissez une sirène avec batterie de secours.",
          "Coupure d'internet : la détection, la sirène et vos scènes continuent de fonctionner, tout est local. Seules les notifications sur votre téléphone ont besoin d'une connexion : un routeur 4G, ou le secours 4G de votre box, les maintient.",
          "Piles : Gladys affiche le niveau de batterie de chaque capteur, et une scène peut vous prévenir quand l'une faiblit.",
          "Brouillage : comme toute alarme sans fil, le Zigbee peut être brouillé. Les alarmes certifiées détectent le brouillage ; une alarme DIY en général non. Si c'est un risque pour vous, ajoutez des contacts filaires ou une télésurveillance.",
        ],
      },
      {
        id: "kinds",
        title: "Alarme DIY, kit autosurveillé ou télésurveillance ?",
        intro: "Trois façons de protéger un logement, et ce que chacune vous coûte :",
        table: {
          highlightFirst: true,
          columns: ["", "Alarme DIY avec Gladys", "Kit autosurveillé (Somfy, Ring…)", "Télésurveillance (Verisure, Homiris…)"],
          rows: [
            ["Abonnement", "Aucun obligatoire", "Optionnel, parfois nécessaire pour certaines fonctions", "Contrat obligatoire"],
            ["Qui réagit en cas d'alarme", "Vous, alerté sur votre téléphone", "Vous, ou un centre de surveillance avec une offre payante", "Un centre de télésurveillance, qui peut envoyer un agent"],
            ["Matériel", "N'importe quel capteur Zigbee ou Matter, toutes marques", "Les capteurs de la marque", "Ceux du prestataire, souvent loués"],
            ["Fonctionne sans internet", "Oui, détection et sirène en local", "En partie, selon la centrale", "En général avec un secours GSM"],
            ["Vos données", "Restent chez vous", "Dans le cloud du fabricant", "Chez le prestataire"],
            ["Effort", "Vous l'installez et l'entretenez", "Rapide à poser", "Installée pour vous"],
          ],
        },
        outro:
          "Une alarme DIY est le bon choix si vous voulez zéro abonnement et le contrôle total, et que réagir vous-même vous convient. Si vous avez besoin que quelqu'un intervienne quand vous ne pouvez pas, ou si votre assureur exige une alarme certifiée NF&A2P ou télésurveillée, un professionnel est plus adapté, et Gladys peut tourner à côté pour tout le reste.",
      },
    ],
    features: {
      title: "Ce que votre alarme Gladys peut faire",
      intro: "Vous obtenez une vraie alarme, assemblée à partir de pièces simples et abordables :",
      cards: [
        {
          icon: "🛡️",
          title: "Modes armé, partiel & panique",
          text: "Armez toute la maison en partant, utilisez le mode partiel la nuit pour ne surveiller que l'extérieur, ou déclenchez une alarme panique instantanément.",
        },
        {
          icon: "🚪",
          title: "Détecteurs de mouvement & d'ouverture",
          text: "Utilisez des détecteurs de mouvement et des contacts de porte/fenêtre Zigbee abordables comme déclencheurs, toutes marques confondues.",
        },
        {
          icon: "📷",
          title: "Photos de caméra",
          text: "En cas d'intrusion, faites en sorte que Gladys vous envoie une photo de la caméra pour voir immédiatement ce qui se passe.",
        },
        {
          icon: "📲",
          title: "Alertes instantanées",
          text: "Soyez prévenu sur Telegram, par SMS ou d'autres canaux dès que quelque chose se déclenche quand l'alarme est armée.",
        },
        {
          icon: "🔢",
          title: "Clavier & délai d'armement",
          text: "Désarmez depuis une tablette murale avec un code numérique, et réglez un délai d'armement pour avoir le temps de sortir.",
        },
        {
          icon: "🔔",
          title: "Sirènes & dissuasion",
          text: "Déclenchez une sirène, faites clignoter les lumières, ou lancez n'importe quelle scène : la réponse, c'est vous qui la concevez.",
        },
      ],
    },
    how: {
      title: "Comment fonctionne une alarme Gladys",
      intro: "Vous l'assemblez à partir de briques simples, sans installateur :",
      points: [
        "Ajoutez le widget Alarme à votre tableau de bord, avec quatre modes : armé, désarmé, partiel et panique.",
        "Définissez un code d'alarme et un délai d'armement dans les paramètres de votre maison.",
        "Créez une scène pour l'armement (vous prévenir, faire clignoter les lumières), et la scène clé : l'intrusion.",
        "La scène d'intrusion se déclenche sur un mouvement ou une ouverture de porte, avec une condition « alarme armée », puis envoie des alertes, une photo de caméra, et déclenche une sirène.",
        "Tout tourne en local et réagit en temps réel, même si votre internet est coupé.",
      ],
      outro: "Des capteurs abordables, vos propres règles, et un système qui vous appartient entièrement.",
    },
    solution: {
      title: "Locale, privée, et vraiment à vous",
      paragraphs: [
        "Comme Gladys tourne sur votre propre machine, votre alarme continue de fonctionner sans internet, et vos données de capteurs et flux de caméra restent sur votre réseau local, pas sur les serveurs d'une société de sécurité.",
        "Le cœur de Gladys est gratuit et open source : vous possédez l'ensemble de votre installation. Si vous voulez garder un œil à distance, l'option Gladys Plus ajoute l'accès distant chiffré et le streaming caméra, à vos conditions, sans jamais confier vos données à un tiers.",
      ],
      link: {
        label: "Lire le guide complet de configuration de l'alarme →",
        href: "/docs/dashboard/alarm/",
      },
    },
    related: {
      title: "Aller plus loin",
      intro: "Mettez-la en place, ou combinez-la avec le reste de votre maison connectée locale :",
      links: [
        {
          label: "Détection de fuite d'eau",
          href: "/water-leak-detection/",
          text: "Détectez les fuites et coupez l'eau automatiquement.",
        },
        {
          label: "Le guide de configuration de l'alarme",
          href: "/docs/dashboard/alarm/",
          text: "Pas à pas : modes, délai d'armement, code et scènes d'intrusion.",
        },
        {
          label: "La simulation de présence",
          href: "/presence-simulation/",
          text: "Faites croire que votre maison est occupée pendant votre absence, le compagnon idéal de votre alarme.",
        },
        {
          label: "Contrôler sa maison avec l'IA",
          href: "/ai-smart-home/",
          text: "Laissez l'IA vérifier une caméra en cas d'intrusion et décider de vous alerter ou non.",
        },
        {
          label: "Créer une maison connectée locale",
          href: "/local-smart-home/",
          text: "La vue d'ensemble : une maison connectée locale et privée bâtie sur des standards ouverts.",
        },
      ],
    },
    faqTitle: "Questions fréquentes",
    cta: {
      title: "Créez une alarme maison qui vous appartient vraiment",
      text: "Gladys est gratuite, open source et locale d'abord. Construisez une vraie alarme à partir de capteurs abordables, sur votre propre matériel et avec vos données gardées chez vous.",
      primary: { label: "Commencer", href: "/docs/" },
      secondary: { label: "Voir le guide de l'alarme", href: "/docs/dashboard/alarm/" },
    },
  },

  de: {
    meta: {
      title: "Alarmanlage selber bauen: ohne Abo, lokal, ab ca. 150 €",
      description:
        "Alarmanlage selber bauen, ohne Abo: was sie kostet (ca. 150 bis 300 € Sensoren), wo die Sensoren hingehören, was bei Strom- oder Internetausfall passiert, und der Vergleich mit Profi-Anlagen.",
    },
    screenshotCaption:
      "Schalte dein Zuhause in Gladys scharf oder unscharf und behalte es im Blick, lokal und nach deinen Regeln.",
    hero: {
      title: "Bau dir deine eigene Alarmanlage, lokal und privat",
      subtitle:
        "Eine echte DIY-Alarmanlage mit Bewegungsmeldern, Türkontakten, Kameras und Sofortbenachrichtigungen, die lokal auf Hardware läuft, die dir gehört und die du kontrollierst.",
      intro: [
        "Klassische Alarmanlagen binden dich an proprietäre Hardware, die Cloud eines Unternehmens und Regeln, die du nicht ändern kannst. Die Sicherheit deines Zuhauses sollte keine Blackbox sein, die du von jemand anderem mietest.",
        "Mit Gladys Assistant baust du aus günstigen Sensoren von der Stange eine echte Alarmanlage. Sie läuft lokal auf deinem eigenen Rechner, alarmiert dich sofort und verhält sich genau so, wie du es festlegst.",
      ],
      primaryCta: { label: "Kostenlos loslegen", href: "/de/docs/" },
      secondaryCta: {
        label: "Anleitung zur Alarmanlage →",
        href: "/de/docs/dashboard/alarm/",
      },
    },
    problem: {
      title: "Das Problem mit klassischen Alarmanlagen mit Überwachungsdienst",
      intro: "Fertige Alarmanlagen mit Überwachungsdienst (Verisure, Ring Alarm und Co.) sind bequem, aber die Kompromisse sind groß:",
      points: [
        "Proprietäre Hardware und Sensoren, die an einen einzigen Anbieter gebunden sind.",
        "Deine Sicherheitsdaten und Kamerabilder laufen über die Cloud eines Unternehmens.",
        "Starre Szenarien: Es gelten ihre Regeln, nicht deine.",
        "Ändert das Unternehmen seine Bedingungen oder stellt den Betrieb ein, kann dein System nutzlos werden.",
        "Das System gehört dir nie wirklich, du mietest es nur.",
      ],
      outro:
        "Eine selbst gehostete Alarmanlage dreht das alles um: deine Regeln, deine Hardware, deine Daten, und alles bleibt bei dir zu Hause.",
    },
    comparison: {
      title: "Gladys-DIY-Alarmanlage vs. Alarmanlage im Überwachungsabo",
      intro:
        "So schlägt sich eine selbst gehostete Gladys-Alarmanlage im Vergleich zu einer klassischen Alarmanlage mit Überwachungsdienst (Verisure, Ring Alarm und ähnliche):",
      cols: {
        feature: "",
        gladys: "Gladys-DIY-Alarmanlage",
        other: "Alarmanlage im Überwachungsabo",
      },
      rows: [
        {
          feature: "Eigentum",
          gladys: "Hardware und Installation gehören dir",
          other: "Du mietest das ganze System",
        },
        {
          feature: "Deine Daten",
          gladys: "Bleiben in deinem lokalen Netzwerk",
          other: "Laufen über ihre Cloud",
        },
        {
          feature: "Funktioniert offline",
          gladys: "Ja, komplett lokal",
          other: "Eingeschränkt ohne ihren Dienst",
        },
        {
          feature: "Sensoren & Hardware",
          gladys: "Jeder Zigbee- oder Matter-Sensor, ganz nach deiner Wahl",
          other: "Proprietär, an den Anbieter gebunden",
        },
        {
          feature: "Regeln & Automatisierungen",
          gladys: "Deine eigenen, frei anpassbar",
          other: "Die des Anbieters, feste Szenarien",
        },
        {
          feature: "Abo",
          gladys: "Optional Gladys Plus für Fernzugriff, Backups und Kamera-Streaming",
          other: "Pflicht, das System ist das Abo",
        },
        {
          feature: "Wenn der Anbieter aufgibt",
          gladys: "Läuft weiter, es gehört dir",
          other: "Kann nutzlos werden",
        },
      ],
      outro:
        "Bei beiden kann ein Abo dazugehören. Der Unterschied liegt darin, was du dafür bekommst: Mit Gladys gehören dir Hardware und Installation, alles läuft lokal und deine Daten bleiben zu Hause, statt ein System zu mieten, über das du nie die Kontrolle hast.",
    },
    guides: [
      {
        id: "cost",
        title: "Was eine DIY-Alarmanlage ohne Abo kostet",
        intro:
          "Eine Wohnung oder ein kleines Haus braucht ein paar batteriebetriebene Zigbee-Sensoren, eine Sirene und einen Zigbee-USB-Stick. Ungefähre Straßenpreise im Dezember 2026:",
        table: {
          columns: ["Teil", "Wofür", "Wie viele", "Ungefährer Preis"],
          rows: [
            ["Zigbee-USB-Stick", "Damit Gladys mit den Sensoren spricht", "1", "25 bis 40 €"],
            ["Tür-/Fensterkontakt", "Erkennt ein Öffnen", "1 pro Außentür, plus erreichbare Fenster", "10 bis 20 € pro Stück"],
            ["Bewegungsmelder", "Erkennt jemanden im Haus", "1 bis 3, in Durchgangsräumen", "15 bis 30 € pro Stück"],
            ["Innensirene", "Vertreibt Einbrecher, warnt die Nachbarn", "1 (2 für ein großes Haus)", "25 bis 50 €"],
            ["Kamera (optional)", "Zeigt dir, was passiert ist", "1 am Eingang", "50 bis 100 €"],
            ["Rechner mit Gladys", "Das Gehirn der Anlage", "1 Mini-PC oder Raspberry Pi, falls noch keiner da ist", "100 bis 250 €"],
          ],
        },
        outro:
          "Ohne Rechner und Kamera sind das etwa 150 bis 300 € für 4 Kontakte, 2 Bewegungsmelder und eine Sirene. Gladys selbst ist kostenlos, Benachrichtigungen per Telegram auch: keine monatlichen Kosten, außer du wählst Gladys Plus für Fernzugriff und Kamera-Streaming.",
      },
      {
        id: "plan",
        title: "Wo die Sensoren hingehören",
        intro: "Ein Einbrecher muss etwas öffnen und dann einen Raum durchqueren. Decke beides ab:",
        points: [
          "Ein Kontakt an jeder Außentür, das Garagentor eingeschlossen.",
          "Ein Kontakt an den Fenstern, die vom Boden oder Balkon aus erreichbar sind.",
          "Ein Bewegungsmelder im Flur oder Wohnzimmer, also in den Räumen, die man durchqueren muss, weg von Fenstern und Heizkörpern.",
          "Die Sirene innen, hoch und außer Reichweite; eine Außensirene mit Blitzlicht schreckt sichtbar ab.",
          "Ein Tastenfeld oder ein Wandtablet am Eingang, mit einer Scharfschaltverzögerung, die zum Gehen reicht. Für das Heimkommen fügst du der Einbruchsszene der Eingangstür eine Pause hinzu (30 Sekunden warten, dann prüfen, ob die Alarmanlage noch scharf ist): So bleibt Zeit zum Unscharfschalten vor der Sirene.",
          "Nachts der Teilmodus: Nur die Kontakte werden überwacht, du kannst dich im Haus bewegen.",
        ],
      },
      {
        id: "outages",
        title: "Stromausfall, Internetausfall, Störsender: was passiert?",
        intro: "Die Fragen, die man jeder Alarmanlage stellen sollte, und wie eine Gladys-Anlage sie beantwortet:",
        points: [
          "Stromausfall: Zigbee-Sensoren laufen ein Jahr oder länger mit ihrer Batterie. Hänge den Gladys-Rechner und den Router an eine kleine USV: Ein Mini-PC braucht etwa 10 W, eine einfache USV hält ihn stundenlang am Laufen. Wähle eine Sirene mit Notstrom-Akku.",
          "Internetausfall: Erkennung, Sirene und Szenen laufen weiter, weil alles lokal läuft. Nur die Benachrichtigungen aufs Handy brauchen eine Verbindung: Ein LTE-Router oder ein LTE-Backup am Router hält sie am Laufen.",
          "Batterien: Gladys zeigt den Ladestand jedes Sensors, und eine Szene kann dich warnen, wenn einer schwach wird.",
          "Störsender: Wie jede Funk-Alarmanlage kann Zigbee gestört werden. Zertifizierte Profi-Anlagen erkennen das; eine DIY-Anlage in der Regel nicht. Wenn das für dich ein Risiko ist, ergänze verkabelte Kontakte oder einen Wachdienst.",
        ],
      },
      {
        id: "kinds",
        title: "DIY, Selbstüberwachungs-Set oder Profi-Überwachung?",
        intro: "Drei Wege, ein Zuhause abzusichern, und was jeder kostet:",
        table: {
          highlightFirst: true,
          columns: ["", "DIY-Alarmanlage mit Gladys", "Selbstüberwachungs-Set (Ring, Abus…)", "Profi-Überwachung (Verisure…)"],
          rows: [
            ["Monatliche Kosten", "Keine nötig", "Optionales Abo, für manche Funktionen nötig", "Pflichtvertrag"],
            ["Wer reagiert", "Du, per Benachrichtigung aufs Handy", "Du, oder eine Leitstelle mit Bezahl-Abo", "Eine Leitstelle, die jemanden schicken kann"],
            ["Hardware", "Jeder Zigbee- oder Matter-Sensor, jede Marke", "Die Sensoren des Herstellers", "Die des Anbieters, oft gemietet"],
            ["Ohne Internet", "Ja, Erkennung und Sirene lokal", "Teilweise, je nach Zentrale", "Meist mit Mobilfunk-Backup"],
            ["Deine Daten", "Bleiben zu Hause", "In der Cloud des Herstellers", "Beim Anbieter"],
            ["Aufwand", "Du installierst und wartest selbst", "Schnell eingerichtet", "Wird für dich installiert"],
          ],
        },
        outro:
          "Eine DIY-Anlage passt, wenn du keine Abokosten und volle Kontrolle willst und selbst reagierst. Wenn jemand eingreifen soll, wenn du es nicht kannst, oder deine Versicherung eine VdS-zertifizierte oder überwachte Anlage verlangt, ist ein Profi die bessere Wahl, und Gladys kann für alles andere daneben laufen.",
      },
    ],
    features: {
      title: "Was deine Gladys-Alarmanlage kann",
      intro: "Du bekommst eine echte Alarmanlage, zusammengesetzt aus einfachen, günstigen Komponenten:",
      cards: [
        {
          icon: "🛡️",
          title: "Scharf-, Teil- & Panikmodus",
          text: "Schalte das ganze Haus scharf, wenn du gehst, nutze nachts den Teilmodus, um nur die Außenhaut zu überwachen, oder löse sofort einen Panikalarm aus.",
        },
        {
          icon: "🚪",
          title: "Bewegungsmelder & Türsensoren",
          text: "Nutze günstige Zigbee-Bewegungsmelder und Tür-/Fensterkontakte als Auslöser, Marken beliebig kombinierbar.",
        },
        {
          icon: "📷",
          title: "Kamera-Schnappschüsse",
          text: "Bei einem Einbruch schickt dir Gladys einen Kamera-Schnappschuss, damit du sofort siehst, was los ist.",
        },
        {
          icon: "📲",
          title: "Sofortbenachrichtigungen",
          text: "Lass dich per Telegram, SMS oder über andere Kanäle benachrichtigen, sobald bei scharfer Anlage etwas auslöst.",
        },
        {
          icon: "🔢",
          title: "Codeeingabe & Aktivierungsverzögerung",
          text: "Entschärfe die Anlage per Zahlencode über ein Wandtablet und stell eine Aktivierungsverzögerung ein, damit du das Haus verlassen kannst, bevor sie scharf wird.",
        },
        {
          icon: "🔔",
          title: "Sirenen & Abschreckung",
          text: "Lass eine Sirene heulen, die Lichter blinken oder starte eine beliebige Szene: Wie die Anlage reagiert, legst du ganz allein fest.",
        },
      ],
    },
    how: {
      title: "So funktioniert eine Gladys-Alarmanlage",
      intro: "Du baust sie aus einfachen Bausteinen zusammen, ganz ohne Installateur:",
      points: [
        "Füge deinem Dashboard das Alarm-Widget hinzu, mit vier Modi: scharf, unscharf, teilweise scharf und Panik.",
        "Leg in den Einstellungen deines Hauses einen Alarmcode und eine Aktivierungsverzögerung fest.",
        "Erstelle eine Szene fürs Scharfschalten (dich benachrichtigen, Lichter blinken lassen) und die wichtigste Szene: die für den Einbruch.",
        "Die Einbruchsszene wird durch eine Bewegung oder eine geöffnete Tür ausgelöst, mit der Bedingung, dass die Anlage scharf ist. Dann verschickt sie Benachrichtigungen und einen Kamera-Schnappschuss und lässt eine Sirene heulen.",
        "Alles läuft lokal und reagiert in Echtzeit, selbst wenn dein Internet ausfällt.",
      ],
      outro: "Günstige Sensoren, deine eigenen Regeln und ein System, das dir komplett gehört.",
    },
    solution: {
      title: "Lokal, privat und wirklich deins",
      paragraphs: [
        "Da Gladys auf deinem eigenen Rechner läuft, funktioniert deine Alarmanlage auch ohne Internet, und deine Sensordaten und Kamerabilder bleiben in deinem lokalen Netzwerk statt auf den Servern eines Sicherheitsunternehmens.",
        "Der Kern von Gladys ist kostenlos und Open Source, dein gesamtes Setup gehört also dir. Wenn du von unterwegs nach dem Rechten sehen willst, ergänzt das optionale Gladys Plus einen verschlüsselten Fernzugriff und Kamera-Streaming, zu deinen Bedingungen und ohne deine Daten je an Dritte weiterzugeben.",
      ],
      link: {
        label: "Zur vollständigen Anleitung für die Alarmanlage →",
        href: "/de/docs/dashboard/alarm/",
      },
    },
    related: {
      title: "Weiterlesen",
      intro: "Richte sie ein oder kombiniere sie mit dem Rest deines lokalen Smart Homes:",
      links: [
        {
          label: "Wasserlecks erkennen",
          href: "/de/water-leak-detection/",
          text: "Lecks erkennen und das Wasser automatisch absperren.",
        },
        {
          label: "Die Anleitung zur Alarmanlage",
          href: "/de/docs/dashboard/alarm/",
          text: "Schritt für Schritt: Modi, Aktivierungsverzögerung, Code und Einbruchsszenen.",
        },
        {
          label: "Anwesenheitssimulation",
          href: "/de/presence-simulation/",
          text: "Lass dein Zuhause bewohnt wirken, während du weg bist: die perfekte Ergänzung zu deiner Alarmanlage.",
        },
        {
          label: "Dein Zuhause mit KI steuern",
          href: "/de/ai-smart-home/",
          text: "Lass die KI bei einem Einbruch eine Kamera prüfen und entscheiden, ob du alarmiert wirst.",
        },
        {
          label: "Ein lokales Smart Home aufbauen",
          href: "/de/local-smart-home/",
          text: "Das große Ganze: ein privates, lokales Smart Home auf Basis offener Standards.",
        },
      ],
    },
    faqTitle: "Häufige Fragen",
    cta: {
      title: "Bau dir eine Alarmanlage, die dir wirklich gehört",
      text: "Gladys ist kostenlos, Open Source und setzt auf lokal zuerst. Bau dir aus günstigen Sensoren eine echte Alarmanlage, die auf deiner eigenen Hardware läuft und deine Daten zu Hause behält.",
      primary: { label: "Jetzt loslegen", href: "/de/docs/" },
      secondary: { label: "Zur Anleitung", href: "/de/docs/dashboard/alarm/" },
    },
  },
  es: {
    meta: {
      title: "Alarma casera DIY sin cuotas: cuánto cuesta y cómo montarla",
      description:
        "Monta una alarma casera sin cuota mensual: cuánto cuesta (150 a 300 € en sensores), dónde colocar los sensores, qué pasa en un apagón o sin internet, y cómo se compara con una alarma con central receptora.",
    },
    screenshotCaption:
      "Arma, desarma y vigila tu casa desde Gladys, en local y según tus propias reglas.",
    hero: {
      title: "Crea tu propio sistema de alarma para casa, local y privado",
      subtitle:
        "Una alarma DIY de verdad, con sensores de movimiento, contactos de puerta, cámaras y alertas instantáneas, que funciona en local sobre un hardware que es tuyo y que tú controlas.",
      intro: [
        "Las alarmas tradicionales te atan a un hardware propietario, a la nube de una empresa y a unas reglas que no puedes cambiar. La seguridad de tu casa no debería ser una caja negra que le alquilas a otro.",
        "Con Gladys Assistant creas un sistema de alarma de verdad a partir de sensores asequibles y fáciles de encontrar. Funciona en local en tu propio equipo, te avisa al instante y se comporta exactamente como tú decides.",
      ],
      primaryCta: { label: "Empieza gratis", href: "/es/docs/" },
      secondaryCta: {
        label: "Guía de configuración de la alarma →",
        href: "/es/docs/dashboard/alarm/",
      },
    },
    problem: {
      title: "El problema de las alarmas con central receptora",
      intro: "Las alarmas con servicio de vigilancia listas para usar (Verisure, Prosegur, Ring Alarm y similares) son cómodas, pero tienen un precio alto en otros aspectos:",
      points: [
        "Hardware y sensores propietarios, atados a un único proveedor.",
        "Tus datos de seguridad y las imágenes de tus cámaras pasan por la nube de una empresa.",
        "Escenarios rígidos: se aplican sus reglas, no las tuyas.",
        "Si la empresa cambia sus condiciones o cierra, tu sistema puede quedarse inservible.",
        "El sistema nunca es realmente tuyo: lo alquilas.",
      ],
      outro:
        "Una alarma autoalojada le da la vuelta a todo esto: tus reglas, tu hardware, tus datos, y todo se queda en casa.",
    },
    comparison: {
      title: "Alarma DIY con Gladys vs alarma con suscripción de vigilancia",
      intro:
        "Así se compara una alarma Gladys autoalojada con una alarma tradicional con central receptora (Verisure, Prosegur, Ring Alarm y similares):",
      cols: {
        feature: "",
        gladys: "Alarma DIY con Gladys",
        other: "Alarma con suscripción de vigilancia",
      },
      rows: [
        {
          feature: "Propiedad",
          gladys: "El hardware y la instalación son tuyos",
          other: "Alquilas todo el sistema",
        },
        {
          feature: "Tus datos",
          gladys: "Se quedan en tu red local",
          other: "Pasan por su nube",
        },
        {
          feature: "Funciona sin internet",
          gladys: "Sí, totalmente en local",
          other: "Limitada sin su servicio",
        },
        {
          feature: "Sensores y hardware",
          gladys: "Cualquier sensor Zigbee o Matter, a tu elección",
          other: "Propietarios, atados a ellos",
        },
        {
          feature: "Reglas y automatizaciones",
          gladys: "Las tuyas, totalmente personalizables",
          other: "Las suyas, escenarios fijos",
        },
        {
          feature: "Suscripción",
          gladys: "Gladys Plus opcional para el acceso remoto, las copias de seguridad y el streaming de cámaras",
          other: "Obligatoria: el sistema es la suscripción",
        },
        {
          feature: "Si la empresa cierra",
          gladys: "Sigue funcionando, es tuyo",
          other: "Puede quedarse inservible",
        },
      ],
      outro:
        "Ambas pueden implicar una suscripción. La diferencia está en lo que obtienes a cambio: con Gladys el hardware y la instalación son tuyos, todo funciona en local y tus datos se quedan en casa, en lugar de alquilar un sistema que nunca controlas.",
    },
    guides: [
      {
        id: "cost",
        title: "Cuánto cuesta una alarma casera sin cuota mensual",
        intro:
          "Un piso o una casa pequeña necesita unos pocos sensores Zigbee a pilas, una sirena y un adaptador Zigbee USB. Precios aproximados en diciembre de 2026:",
        table: {
          columns: ["Elemento", "Para qué sirve", "Cuántos", "Precio aproximado"],
          rows: [
            ["Adaptador Zigbee USB", "Permite a Gladys hablar con los sensores", "1", "25 a 40 €"],
            ["Sensor de apertura", "Detecta una puerta o ventana que se abre", "1 por puerta exterior, más las ventanas accesibles", "10 a 20 € cada uno"],
            ["Sensor de movimiento", "Detecta a alguien dentro", "1 a 3, en las zonas de paso", "15 a 30 € cada uno"],
            ["Sirena interior", "Ahuyenta al intruso y avisa a los vecinos", "1 (2 para una casa grande)", "25 a 50 €"],
            ["Cámara (opcional)", "Te muestra lo que ha pasado", "1 en la entrada", "50 a 100 €"],
            ["Ordenador con Gladys", "El cerebro de la alarma", "1 mini-PC o Raspberry Pi, si no tienes", "100 a 250 €"],
          ],
        },
        outro:
          "Sin el ordenador ni la cámara, son unos 150 a 300 € para 4 sensores de apertura, 2 de movimiento y una sirena. Gladys es gratis y los avisos por Telegram no cuestan nada: sin cuota mensual, salvo que elijas Gladys Plus para el acceso remoto y el vídeo de las cámaras.",
      },
      {
        id: "plan",
        title: "Dónde colocar los sensores",
        intro: "Un intruso tiene que abrir algo y luego cruzar una habitación. Cubre las dos cosas:",
        points: [
          "Un sensor de apertura en cada puerta exterior, incluida la del garaje.",
          "Un sensor en las ventanas accesibles desde el suelo o un balcón.",
          "Un sensor de movimiento en el pasillo o el salón, las zonas de paso obligado, lejos de ventanas y radiadores.",
          "La sirena dentro, en alto y fuera de alcance; una sirena exterior con luz disuade a simple vista.",
          "Un teclado o una tableta de pared junto a la entrada, con un retardo de armado suficiente para salir. Para volver a entrar, añade una pausa a la escena de intrusión de la puerta de entrada (esperar 30 segundos y comprobar que la alarma sigue armada): así tienes tiempo de desarmarla antes de la sirena.",
          "Por la noche, el modo parcial: solo se vigilan los sensores de apertura y puedes moverte por casa.",
        ],
      },
      {
        id: "outages",
        title: "Apagón, caída de internet o inhibidor: ¿qué pasa?",
        intro: "Las preguntas que hay que hacerle a cualquier alarma, y cómo responde una alarma con Gladys:",
        points: [
          "Apagón: los sensores Zigbee funcionan con pilas un año o más. Conecta el ordenador con Gladys y el router a un pequeño SAI: un mini-PC consume unos 10 W, así que un SAI básico lo mantiene horas. Elige una sirena con batería de respaldo.",
          "Caída de internet: la detección, la sirena y tus escenas siguen funcionando, porque todo es local. Solo los avisos al móvil necesitan conexión: un router 4G o un respaldo 4G los mantiene.",
          "Pilas: Gladys muestra el nivel de batería de cada sensor, y una escena puede avisarte cuando una se agota.",
          "Inhibidores: como cualquier alarma inalámbrica, el Zigbee puede inhibirse. Las alarmas profesionales certificadas lo detectan; una alarma DIY normalmente no. Si es un riesgo para ti, añade contactos cableados o un servicio de vigilancia.",
        ],
      },
      {
        id: "kinds",
        title: "¿Alarma DIY, kit autovigilado o central receptora?",
        intro: "Tres formas de proteger una casa, y lo que cuesta cada una:",
        table: {
          highlightFirst: true,
          columns: ["", "Alarma DIY con Gladys", "Kit autovigilado (Ring, Ezviz…)", "Alarma con central receptora (Securitas Direct, Prosegur…)"],
          rows: [
            ["Cuota mensual", "Ninguna obligatoria", "Opcional, a veces necesaria para algunas funciones", "Contrato obligatorio"],
            ["Quién reacciona", "Tú, avisado en el móvil", "Tú, o una central con un plan de pago", "Una central receptora, que puede enviar a alguien"],
            ["Hardware", "Cualquier sensor Zigbee o Matter, de cualquier marca", "Los sensores de la marca", "Los del proveedor, a menudo en alquiler"],
            ["Funciona sin internet", "Sí, detección y sirena en local", "En parte, según la central", "Normalmente con respaldo móvil"],
            ["Tus datos", "Se quedan en casa", "En la nube del fabricante", "En los sistemas del proveedor"],
            ["Esfuerzo", "La instalas y mantienes tú", "Rápido de montar", "Te la instalan"],
          ],
        },
        outro:
          "Una alarma DIY es la buena elección si quieres cero cuotas y control total, y te parece bien reaccionar tú. Si necesitas que alguien intervenga cuando tú no puedes, o tu seguro exige un sistema conectado a central, un profesional encaja mejor, y Gladys puede funcionar al lado para todo lo demás.",
      },
    ],
    features: {
      title: "Lo que puede hacer tu alarma Gladys",
      intro: "Consigues un sistema de alarma de verdad, montado con piezas sencillas y asequibles:",
      cards: [
        {
          icon: "🛡️",
          title: "Modos armado, parcial y pánico",
          text: "Arma toda la casa cuando sales, usa el modo parcial por la noche para vigilar solo el exterior o lanza una alarma de pánico al instante.",
        },
        {
          icon: "🚪",
          title: "Sensores de movimiento y de puerta",
          text: "Usa detectores de movimiento Zigbee asequibles y contactos de puerta/ventana como disparadores, combinando la marca que quieras.",
        },
        {
          icon: "📷",
          title: "Capturas de cámara",
          text: "En caso de intrusión, Gladys puede enviarte una captura de la cámara para que veas al instante lo que está pasando.",
        },
        {
          icon: "📲",
          title: "Alertas instantáneas",
          text: "Recibe un aviso por Telegram, SMS u otros canales en cuanto algo se dispara con la alarma armada.",
        },
        {
          icon: "🔢",
          title: "Teclado y retardo de armado",
          text: "Desarma desde una tablet de pared con un código numérico y configura un retardo de armado para tener tiempo de salir antes de que se active.",
        },
        {
          icon: "🔔",
          title: "Sirenas y elementos disuasorios",
          text: "Haz sonar una sirena, haz parpadear las luces o ejecuta la escena que quieras: la respuesta la diseñas tú.",
        },
      ],
    },
    how: {
      title: "Cómo funciona una alarma Gladys",
      intro: "La montas con bloques sencillos, sin necesidad de instalador:",
      points: [
        "Añade el widget de Alarma a tu panel, con cuatro modos: armado, desarmado, parcial y pánico.",
        "Define un código de alarma y un retardo de armado en los ajustes de tu casa.",
        "Crea una escena para el armado (avisarte, hacer parpadear las luces) y la más importante: la de intrusión.",
        "La escena de intrusión se activa con un movimiento o la apertura de una puerta, con la condición de que la alarma esté armada, y después envía alertas y una captura de la cámara y hace sonar una sirena.",
        "Todo funciona en local y reacciona en tiempo real, incluso si se cae tu conexión a internet.",
      ],
      outro: "Sensores asequibles, tus propias reglas y un sistema que es totalmente tuyo.",
    },
    solution: {
      title: "Local, privada y realmente tuya",
      paragraphs: [
        "Como Gladys funciona en tu propio equipo, tu alarma sigue funcionando sin internet, y los datos de tus sensores y las imágenes de tus cámaras se quedan en tu red local, no en los servidores de una empresa de seguridad.",
        "El núcleo de Gladys es gratuito y de código abierto, así que toda tu instalación es tuya. Si quieres echar un vistazo a distancia, Gladys Plus (opcional) añade acceso remoto cifrado y streaming de cámaras, según tus condiciones y sin entregar nunca tus datos a terceros.",
      ],
      link: {
        label: "Lee la guía completa de configuración de la alarma →",
        href: "/es/docs/dashboard/alarm/",
      },
    },
    related: {
      title: "Ir más allá",
      intro: "Configúrala o combínala con el resto de tu hogar inteligente local:",
      links: [
        {
          label: "Detección de fugas de agua",
          href: "/es/water-leak-detection/",
          text: "Detecta fugas y corta el agua automáticamente.",
        },
        {
          label: "La guía de configuración de la alarma",
          href: "/es/docs/dashboard/alarm/",
          text: "Paso a paso: modos, retardo de armado, código y escenas de intrusión.",
        },
        {
          label: "Simulación de presencia",
          href: "/es/presence-simulation/",
          text: "Haz que tu casa parezca habitada mientras estás fuera, el complemento perfecto para tu alarma.",
        },
        {
          label: "Controla tu casa con IA",
          href: "/es/ai-smart-home/",
          text: "Deja que la IA revise una cámara en caso de intrusión y decida si debe avisarte.",
        },
        {
          label: "Crea un hogar inteligente local",
          href: "/es/local-smart-home/",
          text: "La visión de conjunto: un hogar inteligente privado y local, basado en estándares abiertos.",
        },
      ],
    },
    faqTitle: "Preguntas frecuentes",
    cta: {
      title: "Crea una alarma para casa que sea realmente tuya",
      text: "Gladys es gratuito, de código abierto y pensado para funcionar en local. Crea una alarma de verdad con sensores asequibles, que funciona en tu propio hardware y mantiene tus datos en casa.",
      primary: { label: "Empezar", href: "/es/docs/" },
      secondary: { label: "Ver la guía de la alarma", href: "/es/docs/dashboard/alarm/" },
    },
  },
};

export const alarmFaqEn = [
  {
    question: "Can I have a home alarm system with no monthly fee?",
    answer:
      "Yes. A DIY alarm with Gladys has no mandatory subscription: Gladys is free, the sensors are yours, and alerts through Telegram cost nothing. Budget about $150 to $300 of sensors for a typical home, plus a mini-PC or Raspberry Pi if you don't have one. Gladys Plus is optional, for remote access and camera streaming.",
  },
  {
    question: "Does a DIY alarm work during a power cut?",
    answer:
      "Zigbee sensors run on batteries, so they keep working. Put the computer running Gladys and your router on a small UPS, and choose a siren with a backup battery: detection, the siren and your scenes then keep running through the cut.",
  },
  {
    question: "Will my home insurance accept a DIY alarm?",
    answer:
      "It depends on your insurer and your policy. Some only give a discount, or only cover certain risks, with a certified or professionally monitored alarm. Check with them before relying on a DIY system for that.",
  },
  {
    question: "Can I build my own home alarm system?",
    answer:
      "Yes. With Gladys Assistant you build a real alarm system, with armed, partial and panic modes, from off-the-shelf sensors. It runs locally on your own machine, on hardware you own, with no proprietary lock-in.",
  },
  {
    question: "What hardware do I need for a DIY alarm?",
    answer:
      "Affordable Zigbee motion detectors and door/window contacts as triggers, optionally a camera and a siren. You can mix and match brands, there's no proprietary kit to buy.",
  },
  {
    question: "Does the alarm work without internet?",
    answer:
      "Yes. Gladys runs locally, so the alarm detects intrusions and reacts in real time even if your internet is down. Only remote notifications and remote access need a connection.",
  },
  {
    question: "How does Gladys alert me of an intrusion?",
    answer:
      "Through scenes. When a sensor trips while the alarm is armed, Gladys can send you a Telegram or SMS alert and a camera snapshot, sound a siren, flash the lights, or run any other action you design.",
  },
  {
    question: "Is a DIY alarm as good as a professional one?",
    answer:
      "A Gladys alarm is very capable and flexible, but it's a system you build and maintain yourself. For many people a well-built local alarm is plenty; if you want professional monitoring too, you can combine both.",
  },
  {
    question: "Is Gladys an alternative to a subscription alarm like Verisure?",
    answer:
      "Yes, but in a different way. With Gladys you own your hardware and your installation, and your alarm runs locally on your own machine, with your data kept at home. Gladys offers an optional subscription, Gladys Plus, for encrypted remote access and camera streaming, so it isn't about avoiding a subscription altogether, it's that you stay the owner of your system and your data instead of renting a monitored service you never control.",
  },
  {
    question: "Is my security data private?",
    answer:
      "Yes. Gladys is self-hosted, so your sensor data and camera feeds stay on your local network, with no mandatory cloud and no data resale.",
  },
];

export const alarmFaqFr = [
  {
    question: "Peut-on avoir une alarme maison sans abonnement ?",
    answer:
      "Oui. Une alarme DIY avec Gladys n'impose aucun abonnement : Gladys est gratuite, les capteurs vous appartiennent et les alertes Telegram sont gratuites. Comptez environ 150 à 300 € de capteurs pour un logement courant, plus un mini-PC ou un Raspberry Pi si vous n'en avez pas. Gladys Plus est optionnel, pour l'accès à distance et le flux des caméras.",
  },
  {
    question: "Une alarme DIY fonctionne-t-elle pendant une coupure de courant ?",
    answer:
      "Les capteurs Zigbee sont sur pile : ils continuent de fonctionner. Branchez l'ordinateur qui fait tourner Gladys et votre box sur un petit onduleur, et choisissez une sirène avec batterie de secours : la détection, la sirène et vos scènes tiennent pendant la coupure.",
  },
  {
    question: "Mon assurance acceptera-t-elle une alarme DIY ?",
    answer:
      "Cela dépend de votre assureur et de votre contrat. Certains n'accordent une réduction, ou ne couvrent certains risques, qu'avec une alarme certifiée NF&A2P ou télésurveillée. Vérifiez avec lui avant de compter sur une alarme DIY pour cela.",
  },
  {
    question: "Puis-je créer ma propre alarme maison ?",
    answer:
      "Oui. Avec Gladys Assistant, vous construisez une vraie alarme, avec des modes armé, partiel et panique, à partir de capteurs du commerce. Elle tourne en local sur votre propre machine, sur du matériel qui vous appartient, sans verrouillage propriétaire.",
  },
  {
    question: "Quel matériel faut-il pour une alarme DIY ?",
    answer:
      "Des détecteurs de mouvement et des contacts de porte/fenêtre Zigbee abordables comme déclencheurs, et en option une caméra et une sirène. Vous pouvez mélanger les marques : aucun kit propriétaire à acheter.",
  },
  {
    question: "L'alarme fonctionne-t-elle sans internet ?",
    answer:
      "Oui. Gladys tourne en local : l'alarme détecte les intrusions et réagit en temps réel même si votre internet est coupé. Seules les notifications et l'accès à distance nécessitent une connexion.",
  },
  {
    question: "Comment Gladys m'alerte-t-elle d'une intrusion ?",
    answer:
      "Via des scènes. Quand un capteur se déclenche alors que l'alarme est armée, Gladys peut vous envoyer une alerte Telegram ou SMS et une photo de caméra, déclencher une sirène, faire clignoter les lumières, ou lancer n'importe quelle autre action que vous concevez.",
  },
  {
    question: "Une alarme DIY vaut-elle une alarme professionnelle ?",
    answer:
      "Une alarme Gladys est très capable et flexible, mais c'est un système que vous construisez et maintenez vous-même. Pour beaucoup de gens, une bonne alarme locale suffit largement ; si vous voulez aussi une télésurveillance professionnelle, vous pouvez combiner les deux.",
  },
  {
    question: "Gladys est-il une alternative à Homiris ou Verisure ?",
    answer:
      "Oui, mais autrement. Avec Gladys, vous possédez votre matériel et votre installation, et votre alarme tourne en local sur votre propre machine, avec vos données gardées chez vous. Gladys propose un abonnement optionnel, Gladys Plus, pour l'accès distant chiffré et le streaming caméra : il ne s'agit donc pas d'éviter tout abonnement, mais de rester propriétaire de votre système et de vos données, au lieu de louer un service télésurveillé que vous ne contrôlez jamais.",
  },
  {
    question: "Mes données de sécurité sont-elles privées ?",
    answer:
      "Oui. Gladys est auto-hébergée : vos données de capteurs et vos flux de caméra restent sur votre réseau local, sans cloud obligatoire et sans revente de données.",
  },
];

export const alarmFaqDe = [
  {
    question: "Gibt es eine Alarmanlage ohne monatliche Kosten?",
    answer:
      "Ja. Eine DIY-Alarmanlage mit Gladys braucht kein Abo: Gladys ist kostenlos, die Sensoren gehören dir, und Benachrichtigungen per Telegram kosten nichts. Rechne mit etwa 150 bis 300 € für die Sensoren, plus einen Mini-PC oder Raspberry Pi, falls du keinen hast. Gladys Plus ist optional, für Fernzugriff und Kamera-Streaming.",
  },
  {
    question: "Funktioniert eine DIY-Alarmanlage bei Stromausfall?",
    answer:
      "Zigbee-Sensoren laufen mit Batterie weiter. Hänge den Gladys-Rechner und den Router an eine kleine USV und wähle eine Sirene mit Notstrom-Akku: Erkennung, Sirene und Szenen laufen dann während des Ausfalls weiter.",
  },
  {
    question: "Akzeptiert meine Hausratversicherung eine DIY-Alarmanlage?",
    answer:
      "Das hängt von Versicherung und Vertrag ab. Manche gewähren Rabatte oder decken bestimmte Risiken nur mit einer VdS-zertifizierten oder überwachten Anlage. Frag nach, bevor du dich dafür auf eine DIY-Anlage verlässt.",
  },
  {
    question: "Kann ich meine eigene Alarmanlage bauen?",
    answer:
      "Ja. Mit Gladys Assistant baust du aus handelsüblichen Sensoren eine echte Alarmanlage mit Scharf-, Teil- und Panikmodus. Sie läuft lokal auf deinem eigenen Rechner, auf Hardware, die dir gehört, ohne Bindung an einen Hersteller.",
  },
  {
    question: "Welche Hardware brauche ich für eine DIY-Alarmanlage?",
    answer:
      "Günstige Zigbee-Bewegungsmelder und Tür-/Fensterkontakte als Auslöser, optional eine Kamera und eine Sirene. Du kannst Marken frei kombinieren, ein proprietäres Set musst du nicht kaufen.",
  },
  {
    question: "Funktioniert die Alarmanlage auch ohne Internet?",
    answer:
      "Ja. Gladys läuft lokal, die Alarmanlage erkennt Einbrüche also auch dann und reagiert in Echtzeit, wenn dein Internet ausfällt. Nur Benachrichtigungen aufs Handy und der Fernzugriff brauchen eine Verbindung.",
  },
  {
    question: "Wie alarmiert mich Gladys bei einem Einbruch?",
    answer:
      "Über Szenen. Löst ein Sensor aus, während die Anlage scharf ist, kann Gladys dir eine Benachrichtigung per Telegram oder SMS samt Kamera-Schnappschuss schicken, eine Sirene auslösen, die Lichter blinken lassen oder jede andere Aktion ausführen, die du festlegst.",
  },
  {
    question: "Ist eine DIY-Alarmanlage so gut wie eine professionelle?",
    answer:
      "Eine Gladys-Alarmanlage ist sehr leistungsfähig und flexibel, aber du baust und wartest sie selbst. Für viele reicht eine gut aufgebaute lokale Alarmanlage völlig aus; wenn du zusätzlich eine professionelle Überwachung möchtest, kannst du beides kombinieren.",
  },
  {
    question: "Ist Gladys eine Alternative zu einer Abo-Alarmanlage wie Verisure?",
    answer:
      "Ja, aber auf andere Art. Mit Gladys gehören dir Hardware und Installation, und deine Alarmanlage läuft lokal auf deinem eigenen Rechner, deine Daten bleiben zu Hause. Gladys bietet mit Gladys Plus ein optionales Abo für verschlüsselten Fernzugriff und Kamera-Streaming. Es geht also nicht darum, jedes Abo zu vermeiden, sondern darum, dass du Eigentümer deines Systems und deiner Daten bleibst, statt einen Überwachungsdienst zu mieten, den du nie kontrollierst.",
  },
  {
    question: "Bleiben meine Sicherheitsdaten privat?",
    answer:
      "Ja. Gladys ist selbst gehostet, deine Sensordaten und Kamerabilder bleiben also in deinem lokalen Netzwerk, ohne Cloud-Zwang und ohne Weiterverkauf deiner Daten.",
  },
];

export const alarmFaqEs = [
  {
    question: "¿Se puede tener una alarma casera sin cuota mensual?",
    answer:
      "Sí. Una alarma DIY con Gladys no tiene cuota obligatoria: Gladys es gratis, los sensores son tuyos y los avisos por Telegram no cuestan nada. Calcula unos 150 a 300 € en sensores para una vivienda normal, más un mini-PC o una Raspberry Pi si no tienes. Gladys Plus es opcional, para el acceso remoto y el vídeo de las cámaras.",
  },
  {
    question: "¿Funciona una alarma DIY durante un apagón?",
    answer:
      "Los sensores Zigbee van a pilas, así que siguen funcionando. Conecta el ordenador con Gladys y el router a un pequeño SAI y elige una sirena con batería de respaldo: la detección, la sirena y tus escenas siguen funcionando durante el corte.",
  },
  {
    question: "¿Aceptará mi seguro una alarma DIY?",
    answer:
      "Depende de tu aseguradora y de tu póliza. Algunas solo hacen descuento, o solo cubren ciertos riesgos, con una alarma conectada a central receptora. Consúltalo antes de contar con una alarma DIY para eso.",
  },
  {
    question: "¿Puedo crear mi propio sistema de alarma para casa?",
    answer:
      "Sí. Con Gladys Assistant creas un sistema de alarma de verdad, con modos armado, parcial y pánico, a partir de sensores fáciles de encontrar. Funciona en local en tu propio equipo, sobre un hardware que es tuyo, sin depender de un fabricante.",
  },
  {
    question: "¿Qué hardware necesito para una alarma DIY?",
    answer:
      "Detectores de movimiento Zigbee asequibles y contactos de puerta/ventana como disparadores y, de forma opcional, una cámara y una sirena. Puedes combinar marcas libremente, no hace falta comprar ningún kit propietario.",
  },
  {
    question: "¿La alarma funciona sin internet?",
    answer:
      "Sí. Gladys funciona en local, así que la alarma detecta las intrusiones y reacciona en tiempo real aunque se caiga tu conexión a internet. Solo las notificaciones a distancia y el acceso remoto necesitan conexión.",
  },
  {
    question: "¿Cómo me avisa Gladys de una intrusión?",
    answer:
      "Mediante escenas. Cuando un sensor se dispara con la alarma armada, Gladys puede enviarte una alerta por Telegram o SMS junto con una captura de la cámara, hacer sonar una sirena, hacer parpadear las luces o ejecutar cualquier otra acción que diseñes.",
  },
  {
    question: "¿Una alarma DIY es tan buena como una profesional?",
    answer:
      "Una alarma Gladys es muy capaz y flexible, pero es un sistema que montas y mantienes tú. Para mucha gente, una alarma local bien montada es más que suficiente; si además quieres vigilancia profesional, puedes combinar ambas.",
  },
  {
    question: "¿Gladys es una alternativa a una alarma con suscripción como Verisure?",
    answer:
      "Sí, pero de otra manera. Con Gladys el hardware y la instalación son tuyos, y tu alarma funciona en local en tu propio equipo, con tus datos en casa. Gladys ofrece una suscripción opcional, Gladys Plus, para el acceso remoto cifrado y el streaming de cámaras: no se trata de evitar cualquier suscripción, sino de que sigas siendo el dueño de tu sistema y de tus datos en lugar de alquilar un servicio de vigilancia que nunca controlas.",
  },
  {
    question: "¿Mis datos de seguridad son privados?",
    answer:
      "Sí. Gladys es autoalojado, así que los datos de tus sensores y las imágenes de tus cámaras se quedan en tu red local, sin nube obligatoria y sin reventa de datos.",
  },
];

export default alarmContent;
