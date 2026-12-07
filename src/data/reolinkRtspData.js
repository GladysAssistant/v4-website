// Content for the "Reolink RTSP URL" guide page.
// Search Console shows steady US and Canadian impressions on "reolink rtsp
// url", "reolink enable rtsp", "reolink e1 pro rtsp" and similar (position
// 8-16), mostly landing on an auto-translated forum thread. Reolink is sold
// worldwide and Gladys has a local Reolink integration, so a clean English
// guide on the main site is worth having. URL formats follow Reolink's own
// "Introduction to RTSP" support article.

const reolinkRtspContent = {
  en: {
    meta: {
      title: "Reolink RTSP URL Format (Main, Sub, NVR) & How to Enable RTSP",
      description:
        "rtsp://USER:PASSWORD@IP:554/Preview_01_main for the main stream, Preview_01_sub for the sub stream, Preview_02_main for NVR channel 2. How to enable RTSP on recent firmware, and fixes for common errors.",
    },
    screenshotCaption:
      "Reolink cameras streamed locally on a Gladys dashboard, next to the rest of your home.",
    hero: {
      title: "Reolink RTSP URL: how to enable RTSP and find your stream",
      subtitle:
        "The exact URL format for Reolink cameras and NVRs, the setting you need to switch on first, and what to do when the stream won't open.",
      intro: [
        "RTSP is the standard way to read a camera's live video from another app: VLC, an NVR, Frigate, Blue Iris, or a smart home platform like Gladys Assistant. Reolink cameras support it, but recent firmware ships with RTSP turned off, and the URL format isn't obvious.",
        "Here is everything you need: how to enable RTSP, the URL for the main and sub streams, the format for NVR channels, and fixes for the most common problems.",
      ],
      primaryCta: {
        label: "Reolink integration for Gladys",
        href: "/docs/integrations/external/reolink/",
      },
      secondaryCta: {
        label: "Add any RTSP camera →",
        href: "/docs/integrations/camera/",
      },
    },
    problem: {
      title: "Step 1: enable RTSP on your Reolink camera",
      intro:
        "On recent firmware, RTSP is disabled by default for security. Turn it on before trying any URL:",
      points: [
        "Open the Reolink app or the Reolink desktop client and select your camera (or your NVR).",
        "Go to the camera settings, then Network, then Advanced, and open the server or port settings (the exact menu names vary with the app version).",
        "Switch RTSP on and note the RTSP port: 554 by default.",
        "Give the camera a fixed IP address in your router (a DHCP reservation), so the URL doesn't change after a reboot.",
      ],
      outro:
        "While you're in the settings, check the camera's username and password: the RTSP URL uses the camera account, not your Reolink cloud account.",
    },
    comparison: {
      title: "Step 2: the Reolink RTSP URL format",
      intro:
        "Replace USER, PASSWORD and IP with your camera's account and local IP address:",
      cols: {
        feature: "Stream",
        gladys: "RTSP URL",
        other: "Use it for",
      },
      rows: [
        {
          feature: "Main stream (camera)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_main",
          other: "Full-resolution recording",
        },
        {
          feature: "Sub stream (camera)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_sub",
          other: "Live view, dashboards, low bandwidth",
        },
        {
          feature: "Older format (most models)",
          gladys: "rtsp://USER:PASSWORD@IP:554/h264Preview_01_main",
          other: "Same stream, used by many guides and apps",
        },
        {
          feature: "NVR or Home Hub, channel 2",
          gladys: "rtsp://USER:PASSWORD@NVR_IP:554/Preview_02_main",
          other: "Camera connected to the NVR's 2nd channel",
        },
        {
          feature: "Custom port",
          gladys: "rtsp://USER:PASSWORD@IP:PORT/Preview_01_main",
          other: "If you changed the RTSP port",
        },
      ],
      outro:
        "The channel number is 01 for a standalone camera. On an NVR or a Home Hub, it's the number of the channel the camera is connected to (02, 03…). Test the URL in VLC (Media → Open Network Stream) before using it anywhere else.",
    },
    features: {
      title: "Step 3: fix the most common RTSP problems",
      intro: "If the stream doesn't open, it's usually one of these:",
      cards: [
        {
          icon: "🔒",
          title: "RTSP is still off",
          text: "Recent firmware disables RTSP by default. Double-check the server or port settings, and save.",
        },
        {
          icon: "🔑",
          title: "Special characters in the password",
          text: "Characters like @, :, # or / break the URL. URL-encode them (@ becomes %40) or use a password without them.",
        },
        {
          icon: "🎞️",
          title: "H.265 main stream",
          text: "Some players can't decode H.265. Use the sub stream for live view, or switch the main stream to H.264 in the camera settings.",
        },
        {
          icon: "🔋",
          title: "Battery cameras",
          text: "Battery models go back to sleep: Reolink limits their RTSP sessions to about 5 minutes. They're not made for continuous streaming.",
        },
        {
          icon: "🌐",
          title: "Wrong network",
          text: "RTSP only works on your local network. From outside, use a VPN rather than exposing port 554 to the internet.",
        },
        {
          icon: "🎥",
          title: "4K cameras on some NVRs",
          text: "Reolink notes that 4K cameras on some NVR hardware only expose the fluent (sub) stream over RTSP.",
        },
      ],
    },
    how: {
      title: "View your Reolink cameras in Gladys",
      intro: "Gladys Assistant gives you two ways to add a Reolink camera, both local:",
      points: [
        "The Reolink integration (recommended): scans your network, and exposes images and motion detection for every camera, plus battery, spotlight, siren or PTZ presets depending on the model. No Reolink account, nothing goes through the cloud.",
        "The generic camera integration: paste the RTSP URL of any camera, Reolink or not, and display it on your dashboard.",
        "Then use your cameras in scenes: get a snapshot on your phone when motion is detected, turn on the spotlight when a door opens, or have the AI describe what the camera sees.",
      ],
      outro:
        "Everything stays on your network: Gladys reads the stream directly from the camera.",
    },
    solution: {
      title: "Local cameras, no subscription required",
      paragraphs: [
        "Reolink is one of the few camera brands that work fully locally, with RTSP and no mandatory cloud. Gladys keeps it that way: your video goes from the camera to your own machine, and nowhere else.",
        "Gladys is free and open-source. An optional Gladys Plus subscription adds encrypted remote access to your cameras from anywhere, without opening ports on your router.",
      ],
      link: {
        label: "Set up the Reolink integration →",
        href: "/docs/integrations/external/reolink/",
      },
    },
    related: {
      title: "Go further",
      intro: "Build a complete, local security setup:",
      links: [
        {
          label: "DIY home alarm system",
          href: "/diy-home-alarm-system/",
          text: "Combine your cameras with motion and door sensors, locally.",
        },
        {
          label: "Add any RTSP camera",
          href: "/docs/integrations/camera/",
          text: "The generic camera integration for any RTSP or HTTP stream.",
        },
        {
          label: "Control your home with AI",
          href: "/ai-smart-home/",
          text: "Let the AI look at a camera image and decide whether to alert you.",
        },
        {
          label: "Works with Gladys",
          href: "/works-with/",
          text: "The other brands and protocols supported by Gladys.",
        },
      ],
    },
    faqTitle: "Frequently asked questions",
    cta: {
      title: "Watch your Reolink cameras locally",
      text: "Gladys is free, open-source and runs on your own hardware. Add your Reolink cameras in a few clicks and keep your video at home.",
      primary: { label: "Get started", href: "/docs/" },
      secondary: {
        label: "Reolink integration",
        href: "/docs/integrations/external/reolink/",
      },
    },
  },

  fr: {
    meta: {
      title: "URL RTSP Reolink : activer le RTSP et trouver le flux",
      description:
        "Le format d'URL RTSP Reolink pour les flux principal et secondaire, les caméras et les voies de NVR, comment activer le RTSP sur les firmwares récents, les solutions aux erreurs courantes, et comment voir vos caméras Reolink en local dans Gladys.",
    },
    screenshotCaption:
      "Des caméras Reolink diffusées en local sur un tableau de bord Gladys, à côté du reste de la maison.",
    hero: {
      title: "URL RTSP Reolink : comment activer le RTSP et trouver votre flux",
      subtitle:
        "Le format d'URL exact pour les caméras et NVR Reolink, le réglage à activer d'abord, et quoi faire quand le flux refuse de s'ouvrir.",
      intro: [
        "Le RTSP est la façon standard de lire la vidéo en direct d'une caméra depuis une autre application : VLC, un NVR, Frigate, Blue Iris, ou une solution domotique comme Gladys Assistant. Les caméras Reolink le prennent en charge, mais les firmwares récents livrent le RTSP désactivé, et le format de l'URL n'est pas évident.",
        "Voici tout ce qu'il faut savoir : comment activer le RTSP, l'URL des flux principal et secondaire, le format pour les voies d'un NVR, et les solutions aux problèmes les plus courants.",
      ],
      primaryCta: {
        label: "Intégration Reolink pour Gladys",
        href: "/docs/integrations/external/reolink/",
      },
      secondaryCta: {
        label: "Ajouter n'importe quelle caméra RTSP →",
        href: "/docs/integrations/camera/",
      },
    },
    problem: {
      title: "Étape 1 : activer le RTSP sur votre caméra Reolink",
      intro:
        "Sur les firmwares récents, le RTSP est désactivé par défaut pour des raisons de sécurité. Activez-le avant d'essayer la moindre URL :",
      points: [
        "Ouvrez l'application Reolink ou le client Reolink sur ordinateur, et sélectionnez votre caméra (ou votre NVR).",
        "Allez dans les réglages de la caméra, puis Réseau, puis Avancé, et ouvrez les réglages serveur ou des ports (le nom exact des menus varie selon la version de l'application).",
        "Activez le RTSP et notez le port RTSP : 554 par défaut.",
        "Donnez une adresse IP fixe à la caméra dans votre box ou routeur (réservation DHCP), pour que l'URL ne change pas après un redémarrage.",
      ],
      outro:
        "Tant que vous êtes dans les réglages, vérifiez l'identifiant et le mot de passe de la caméra : l'URL RTSP utilise le compte de la caméra, pas votre compte cloud Reolink.",
    },
    comparison: {
      title: "Étape 2 : le format de l'URL RTSP Reolink",
      intro:
        "Remplacez USER, PASSWORD et IP par le compte de votre caméra et son adresse IP locale :",
      cols: {
        feature: "Flux",
        gladys: "URL RTSP",
        other: "À utiliser pour",
      },
      rows: [
        {
          feature: "Flux principal (caméra)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_main",
          other: "L'enregistrement en pleine résolution",
        },
        {
          feature: "Flux secondaire (caméra)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_sub",
          other: "Le direct, les tableaux de bord, une faible bande passante",
        },
        {
          feature: "Ancien format (la plupart des modèles)",
          gladys: "rtsp://USER:PASSWORD@IP:554/h264Preview_01_main",
          other: "Le même flux, utilisé par beaucoup de guides et d'applications",
        },
        {
          feature: "NVR ou Home Hub, voie 2",
          gladys: "rtsp://USER:PASSWORD@IP_DU_NVR:554/Preview_02_main",
          other: "Une caméra branchée sur la 2e voie du NVR",
        },
        {
          feature: "Port personnalisé",
          gladys: "rtsp://USER:PASSWORD@IP:PORT/Preview_01_main",
          other: "Si vous avez changé le port RTSP",
        },
      ],
      outro:
        "Le numéro de voie est 01 pour une caméra seule. Sur un NVR ou un Home Hub, c'est le numéro de la voie sur laquelle la caméra est branchée (02, 03…). Testez l'URL dans VLC (Média → Ouvrir un flux réseau) avant de l'utiliser ailleurs.",
    },
    features: {
      title: "Étape 3 : corriger les problèmes RTSP les plus courants",
      intro: "Si le flux ne s'ouvre pas, c'est en général l'une de ces causes :",
      cards: [
        {
          icon: "🔒",
          title: "Le RTSP est toujours désactivé",
          text: "Les firmwares récents désactivent le RTSP par défaut. Revérifiez les réglages serveur ou des ports, et enregistrez.",
        },
        {
          icon: "🔑",
          title: "Caractères spéciaux dans le mot de passe",
          text: "Les caractères comme @, :, # ou / cassent l'URL. Encodez-les (@ devient %40) ou choisissez un mot de passe sans ces caractères.",
        },
        {
          icon: "🎞️",
          title: "Flux principal en H.265",
          text: "Certains lecteurs ne décodent pas le H.265. Utilisez le flux secondaire pour le direct, ou passez le flux principal en H.264 dans les réglages de la caméra.",
        },
        {
          icon: "🔋",
          title: "Caméras sur batterie",
          text: "Les modèles sur batterie se remettent en veille : Reolink limite leurs sessions RTSP à environ 5 minutes. Ils ne sont pas faits pour un flux continu.",
        },
        {
          icon: "🌐",
          title: "Mauvais réseau",
          text: "Le RTSP ne fonctionne que sur votre réseau local. Depuis l'extérieur, utilisez un VPN plutôt que d'exposer le port 554 sur internet.",
        },
        {
          icon: "🎥",
          title: "Caméras 4K sur certains NVR",
          text: "Reolink indique que les caméras 4K branchées sur certains NVR n'exposent que le flux fluide (secondaire) en RTSP.",
        },
      ],
    },
    how: {
      title: "Voir vos caméras Reolink dans Gladys",
      intro: "Gladys Assistant vous offre deux façons d'ajouter une caméra Reolink, toutes deux en local :",
      points: [
        "L'intégration Reolink (recommandée) : elle scanne votre réseau et expose les images et la détection de mouvement de chaque caméra, plus la batterie, le projecteur, la sirène ou les positions PTZ selon le modèle. Pas de compte Reolink, rien ne passe par le cloud.",
        "L'intégration caméra générique : collez l'URL RTSP de n'importe quelle caméra, Reolink ou non, et affichez-la sur votre tableau de bord.",
        "Utilisez ensuite vos caméras dans des scènes : recevez une photo sur votre téléphone lors d'un mouvement, allumez le projecteur quand une porte s'ouvre, ou demandez à l'IA de décrire ce que voit la caméra.",
      ],
      outro:
        "Tout reste sur votre réseau : Gladys lit le flux directement depuis la caméra.",
    },
    solution: {
      title: "Des caméras locales, sans abonnement obligatoire",
      paragraphs: [
        "Reolink fait partie des rares marques de caméras qui fonctionnent entièrement en local, avec le RTSP et sans cloud obligatoire. Gladys conserve cet avantage : votre vidéo va de la caméra à votre propre machine, et nulle part ailleurs.",
        "Gladys est gratuite et open source. Un abonnement Gladys Plus optionnel ajoute l'accès distant chiffré à vos caméras depuis n'importe où, sans ouvrir de ports sur votre box.",
      ],
      link: {
        label: "Configurer l'intégration Reolink →",
        href: "/docs/integrations/external/reolink/",
      },
    },
    related: {
      title: "Aller plus loin",
      intro: "Construisez une installation de sécurité complète et locale :",
      links: [
        {
          label: "Alarme maison DIY",
          href: "/diy-home-alarm-system/",
          text: "Combinez vos caméras avec des détecteurs de mouvement et d'ouverture, en local.",
        },
        {
          label: "Ajouter n'importe quelle caméra RTSP",
          href: "/docs/integrations/camera/",
          text: "L'intégration caméra générique pour tout flux RTSP ou HTTP.",
        },
        {
          label: "Piloter sa maison avec l'IA",
          href: "/ai-smart-home/",
          text: "Laissez l'IA regarder une image de caméra et décider s'il faut vous alerter.",
        },
        {
          label: "Compatible Gladys",
          href: "/works-with/",
          text: "Les autres marques et protocoles pris en charge par Gladys.",
        },
      ],
    },
    faqTitle: "Questions fréquentes",
    cta: {
      title: "Regardez vos caméras Reolink en local",
      text: "Gladys est gratuite, open source et tourne sur votre propre matériel. Ajoutez vos caméras Reolink en quelques clics et gardez votre vidéo chez vous.",
      primary: { label: "Commencer", href: "/docs/" },
      secondary: {
        label: "Intégration Reolink",
        href: "/docs/integrations/external/reolink/",
      },
    },
  },

  de: {
    meta: {
      title: "Reolink RTSP-URL: RTSP aktivieren und Stream finden",
      description:
        "Das Reolink-RTSP-URL-Format für Main- und Substream, Kameras und NVR-Kanäle, RTSP aktivieren, typische Fehler beheben und Kameras lokal in Gladys ansehen.",
    },
    screenshotCaption:
      "Reolink-Kameras lokal gestreamt auf einem Gladys-Dashboard, direkt neben dem Rest deines Zuhauses.",
    hero: {
      title: "Reolink RTSP-URL: So aktivierst du RTSP und findest deinen Stream",
      subtitle:
        "Das genaue URL-Format für Reolink-Kameras und -NVRs, die Einstellung, die du zuerst aktivieren musst, und was zu tun ist, wenn sich der Stream nicht öffnet.",
      intro: [
        "RTSP ist der Standardweg, um das Livebild einer Kamera in einer anderen App abzurufen: in VLC, einem NVR, Frigate, Blue Iris oder einer Smart-Home-Plattform wie Gladys Assistant. Reolink-Kameras unterstützen RTSP, aber bei aktueller Firmware ist es ab Werk deaktiviert, und das URL-Format ist nicht gerade offensichtlich.",
        "Hier findest du alles, was du brauchst: wie du RTSP aktivierst, die URL für Main- und Substream, das Format für NVR-Kanäle und Lösungen für die häufigsten Probleme.",
      ],
      primaryCta: {
        label: "Reolink-Integration für Gladys",
        href: "/de/docs/integrations/external/reolink/",
      },
      secondaryCta: {
        label: "Beliebige RTSP-Kamera hinzufügen →",
        href: "/de/docs/integrations/camera/",
      },
    },
    problem: {
      title: "Schritt 1: RTSP an deiner Reolink-Kamera aktivieren",
      intro:
        "Bei aktueller Firmware ist RTSP aus Sicherheitsgründen standardmäßig deaktiviert. Schalte es ein, bevor du irgendeine URL ausprobierst:",
      points: [
        "Öffne die Reolink-App oder den Reolink-Desktop-Client und wähle deine Kamera (oder deinen NVR) aus.",
        "Geh in die Kameraeinstellungen, dann zu Netzwerk, dann Erweitert, und öffne die Server- bzw. Port-Einstellungen (die genauen Menünamen hängen von der App-Version ab).",
        "Aktiviere RTSP und notiere dir den RTSP-Port: standardmäßig 554.",
        "Gib der Kamera in deinem Router eine feste IP-Adresse (DHCP-Reservierung), damit sich die URL nach einem Neustart nicht ändert.",
      ],
      outro:
        "Wenn du schon in den Einstellungen bist, prüf gleich Benutzername und Passwort der Kamera: Die RTSP-URL nutzt das Kamerakonto, nicht dein Reolink-Cloud-Konto.",
    },
    comparison: {
      title: "Schritt 2: Das Format der Reolink-RTSP-URL",
      intro:
        "Ersetze USER, PASSWORD und IP durch das Konto und die lokale IP-Adresse deiner Kamera:",
      cols: {
        feature: "Stream",
        gladys: "RTSP-URL",
        other: "Wofür",
      },
      rows: [
        {
          feature: "Mainstream (Kamera)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_main",
          other: "Aufnahme in voller Auflösung",
        },
        {
          feature: "Substream (Kamera)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_sub",
          other: "Livebild, Dashboards, wenig Bandbreite",
        },
        {
          feature: "Älteres Format (die meisten Modelle)",
          gladys: "rtsp://USER:PASSWORD@IP:554/h264Preview_01_main",
          other: "Derselbe Stream, von vielen Anleitungen und Apps verwendet",
        },
        {
          feature: "NVR oder Home Hub, Kanal 2",
          gladys: "rtsp://USER:PASSWORD@NVR_IP:554/Preview_02_main",
          other: "Kamera am 2. Kanal des NVR",
        },
        {
          feature: "Eigener Port",
          gladys: "rtsp://USER:PASSWORD@IP:PORT/Preview_01_main",
          other: "Wenn du den RTSP-Port geändert hast",
        },
      ],
      outro:
        "Bei einer einzelnen Kamera ist die Kanalnummer 01. An einem NVR oder Home Hub ist es die Nummer des Kanals, an dem die Kamera hängt (02, 03 …). Teste die URL in VLC (Medien → Netzwerkstream öffnen), bevor du sie anderswo verwendest.",
    },
    features: {
      title: "Schritt 3: Die häufigsten RTSP-Probleme lösen",
      intro: "Wenn sich der Stream nicht öffnet, liegt es meist an einem dieser Punkte:",
      cards: [
        {
          icon: "🔒",
          title: "RTSP ist noch aus",
          text: "Aktuelle Firmware deaktiviert RTSP standardmäßig. Prüf die Server- bzw. Port-Einstellungen noch einmal und speichere.",
        },
        {
          icon: "🔑",
          title: "Sonderzeichen im Passwort",
          text: "Zeichen wie @, :, # oder / zerschießen die URL. Kodiere sie (aus @ wird %40) oder nutze ein Passwort ohne diese Zeichen.",
        },
        {
          icon: "🎞️",
          title: "H.265-Mainstream",
          text: "Manche Player können H.265 nicht dekodieren. Nutze für das Livebild den Substream oder stell den Mainstream in den Kameraeinstellungen auf H.264 um.",
        },
        {
          icon: "🔋",
          title: "Akku-Kameras",
          text: "Akku-Modelle legen sich wieder schlafen: Reolink begrenzt ihre RTSP-Sitzungen auf etwa 5 Minuten. Für Dauer-Streaming sind sie nicht gemacht.",
        },
        {
          icon: "🌐",
          title: "Falsches Netzwerk",
          text: "RTSP funktioniert nur in deinem lokalen Netzwerk. Nutze von unterwegs lieber ein VPN, statt Port 554 ins Internet freizugeben.",
        },
        {
          icon: "🎥",
          title: "4K-Kameras an manchen NVRs",
          text: "Laut Reolink stellen 4K-Kameras an manchen NVR-Modellen per RTSP nur den flüssigen (Sub-)Stream bereit.",
        },
      ],
    },
    how: {
      title: "Deine Reolink-Kameras in Gladys ansehen",
      intro: "Gladys Assistant bietet dir zwei Wege, eine Reolink-Kamera hinzuzufügen, beide lokal:",
      points: [
        "Die Reolink-Integration (empfohlen): Sie durchsucht dein Netzwerk und stellt für jede Kamera Bilder und Bewegungserkennung bereit, je nach Modell auch Akku, Scheinwerfer, Sirene oder PTZ-Positionen. Kein Reolink-Konto nötig, nichts läuft über die Cloud.",
        "Die allgemeine Kamera-Integration: Füge die RTSP-URL einer beliebigen Kamera ein, ob Reolink oder nicht, und zeig sie auf deinem Dashboard an.",
        "Nutze deine Kameras dann in Szenen: Erhalte bei Bewegung einen Schnappschuss aufs Handy, schalte den Scheinwerfer ein, wenn eine Tür aufgeht, oder lass die KI beschreiben, was die Kamera sieht.",
      ],
      outro:
        "Alles bleibt in deinem Netzwerk: Gladys liest den Stream direkt von der Kamera.",
    },
    solution: {
      title: "Lokale Kameras, ganz ohne Abo",
      paragraphs: [
        "Reolink ist eine der wenigen Kameramarken, die komplett lokal funktionieren, mit RTSP und ohne Cloud-Zwang. Gladys sorgt dafür, dass das so bleibt: Dein Video geht von der Kamera auf deinen eigenen Rechner und nirgendwo sonst hin.",
        "Gladys ist kostenlos und Open Source. Ein optionales Gladys-Plus-Abo ergänzt einen verschlüsselten Fernzugriff auf deine Kameras von überall, ohne Ports an deinem Router zu öffnen.",
      ],
      link: {
        label: "Reolink-Integration einrichten →",
        href: "/de/docs/integrations/external/reolink/",
      },
    },
    related: {
      title: "Weiterlesen",
      intro: "Bau dir ein komplettes, lokales Sicherheitssystem:",
      links: [
        {
          label: "DIY-Alarmanlage",
          href: "/de/diy-home-alarm-system/",
          text: "Kombiniere deine Kameras lokal mit Bewegungsmeldern und Türsensoren.",
        },
        {
          label: "Beliebige RTSP-Kamera hinzufügen",
          href: "/de/docs/integrations/camera/",
          text: "Die allgemeine Kamera-Integration für jeden RTSP- oder HTTP-Stream.",
        },
        {
          label: "Dein Zuhause mit KI steuern",
          href: "/de/ai-smart-home/",
          text: "Lass die KI ein Kamerabild prüfen und entscheiden, ob du alarmiert wirst.",
        },
        {
          label: "Funktioniert mit Gladys",
          href: "/de/works-with/",
          text: "Die anderen Marken und Protokolle, die Gladys unterstützt.",
        },
      ],
    },
    faqTitle: "Häufige Fragen",
    cta: {
      title: "Sieh dir deine Reolink-Kameras lokal an",
      text: "Gladys ist kostenlos, Open Source und läuft auf deiner eigenen Hardware. Füge deine Reolink-Kameras mit wenigen Klicks hinzu und behalte deine Videos zu Hause.",
      primary: { label: "Jetzt loslegen", href: "/de/docs/" },
      secondary: {
        label: "Reolink-Integration",
        href: "/de/docs/integrations/external/reolink/",
      },
    },
  },
  es: {
    meta: {
      title: "URL RTSP de Reolink: activar RTSP y encontrar tu stream",
      description:
        "El formato de la URL RTSP de Reolink para el stream principal y el secundario, cámaras y canales de NVR, cómo activar RTSP en los firmwares recientes, soluciones a los errores más comunes y cómo ver tus cámaras Reolink en local con Gladys.",
    },
    screenshotCaption:
      "Cámaras Reolink transmitidas en local en un panel de Gladys, junto al resto de tu casa.",
    hero: {
      title: "URL RTSP de Reolink: cómo activar RTSP y encontrar tu stream",
      subtitle:
        "El formato exacto de la URL para cámaras y NVR Reolink, el ajuste que tienes que activar primero y qué hacer cuando el stream no se abre.",
      intro: [
        "RTSP es la forma estándar de leer el vídeo en directo de una cámara desde otra aplicación: VLC, un NVR, Frigate, Blue Iris o una plataforma de domótica como Gladys Assistant. Las cámaras Reolink lo admiten, pero los firmwares recientes traen RTSP desactivado, y el formato de la URL no es evidente.",
        "Aquí tienes todo lo que necesitas: cómo activar RTSP, la URL del stream principal y del secundario, el formato para los canales de un NVR y soluciones a los problemas más comunes.",
      ],
      primaryCta: {
        label: "Integración Reolink para Gladys",
        href: "/es/docs/integrations/external/reolink/",
      },
      secondaryCta: {
        label: "Añadir cualquier cámara RTSP →",
        href: "/es/docs/integrations/camera/",
      },
    },
    problem: {
      title: "Paso 1: activa RTSP en tu cámara Reolink",
      intro:
        "En los firmwares recientes, RTSP está desactivado por defecto por motivos de seguridad. Actívalo antes de probar cualquier URL:",
      points: [
        "Abre la app Reolink o el cliente de escritorio de Reolink y selecciona tu cámara (o tu NVR).",
        "Ve a los ajustes de la cámara, luego a Red, después a Avanzado, y abre los ajustes de servidor o de puertos (los nombres exactos de los menús varían según la versión de la app).",
        "Activa RTSP y apunta el puerto RTSP: 554 por defecto.",
        "Asigna a la cámara una dirección IP fija en tu router (una reserva DHCP), para que la URL no cambie después de un reinicio.",
      ],
      outro:
        "Ya que estás en los ajustes, comprueba el usuario y la contraseña de la cámara: la URL RTSP usa la cuenta de la cámara, no tu cuenta en la nube de Reolink.",
    },
    comparison: {
      title: "Paso 2: el formato de la URL RTSP de Reolink",
      intro:
        "Sustituye USER, PASSWORD e IP por la cuenta de tu cámara y su dirección IP local:",
      cols: {
        feature: "Stream",
        gladys: "URL RTSP",
        other: "Para qué sirve",
      },
      rows: [
        {
          feature: "Stream principal (cámara)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_main",
          other: "Grabación a resolución completa",
        },
        {
          feature: "Stream secundario (cámara)",
          gladys: "rtsp://USER:PASSWORD@IP:554/Preview_01_sub",
          other: "Vista en directo, paneles, poco ancho de banda",
        },
        {
          feature: "Formato antiguo (la mayoría de los modelos)",
          gladys: "rtsp://USER:PASSWORD@IP:554/h264Preview_01_main",
          other: "El mismo stream, usado en muchas guías y apps",
        },
        {
          feature: "NVR o Home Hub, canal 2",
          gladys: "rtsp://USER:PASSWORD@NVR_IP:554/Preview_02_main",
          other: "Cámara conectada al 2.º canal del NVR",
        },
        {
          feature: "Puerto personalizado",
          gladys: "rtsp://USER:PASSWORD@IP:PORT/Preview_01_main",
          other: "Si has cambiado el puerto RTSP",
        },
      ],
      outro:
        "El número de canal es 01 para una cámara independiente. En un NVR o un Home Hub, es el número del canal al que está conectada la cámara (02, 03…). Prueba la URL en VLC (Medio → Abrir ubicación de red) antes de usarla en cualquier otro sitio.",
    },
    features: {
      title: "Paso 3: soluciona los problemas de RTSP más comunes",
      intro: "Si el stream no se abre, normalmente se debe a una de estas causas:",
      cards: [
        {
          icon: "🔒",
          title: "RTSP sigue desactivado",
          text: "Los firmwares recientes desactivan RTSP por defecto. Revisa los ajustes de servidor o de puertos, y guarda.",
        },
        {
          icon: "🔑",
          title: "Caracteres especiales en la contraseña",
          text: "Caracteres como @, :, # o / rompen la URL. Codifícalos para URL (@ se convierte en %40) o usa una contraseña sin ellos.",
        },
        {
          icon: "🎞️",
          title: "Stream principal en H.265",
          text: "Algunos reproductores no pueden decodificar H.265. Usa el stream secundario para la vista en directo, o cambia el stream principal a H.264 en los ajustes de la cámara.",
        },
        {
          icon: "🔋",
          title: "Cámaras con batería",
          text: "Los modelos con batería vuelven a dormirse: Reolink limita sus sesiones RTSP a unos 5 minutos. No están pensados para transmitir de forma continua.",
        },
        {
          icon: "🌐",
          title: "Red equivocada",
          text: "RTSP solo funciona en tu red local. Desde fuera, usa una VPN en lugar de exponer el puerto 554 a internet.",
        },
        {
          icon: "🎥",
          title: "Cámaras 4K en algunos NVR",
          text: "Reolink indica que las cámaras 4K conectadas a algunos modelos de NVR solo exponen el stream fluido (secundario) por RTSP.",
        },
      ],
    },
    how: {
      title: "Ver tus cámaras Reolink en Gladys",
      intro: "Gladys Assistant te ofrece dos formas de añadir una cámara Reolink, ambas en local:",
      points: [
        "La integración Reolink (recomendada): escanea tu red y expone las imágenes y la detección de movimiento de cada cámara, además de la batería, el foco, la sirena o las posiciones PTZ según el modelo. Sin cuenta Reolink, nada pasa por la nube.",
        "La integración de cámara genérica: pega la URL RTSP de cualquier cámara, sea Reolink o no, y muéstrala en tu panel.",
        "Después usa tus cámaras en escenas: recibe una captura en el móvil cuando se detecte movimiento, enciende el foco cuando se abra una puerta o deja que la IA describa lo que ve la cámara.",
      ],
      outro:
        "Todo se queda en tu red: Gladys lee el stream directamente desde la cámara.",
    },
    solution: {
      title: "Cámaras en local, sin suscripción obligatoria",
      paragraphs: [
        "Reolink es una de las pocas marcas de cámaras que funcionan totalmente en local, con RTSP y sin nube obligatoria. Gladys lo mantiene así: tu vídeo va de la cámara a tu propio equipo, y a ningún otro sitio.",
        "Gladys es gratuito y de código abierto. Una suscripción opcional a Gladys Plus añade acceso remoto cifrado a tus cámaras desde cualquier lugar, sin abrir puertos en tu router.",
      ],
      link: {
        label: "Configurar la integración Reolink →",
        href: "/es/docs/integrations/external/reolink/",
      },
    },
    related: {
      title: "Ir más allá",
      intro: "Monta un sistema de seguridad completo y local:",
      links: [
        {
          label: "Sistema de alarma casero",
          href: "/es/diy-home-alarm-system/",
          text: "Combina tus cámaras con sensores de movimiento y de apertura, en local.",
        },
        {
          label: "Añadir cualquier cámara RTSP",
          href: "/es/docs/integrations/camera/",
          text: "La integración de cámara genérica para cualquier stream RTSP o HTTP.",
        },
        {
          label: "Controla tu casa con IA",
          href: "/es/ai-smart-home/",
          text: "Deja que la IA mire una imagen de la cámara y decida si debe avisarte.",
        },
        {
          label: "Compatible con Gladys",
          href: "/es/works-with/",
          text: "Las demás marcas y protocolos compatibles con Gladys.",
        },
      ],
    },
    faqTitle: "Preguntas frecuentes",
    cta: {
      title: "Mira tus cámaras Reolink en local",
      text: "Gladys es gratuito, de código abierto y funciona en tu propio hardware. Añade tus cámaras Reolink en unos clics y guarda tu vídeo en casa.",
      primary: { label: "Empezar", href: "/es/docs/" },
      secondary: {
        label: "Integración Reolink",
        href: "/es/docs/integrations/external/reolink/",
      },
    },
  },
};

