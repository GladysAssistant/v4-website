import React, { useEffect, useState } from "react";
import HorizonPage from "../components/horizon/HorizonPage";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

import JsonLd from "../components/seo/JsonLd";
import AmazonProducts from "../components/AmazonProducts";
import { getEdfTempoPageSchema } from "../data/schemas/edfTempo";
import edfTempoContent, { edfTempoFaqEn, edfTempoFaqFr } from "../data/edfTempoData";
import {
  TEMPO_COLORS_URL,
  TEMPO_STATS_URL,
  tempoSeasonUrl,
  normalizeTempoColor,
  tempoLiveText,
  seasonCounts,
  parisDay,
  isoDay,
} from "../../worker/edfTempo";

import styles from "./comparison.module.css";
import t from "./edfTempo.module.css";

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const getJson = (url) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error(`${url} answered ${r.status}`);
    return r.json();
  });

// Today's and tomorrow's colours, then the season's counts and calendar. Each
// part fails on its own: the widget doesn't wait for api-couleur-tempo.fr.
// The colours keep the time they were fetched at, so the live text always
// gives them the dates they were published for, even if a later render
// happens after midnight in Paris.
function useTempoData() {
  const [colors, setColors] = useState({ status: "loading" });
  const [stats, setStats] = useState(null);
  const [days, setDays] = useState(null);

  useEffect(() => {
    let alive = true;
    getJson(TEMPO_COLORS_URL)
      .then(
        (d) =>
          alive &&
          setColors({ status: "ok", today: d.today, tomorrow: d.tomorrow, fetchedAt: new Date() })
      )
      .catch(() => alive && setColors({ status: "error" }));
    getJson(TEMPO_STATS_URL)
      .then((d) => {
        if (!alive || !seasonCounts(d)) return;
        setStats(d);
        return getJson(tempoSeasonUrl(d.periode)).then(
          (list) => alive && Array.isArray(list) && setDays(list)
        );
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return { colors, stats, days };
}

function DayCard({ label, colorKey, name, hint, loading }) {
  return (
    <div
      className={`${t.dayCard} ${t[colorKey]} ${loading ? t.skeleton : ""}`}
      aria-live="polite"
    >
      <span className={t.dot} aria-hidden="true" />
      <span className={t.dayLabel}>{label}</span>
      <span className={t.dayColorName}>{name}</span>
      {hint ? <span className={t.dayHint}>{hint}</span> : null}
    </div>
  );
}

function TempoWidget({ strings, state }) {
  if (state.status === "error") {
    return <div className={t.error}>{strings.error}</div>;
  }

  const loading = state.status === "loading";
  const todayKey = loading ? "unknown" : normalizeTempoColor(state.today);
  const tomorrowKey = loading ? "unknown" : normalizeTempoColor(state.tomorrow);

  const todayName = loading ? strings.loading : strings.colors[todayKey].name;
  const todayHint = loading ? "" : strings.colors[todayKey].hint;

  const tomorrowName = loading
    ? strings.loading
    : strings.colors[tomorrowKey].name;
  const tomorrowHint = loading
    ? ""
    : tomorrowKey === "unknown"
    ? strings.tomorrowUnknownHint
    : strings.colors[tomorrowKey].hint;

  return (
    <>
      <div className={t.widget}>
        <DayCard
          label={strings.todayLabel}
          colorKey={todayKey}
          name={todayName}
          hint={todayHint}
          loading={loading}
        />
        <DayCard
          label={strings.tomorrowLabel}
          colorKey={tomorrowKey}
          name={tomorrowName}
          hint={tomorrowHint}
          loading={loading}
        />
      </div>
      {!loading && (
        <div className={t.liveRow}>
          <span className={t.liveDot} aria-hidden="true" />
          {strings.live}
        </div>
      )}
      <p className={t.source}>{strings.source}</p>
    </>
  );
}

const CODE_TO_COLOR = { 1: "blue", 2: "white", 3: "red" };

// Days left of each colour this season, as bars.
function SeasonCounter({ strings, counts }) {
  return (
    <div className={t.counterGrid}>
      {["red", "white", "blue"].map((c) => {
        const { used, left, total } = counts[c];
        return (
          <div key={c} className={t.counterCard}>
            <div className={t.counterHead}>
              <span className={`${t.legendSwatch} ${SWATCH_CLASS[c]}`} aria-hidden="true" />
              <span className={t.legendName}>{strings.colorDays[c]}</span>
            </div>
            <div className={t.counterLeft}>
              {left}
              <span className={t.counterTotal}> / {total}</span>
            </div>
            <div className={t.counterLabel}>{strings.left}</div>
            <div
              className={t.counterBar}
              role="img"
              aria-label={strings.usedOf(used, total)}
            >
              <span
                className={`${t.counterFill} ${t[`fill_${c}`]}`}
                style={{ width: `${total ? Math.round((100 * used) / total) : 0}%` }}
              />
            </div>
            <div className={t.counterUsed}>{strings.usedOf(used, total)}</div>
          </div>
        );
      })}
    </div>
  );
}

// The season from 1 September to 31 August, one small month per block,
// weeks starting on Monday.
function SeasonCalendar({ strings, season, days, lang }) {
  const startYear = Number(season.slice(0, 4));
  if (!startYear) return null;
  const byDay = {};
  days.forEach((d) => {
    if (d && typeof d.dateJour === "string") byDay[d.dateJour] = CODE_TO_COLOR[d.codeJour];
  });
  const todayIso = isoDay(parisDay());
  const monthName = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });

  const months = [];
  for (let i = 0; i < 12; i += 1) {
    const first = new Date(Date.UTC(startYear, 8 + i, 1, 12));
    const year = first.getUTCFullYear();
    const month = first.getUTCMonth();
    const length = new Date(Date.UTC(year, month + 1, 0, 12)).getUTCDate();
    const blanks = (first.getUTCDay() + 6) % 7;
    const cells = [];
    for (let b = 0; b < blanks; b += 1) cells.push(<span key={`b${b}`} />);
    for (let d = 1; d <= length; d += 1) {
      const iso = isoDay(new Date(Date.UTC(year, month, d, 12)));
      const color = byDay[iso];
      const label = strings.dayLabel(d, color ? strings.colorNames[color] : strings.notYet);
      cells.push(
        <span
          key={iso}
          className={`${t.calDay} ${color ? t[`cal_${color}`] : ""} ${
            iso === todayIso ? t.calToday : ""
          }`}
          title={label}
          aria-label={label}
        >
          {d}
        </span>
      );
    }
    months.push(
      <div key={i} className={t.calMonth}>
        <div className={t.calMonthName}>{monthName.format(first)}</div>
        <div className={t.calGrid}>
          {strings.weekdays.map((w, k) => (
            <span key={`w${k}`} className={t.calWeekday} aria-hidden="true">
              {w}
            </span>
          ))}
          {cells}
        </div>
      </div>
    );
  }
  return <div className={t.calMonths}>{months}</div>;
}

function SeasonSection({ strings, stats, days, lang }) {
  const counts = seasonCounts(stats);
  return (
    <>
      <section className={styles.section} aria-labelledby="left-title">
        <h2 id="left-title" className={styles.sectionTitle}>
          {strings.leftTitle}
        </h2>
        <p className={styles.blockIntro}>
          {counts ? strings.leftIntro(counts.season) : strings.leftIntroStatic}
        </p>
        {counts ? <SeasonCounter strings={strings} counts={counts} /> : null}
      </section>
      <section className={styles.section} aria-labelledby="calendar-title">
        <h2 id="calendar-title" className={styles.sectionTitle}>
          {counts ? strings.calendarTitle(counts.season) : strings.calendarTitleStatic}
        </h2>
        <p className={styles.blockIntro}>{strings.calendarIntro}</p>
        {counts && days ? (
          <SeasonCalendar strings={strings} season={counts.season} days={days} lang={lang} />
        ) : null}
        <p className={t.source}>{strings.source}</p>
      </section>
    </>
  );
}

function LinkCard({ label, href, text }) {
  return (
    <Link to={href} className={styles.card}>
      <div className={styles.cardTitle}>{label} →</div>
      <p>{text}</p>
    </Link>
  );
}

const SWATCH_CLASS = {
  blue: t.legendSwatchBlue,
  white: t.legendSwatchWhite,
  red: t.legendSwatchRed,
};

function TempoPage({ content, faq, lang }) {
  const { colors, stats, days } = useTempoData();
  // Only once both the colours and the season counts are in: the sentence the
  // Worker served already has the days left, and a slow or failed request to
  // api-couleur-tempo.fr must not replace it with a shorter one.
  const live =
    colors.status === "ok" && stats
      ? tempoLiveText(
          lang,
          { today: colors.today, tomorrow: colors.tomorrow, stats },
          colors.fetchedAt
        )
      : null;
  // The Worker writes the live sentence into the served HTML (worker/index.js).
  // The first render asks for the static sentence of the build, not for the
  // Worker's: React doesn't patch the inner HTML of this element while it
  // hydrates (suppressHydrationWarning only silences the development warning),
  // so the served sentence stays until `live` is ready and replaces it with
  // the same text. If `live` never comes, the served HTML is left as it is.
  const subtitle = escapeHtml(live ? live.summary : content.hero.subtitle);

  return (
    <main className={styles.main}>
      {live ? (
        <Head>
          <title>{live.title}</title>
          <meta name="description" content={live.description} />
        </Head>
      ) : null}
      <div className={`container ${styles.container}`}>
        {/* HERO + LIVE WIDGET */}
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>{content.hero.title}</h1>
          {/* A div, not a p: the minified HTML drops the optional </p>, and
              the Worker needs the end tag to replace the content. */}
          <div
            className={styles.heroSubtitle}
            data-tempo-summary=""
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: subtitle }}
          />
        </header>
        <TempoWidget strings={content.widget} state={colors} />

        {/* DAYS LEFT + SEASON CALENDAR */}
        <SeasonSection strings={content.season} stats={stats} days={days} lang={lang} />

        {/* WHAT IS TEMPO */}
        <section className={styles.section} aria-labelledby="whatis-title">
          <h2 id="whatis-title" className={styles.sectionTitle}>
            {content.whatIs.title}
          </h2>
          <div className={styles.intro}>
            {content.whatIs.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* THE THREE COLOURS */}
        <section className={styles.section} aria-labelledby="colors-title">
          <h2 id="colors-title" className={styles.sectionTitle}>
            {content.colorsLegend.title}
          </h2>
          <p className={styles.blockIntro}>{content.colorsLegend.intro}</p>
          <div className={t.legendGrid}>
            {content.colorsLegend.cards.map((card) => (
              <div key={card.key} className={t.legendCard}>
                <div className={t.legendHead}>
                  <span
                    className={`${t.legendSwatch} ${SWATCH_CLASS[card.key]}`}
                    aria-hidden="true"
                  />
                  <span className={t.legendName}>{card.name}</span>
                </div>
                <div className={t.legendDays}>{card.days}</div>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RED DAYS */}
        <section className={styles.section} aria-labelledby="reddays-title">
          <h2 id="reddays-title" className={styles.sectionTitle}>
            {content.redDays.title}
          </h2>
          <p className={styles.blockIntro}>{content.redDays.intro}</p>
          <ul className={styles.bulletList}>
            {content.redDays.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
          <p className={styles.blockOutro}>{content.redDays.outro}</p>
        </section>

        {/* AUTOMATE WITH GLADYS */}
        <section className={styles.section} aria-labelledby="gladys-title">
          <h2 id="gladys-title" className={styles.sectionTitle}>
            {content.gladys.title}
          </h2>
          <div className={styles.whyNotBoth}>
            {content.gladys.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className={styles.compareLink}>
              {content.gladys.links.map((link, i) => (
                <React.Fragment key={i}>
                  <Link to={link.href}>{link.label}</Link>
                  {i < content.gladys.links.length - 1 ? (
                    <span aria-hidden="true">{"  ·  "}</span>
                  ) : null}
                </React.Fragment>
              ))}
            </p>
          </div>
        </section>

        {/* RELATED / MESH */}
        <AmazonProducts page="edf-tempo" lang={lang} />

        <section className={styles.section} aria-labelledby="related-title">
          <h2 id="related-title" className={styles.sectionTitle}>
            {content.related.title}
          </h2>
          <p className={styles.blockIntro}>{content.related.intro}</p>
          <div className={styles.cardGrid}>
            {content.related.links.map((link, i) => (
              <LinkCard key={i} {...link} />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.sectionTitle}>
            {content.faqTitle}
          </h2>
          {faq.map((item, i) => (
            <div key={i} className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>{item.question}</h3>
              <p className={styles.faqAnswer}>{item.answer}</p>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title" className={styles.ctaTitle}>
            {content.cta.title}
          </h2>
          <p className={styles.ctaText}>{content.cta.text}</p>
          <div className={styles.ctaButtons}>
            <Link
              className="button button--primary button--lg"
              to={content.cta.primary.href}
            >
              {content.cta.primary.label}
            </Link>
            <Link
              className="button button--secondary button--lg"
              to={content.cta.secondary.href}
            >
              {content.cta.secondary.label}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function EdfTempoPage() {
  const { i18n } = useDocusaurusContext();
  const lang = i18n.currentLocale === "fr" ? "fr" : "en";
  const content = edfTempoContent[lang];
  const faq = lang === "fr" ? edfTempoFaqFr : edfTempoFaqEn;

  return (
    <HorizonPage title={content.meta.title} description={content.meta.description}>
      <JsonLd data={getEdfTempoPageSchema(lang)} />
      <TempoPage content={content} faq={faq} lang={lang} />
    </HorizonPage>
  );
}
