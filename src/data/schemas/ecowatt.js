import { getGuidePageSchema } from "../structuredData";
import ecowattContent, { ecowattFaqEn, ecowattFaqFr } from "../ecowattData";

export function getEcowattPageSchema(lang) {
  return getGuidePageSchema(lang, {
    path: "/ecowatt/",
    content: ecowattContent,
    faqEn: ecowattFaqEn,
    faqFr: ecowattFaqFr,
    about: [
      { "@type": "Thing", name: "Ecowatt" },
      { "@type": "Organization", name: "RTE" },
      { "@type": "SoftwareApplication", name: "Gladys Assistant" },
    ],
  });
}