export const reolinkRtspFaqEn = [
  {
    question: "What is the RTSP URL of a Reolink camera?",
    answer:
      "rtsp://USER:PASSWORD@IP:554/Preview_01_main for the main stream and rtsp://USER:PASSWORD@IP:554/Preview_01_sub for the sub stream, where USER and PASSWORD are the camera's account and IP its local address. The older h264Preview_01_main path also works on most models.",
  },
  {
    question: "How do I enable RTSP on a Reolink camera?",
    answer:
      "In the Reolink app or desktop client, open the camera settings, then Network, Advanced, and the server or port settings, and switch RTSP on. Recent firmware ships with RTSP disabled by default. The default RTSP port is 554.",
  },
  {
    question: "What is the RTSP URL for a camera connected to a Reolink NVR?",
    answer:
      "Use the NVR's IP address and the channel number of the camera: rtsp://USER:PASSWORD@NVR_IP:554/Preview_02_main for the camera on channel 2, Preview_03_main for channel 3, and so on.",
  },
  {
    question: "Do Reolink battery cameras support RTSP?",
    answer:
      "Only in a limited way. Battery-powered cameras are designed to sleep, and Reolink limits their RTSP preview sessions to about 5 minutes, so they aren't suited to continuous streaming. Cameras on permanent power (PoE or plugged-in Wi-Fi models) are the right choice for 24/7 RTSP.",
  },
  {
    question: "Why doesn't my Reolink RTSP stream work in VLC?",
    answer:
      "The most common causes are RTSP still being disabled in the camera settings, special characters in the password that need to be URL-encoded, and an H.265 main stream the player can't decode. Try the sub stream first, and check that you're on the same local network as the camera.",
  },
  {
    question: "Can I view Reolink cameras without the Reolink app or cloud?",
    answer:
      "Yes. Over RTSP, any compatible app can read the stream locally. Gladys Assistant also has a free Reolink integration that talks to your cameras directly on your network, with no Reolink account, for images, motion detection, spotlight, siren and PTZ presets.",
  },
];

