// The live text of the EDF Tempo page (/edf-tempo/ and /fr/edf-tempo/): its
// <title>, its meta description and the sentence under its heading, written
// from today's and tomorrow's colours and from the season's counts.
//
// Shared by the Worker (worker/index.js), which writes this text into the HTML
// it serves, and by the page (src/pages/edf-tempo.js), which writes the same
// text once it has fetched the colours in the browser. Google reads both the
// HTML as served and the page as rendered: they say the same thing.
//
// Why: the French Tempo queries ("couleur tempo demain", "tempo edf couleur du
// jour", "tempo demain"...) brought about 20,000 impressions in three months
// at position 10, with a CTR of 0.2%. The results above ours put the colour of
// the day in their title; ours could only say "en direct".
//
// Plain JavaScript without dependencies: the Worker bundles it as it is.

// Today's and tomorrow's colours, as the widget of the page reads them:
// {"today":"red","tomorrow":"white"}, anything else than blue/white/red
// meaning "not published yet".
export const TEMPO_COLORS_URL = "https://edf-tempo-api.gladysassistant.workers.dev/";

// The counts of the current season (1 September to 31 August), published by
// api-couleur-tempo.fr from the RTE data: days used and left of each colour,
// today included in the days used.
export const TEMPO_STATS_URL = "https://www.api-couleur-tempo.fr/api/stats";

// Every day of a season so far, tomorrow included once published:
// [{"dateJour":"2026-12-07","codeJour":3}, ...], codeJour 1 blue, 2 white,
// 3 red, 0 not published yet.
export const tempoSeasonUrl = (season) =>
  `https://www.api-couleur-tempo.fr/api/joursTempo?periode=${encodeURIComponent(season)}`;

// What Docusaurus appends to the title of every page.
const TITLE_SUFFIX = " | Gladys Assistant";

const COLORS = ["blue", "white", "red"];

export const normalizeTempoColor = (c) => (COLORS.includes(c) ? c : "unknown");

const EMOJI = { blue: "🔵", white: "⚪", red: "🔴" };

const STRINGS = {
  fr: {
    locale: "fr-FR",
    names: { blue: "bleu", white: "blanc", red: "rouge" },
    titleTomorrow: (day, c, name) =>
      `Couleur Tempo demain (${day}) : ${EMOJI[c]} ${name.toUpperCase()}`,
    titleToday: (day, c, name) =>
      `Couleur Tempo du jour (${day}) : ${EMOJI[c]} ${name.toUpperCase()}, demain à 10h30`,
    today: (day, name) => `Aujourd'hui, ${day} : jour Tempo ${name}.`,
    tomorrow: (day, name) => `Demain, ${day} : jour ${name}.`,
    tomorrowUnknown: "Demain : couleur publiée par RTE vers 10h30.",
    left: (season, red, redTotal, white, whiteTotal) =>
      `Saison ${season} : il reste ${red} jour${red > 1 ? "s" : ""} rouge${red > 1 ? "s" : ""} sur ${redTotal} et ${white} jour${white > 1 ? "s" : ""} blanc${white > 1 ? "s" : ""} sur ${whiteTotal}.`,
    tail: "Couleur EDF Tempo en direct, calendrier et jours restants.",
  },
  en: {
    locale: "en-GB",
    names: { blue: "blue", white: "white", red: "red" },
    titleTomorrow: (day, c, name) =>
      `EDF Tempo colour tomorrow (${day}): ${EMOJI[c]} ${name.toUpperCase()}`,
    titleToday: (day, c, name) =>
      `EDF Tempo colour today (${day}): ${EMOJI[c]} ${name.toUpperCase()}`,
    today: (day, name) => `Today, ${day}: Tempo ${name} day.`,
    tomorrow: (day, name) => `Tomorrow, ${day}: ${name} day.`,
    tomorrowUnknown: "Tomorrow: colour published by RTE around 10:30am (Paris time).",
    left: (season, red, redTotal, white, whiteTotal) =>
      `${season} season: ${red} red day${red === 1 ? "" : "s"} left out of ${redTotal}, and ${white} white day${white === 1 ? "" : "s"} out of ${whiteTotal}.`,
    tail: "The live EDF Tempo colour, the season calendar and the days left.",
  },
};

// Today's date in France, as a Date at noon UTC that formats as that day in
// any time zone. The Worker runs in UTC, the browser anywhere.
export function parisDay(now = new Date(), offsetDays = 0) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return new Date(Date.UTC(get("year"), get("month") - 1, get("day") + offsetDays, 12));
}

// "2026-12-07"
export const isoDay = (date) => date.toISOString().slice(0, 10);

const longDay = (lang, date) =>
  new Intl.DateTimeFormat(STRINGS[lang].locale, {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);

// "mardi 8 déc." / "Tue 8 Dec"
const shortDay = (lang, date) =>
  new Intl.DateTimeFormat(STRINGS[lang].locale, {
    timeZone: "UTC",
    weekday: lang === "fr" ? "long" : "short",
    day: "numeric",
    month: "short",
  })
    .format(date)
    .replace(",", "");

// The season counts, or null when they don't add up.
export function seasonCounts(stats) {
  if (!stats || typeof stats.periode !== "string") return null;
  const n = (k) => (Number.isInteger(stats[k]) && stats[k] >= 0 ? stats[k] : NaN);
  const counts = {
    season: stats.periode,
    blue: { used: n("joursBleusConsommes"), left: n("joursBleusRestants") },
    white: { used: n("joursBlancsConsommes"), left: n("joursBlancsRestants") },
    red: { used: n("joursRougesConsommes"), left: n("joursRougesRestants") },
  };
  for (const c of COLORS) {
    if (Number.isNaN(counts[c].used) || Number.isNaN(counts[c].left)) return null;
    counts[c].total = counts[c].used + counts[c].left;
  }
  return counts;
}

/**
 * The live title, meta description and summary sentence of the page, or null
 * when today's colour is unknown (the page then keeps its static text).
 *
 * The title carries the suffix Docusaurus adds to every page title.
 */
export function tempoLiveText(lang, { today, tomorrow, stats }, now = new Date()) {
  const s = STRINGS[lang] || STRINGS.en;
  const todayColor = normalizeTempoColor(today);
  if (todayColor === "unknown") return null;
  const tomorrowColor = normalizeTempoColor(tomorrow);
  const todayDate = parisDay(now);
  const tomorrowDate = parisDay(now, 1);

  const title =
    (tomorrowColor !== "unknown"
      ? s.titleTomorrow(shortDay(lang, tomorrowDate), tomorrowColor, s.names[tomorrowColor])
      : s.titleToday(shortDay(lang, todayDate), todayColor, s.names[todayColor])) + TITLE_SUFFIX;

  const sentences = [s.today(longDay(lang, todayDate), s.names[todayColor])];
  sentences.push(
    tomorrowColor !== "unknown"
      ? s.tomorrow(longDay(lang, tomorrowDate), s.names[tomorrowColor])
      : s.tomorrowUnknown
  );
  const counts = seasonCounts(stats);
  if (counts) {
    sentences.push(
      s.left(counts.season, counts.red.left, counts.red.total, counts.white.left, counts.white.total)
    );
  }
  const summary = sentences.join(" ");

  return { title, summary, description: `${summary} ${s.tail}` };
}
