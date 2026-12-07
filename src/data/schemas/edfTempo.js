import {
  SITE_URL,
  toFaqPage,
  getOrganizationNode,
  getWebSiteNode,
  getOgImageUrl,
} from "../structuredData";
import { edfTempoFaqEn, edfTempoFaqFr } from "../edfTempoData";

export function getEdfTempoPageSchema(lang) {
  const prefix = lang === "fr" ? "/fr" : "";
  const pageUrl = `${SITE_URL}${prefix}/edf-tempo/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebSiteNode(lang),
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline:
          lang === "fr"
            ? "Couleur Tempo demain et aujourd'hui (EDF)"
            : "EDF Tempo colour today and tomorrow",
        description:
          lang === "fr"
            ? "La couleur EDF Tempo du jour et de demain en direct, les jours restants, le calendrier de la saison, et comment automatiser Tempo chez soi avec Gladys."
            : "The live EDF Tempo colour for today and tomorrow, the days left this season, the season calendar, and how to automate Tempo at home with Gladys.",
        image: getOgImageUrl(pageUrl, lang),
        url: pageUrl,
        inLanguage: lang === "fr" ? "fr" : "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: {
          "@type": "Person",
          name: "Pierre-Gilles Leymarie",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: [
          { "@type": "Thing", name: "EDF Tempo" },
          { "@type": "Thing", name: "Tempo colour of the day" },
          { "@type": "Thing", name: "Tempo calendar" },
          { "@type": "SoftwareApplication", name: "Gladys Assistant" },
        ],
      },
      toFaqPage(lang === "fr" ? edfTempoFaqFr : edfTempoFaqEn, pageUrl),
    ],
  };
}