export const reolinkRtspFaqFr = [
  {
    question: "Quelle est l'URL RTSP d'une caméra Reolink ?",
    answer:
      "rtsp://USER:PASSWORD@IP:554/Preview_01_main pour le flux principal et rtsp://USER:PASSWORD@IP:554/Preview_01_sub pour le flux secondaire, où USER et PASSWORD sont le compte de la caméra et IP son adresse locale. L'ancien chemin h264Preview_01_main fonctionne aussi sur la plupart des modèles.",
  },
  {
    question: "Comment activer le RTSP sur une caméra Reolink ?",
    answer:
      "Dans l'application Reolink ou le client sur ordinateur, ouvrez les réglages de la caméra, puis Réseau, Avancé, et les réglages serveur ou des ports, et activez le RTSP. Les firmwares récents le livrent désactivé par défaut. Le port RTSP par défaut est 554.",
  },
  {
    question: "Quelle est l'URL RTSP d'une caméra branchée sur un NVR Reolink ?",
    answer:
      "Utilisez l'adresse IP du NVR et le numéro de voie de la caméra : rtsp://USER:PASSWORD@IP_DU_NVR:554/Preview_02_main pour la caméra sur la voie 2, Preview_03_main pour la voie 3, et ainsi de suite.",
  },
  {
    question: "Les caméras Reolink sur batterie prennent-elles en charge le RTSP ?",
    answer:
      "De façon limitée seulement. Les caméras sur batterie sont conçues pour se mettre en veille, et Reolink limite leurs sessions RTSP à environ 5 minutes : elles ne conviennent pas à un flux continu. Les caméras alimentées en permanence (PoE ou modèles Wi-Fi sur secteur) sont le bon choix pour du RTSP 24h/24.",
  },
  {
    question: "Pourquoi mon flux RTSP Reolink ne marche-t-il pas dans VLC ?",
    answer:
      "Les causes les plus fréquentes : le RTSP est encore désactivé dans les réglages de la caméra, le mot de passe contient des caractères spéciaux à encoder, ou le flux principal est en H.265 et le lecteur ne sait pas le décoder. Essayez d'abord le flux secondaire, et vérifiez que vous êtes sur le même réseau local que la caméra.",
  },
  {
    question: "Peut-on voir ses caméras Reolink sans l'application ni le cloud Reolink ?",
    answer:
      "Oui. En RTSP, n'importe quelle application compatible lit le flux en local. Gladys Assistant propose aussi une intégration Reolink gratuite qui parle directement à vos caméras sur votre réseau, sans compte Reolink, pour les images, la détection de mouvement, le projecteur, la sirène et les positions PTZ.",
  },
];

