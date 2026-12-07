import React, { useEffect, useState } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

import UseCasePage from "../components/UseCasePage";
import { getEcowattPageSchema } from "../data/schemas/ecowatt";
import ecowattContent, {
  ecowattFaqEn,
  ecowattFaqFr,
  ECOWATT_DATASET_URL,
} from "../data/ecowattData";

import styles from "./comparison.module.css";
import t from "./ecowatt.module.css";

const COLOR_CLASS = { 1: t.green, 2: t.orange, 3: t.red };

const getJson = (query) =>
  fetch(`${ECOWATT_DATASET_URL}?${query}`).then((r) => {
    if (!r.ok) throw new Error(`ODRÉ answered ${r.status}`);
    return r.json();
  });

// The latest day of RTE's Ecowatt open data, and the count of orange or red
// days since the current signal started (1 September 2022). Hidden when ODRÉ
// doesn't answer: the page says the same in its text.
function EcowattStatus({ strings }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let alive = true;
    Promise.all([
      getJson("order_by=date%20desc&limit=1&select=date,couleur_du_jour"),
      getJson("where=couleur_du_jour%3E1&limit=0"),
      getJson("limit=0"),
    ])
      .then(([latest, alerts, all]) => {
        if (!alive) return;
        const day = latest.results && latest.results[0];
        if (!day || !Number.isInteger(alerts.total_count)) {
          setState({ status: "error" });
          return;
        }
        setState({
          status: "ok",
          date: day.date,
          color: day.couleur_du_jour,
          alerts: alerts.total_count,
          days: all.total_count,
        });
      })
      .catch(() => alive && setState({ status: "error" }));
    return () => {
      alive = false;
    };
  }, []);

  if (state.status === "error") return null;
  const loading = state.status === "loading";
  const date = loading
    ? strings.loading
    : new Intl.DateTimeFormat(strings.locale, {
        timeZone: "UTC",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(`${state.date}T12:00:00Z`));

  return (
    <section className={styles.section} aria-labelledby="status-title">
      <h2 id="status-title" className={styles.sectionTitle}>
        {strings.title}
      </h2>
      <div className={t.statusGrid} aria-live="polite">
        <div className={`${t.statusCard} ${loading ? "" : COLOR_CLASS[state.color] || ""}`}>
          <div className={t.statusLabel}>{strings.latest}</div>
          <div className={t.statusValue}>
            {loading ? strings.loading : strings.colors[state.color] || "—"}
          </div>
          <div className={t.statusSub}>{date}</div>
        </div>
        <div className={t.statusCard}>
          <div className={t.statusLabel}>{strings.alerts}</div>
          <div className={t.statusValue}>{loading ? "…" : state.alerts}</div>
          <div className={t.statusSub}>{loading ? "" : strings.outOf(state.days)}</div>
        </div>
      </div>
      <p className={t.note}>{strings.note}</p>
      <p className={t.source}>{strings.source}</p>
    </section>
  );
}

export default function EcowattPage() {
  const { i18n } = useDocusaurusContext();
  const lang = i18n.currentLocale === "fr" ? "fr" : "en";
  const content = ecowattContent[lang];
  const faq = lang === "fr" ? ecowattFaqFr : ecowattFaqEn;

  return (
    <UseCasePage
      productsPage="ecowatt"
      content={content}
      faq={faq}
      schemaData={getEcowattPageSchema(lang)}
      lang={lang}
      afterHero={<EcowattStatus strings={content.status} />}
    />
  );
}