export const reolinkRtspFaqDe = [
  {
    question: "Wie lautet die RTSP-URL einer Reolink-Kamera?",
    answer:
      "rtsp://USER:PASSWORD@IP:554/Preview_01_main für den Mainstream und rtsp://USER:PASSWORD@IP:554/Preview_01_sub für den Substream, wobei USER und PASSWORD das Kamerakonto sind und IP die lokale Adresse der Kamera. Der ältere Pfad h264Preview_01_main funktioniert bei den meisten Modellen ebenfalls.",
  },
  {
    question: "Wie aktiviere ich RTSP an einer Reolink-Kamera?",
    answer:
      "Öffne in der Reolink-App oder im Desktop-Client die Kameraeinstellungen, dann Netzwerk, Erweitert und die Server- bzw. Port-Einstellungen, und schalte RTSP ein. Bei aktueller Firmware ist RTSP ab Werk deaktiviert. Der Standard-RTSP-Port ist 554.",
  },
  {
    question: "Wie lautet die RTSP-URL für eine Kamera an einem Reolink-NVR?",
    answer:
      "Nutze die IP-Adresse des NVR und die Kanalnummer der Kamera: rtsp://USER:PASSWORD@NVR_IP:554/Preview_02_main für die Kamera an Kanal 2, Preview_03_main für Kanal 3 und so weiter.",
  },
  {
    question: "Unterstützen Reolink-Akku-Kameras RTSP?",
    answer:
      "Nur eingeschränkt. Akku-Kameras sind darauf ausgelegt zu schlafen, und Reolink begrenzt ihre RTSP-Vorschau-Sitzungen auf etwa 5 Minuten. Für Dauer-Streaming eignen sie sich daher nicht. Für RTSP rund um die Uhr sind Kameras mit fester Stromversorgung (PoE oder WLAN-Modelle mit Netzteil) die richtige Wahl.",
  },
  {
    question: "Warum funktioniert mein Reolink-RTSP-Stream in VLC nicht?",
    answer:
      "Die häufigsten Ursachen: RTSP ist in den Kameraeinstellungen noch deaktiviert, das Passwort enthält Sonderzeichen, die URL-kodiert werden müssen, oder der Player kann den H.265-Mainstream nicht dekodieren. Probier zuerst den Substream und prüf, ob du im selben lokalen Netzwerk wie die Kamera bist.",
  },
  {
    question: "Kann ich Reolink-Kameras ohne Reolink-App oder Cloud ansehen?",
    answer:
      "Ja. Über RTSP kann jede kompatible App den Stream lokal abrufen. Gladys Assistant hat außerdem eine kostenlose Reolink-Integration, die direkt in deinem Netzwerk mit deinen Kameras spricht, ohne Reolink-Konto: für Bilder, Bewegungserkennung, Scheinwerfer, Sirene und PTZ-Positionen.",
  },
];

export const reolinkRtspFaqEs = [
  {
    question: "¿Cuál es la URL RTSP de una cámara Reolink?",
    answer:
      "rtsp://USER:PASSWORD@IP:554/Preview_01_main para el stream principal y rtsp://USER:PASSWORD@IP:554/Preview_01_sub para el stream secundario, donde USER y PASSWORD son la cuenta de la cámara e IP su dirección local. La ruta antigua h264Preview_01_main también funciona en la mayoría de los modelos.",
  },
  {
    question: "¿Cómo activo RTSP en una cámara Reolink?",
    answer:
      "En la app Reolink o en el cliente de escritorio, abre los ajustes de la cámara, luego Red, Avanzado y los ajustes de servidor o de puertos, y activa RTSP. Los firmwares recientes traen RTSP desactivado por defecto. El puerto RTSP por defecto es el 554.",
  },
  {
    question: "¿Cuál es la URL RTSP de una cámara conectada a un NVR Reolink?",
    answer:
      "Usa la dirección IP del NVR y el número de canal de la cámara: rtsp://USER:PASSWORD@NVR_IP:554/Preview_02_main para la cámara del canal 2, Preview_03_main para el canal 3, y así sucesivamente.",
  },
  {
    question: "¿Las cámaras Reolink con batería admiten RTSP?",
    answer:
      "Solo de forma limitada. Las cámaras con batería están diseñadas para dormir, y Reolink limita sus sesiones de vista previa RTSP a unos 5 minutos, así que no son adecuadas para transmitir de forma continua. Las cámaras con alimentación permanente (PoE o modelos Wi-Fi enchufados) son la opción correcta para RTSP 24/7.",
  },
  {
    question: "¿Por qué no funciona mi stream RTSP de Reolink en VLC?",
    answer:
      "Las causas más comunes son que RTSP sigue desactivado en los ajustes de la cámara, que la contraseña tiene caracteres especiales que hay que codificar para URL, o que el stream principal está en H.265 y el reproductor no puede decodificarlo. Prueba primero el stream secundario y comprueba que estás en la misma red local que la cámara.",
  },
  {
    question: "¿Puedo ver las cámaras Reolink sin la app ni la nube de Reolink?",
    answer:
      "Sí. Por RTSP, cualquier aplicación compatible puede leer el stream en local. Gladys Assistant también tiene una integración Reolink gratuita que se comunica directamente con tus cámaras en tu red, sin cuenta Reolink, para las imágenes, la detección de movimiento, el foco, la sirena y las posiciones PTZ.",
  },
];

export default reolinkRtspContent;
