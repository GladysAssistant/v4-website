import React from "react";
import HorizonPage from "./horizon/HorizonPage";
import GladysScreenshot from "./horizon/GladysScreenshot";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";

import JsonLd from "./seo/JsonLd";
import AmazonProducts from "./AmazonProducts";

import styles from "../pages/comparison.module.css";

// Shared layout for problem-led "use-case" SEO pages (energy savings, DIY alarm,
// presence simulation, …). Each page provides a locale-keyed `content` object
// with the same shape, its FAQ list, and the JSON-LD schema for the page. This
// keeps the individual page files tiny and the pages visually consistent.

// Reuses the homepage hero dashboard screenshot (localized, responsive).

// A feature card becomes a link when the page gives it an `href` (the "works
// with" page points each brand to its integration doc).
function Card({ icon, title, text, href }) {
  const body = (
    <>
      {icon && (
        <span className={styles.cardIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      <div className={styles.cardTitle}>
        {title}
        {href ? " →" : null}
      </div>
      <p>{text}</p>
    </>
  );
  if (href) {
    return (
      <Link to={href} className={styles.card}>
        {body}
      </Link>
    );
  }
  return <div className={styles.card}>{body}</div>;
}

// Optional practical sections a page can add after "How it works": a title,
// then an intro, a table ({ columns, rows: [[...cells]] }, first cell of each
// row as its header), a bullet list and an outro, each optional.
function GuideSection({ section }) {
  const titleId = `${section.id}-title`;
  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.sectionTitle}>
        {section.title}
      </h2>
      {section.intro && <p className={styles.blockIntro}>{section.intro}</p>}
      {section.table && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                {section.table.columns.map((col, i) => (
                  <th key={i} scope="col" className={i === 1 && section.table.highlightFirst ? styles.gladysCol : undefined}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, i) => (
                <tr key={i}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1).map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.points && (
        <ul className={styles.bulletList}>
          {section.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}
      {section.outro && <p className={styles.blockOutro}>{section.outro}</p>}
    </section>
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

// `productsPage`, when given, is the key of the page in
// src/data/landingProducts.js: its hardware is shown after "How it works".
// `afterHero`, when given, is shown between the hero and the screenshot (a
// live widget, for instance).
export default function UseCasePage({
  content,
  faq,
  schemaData,
  lang,
  productsPage,
  afterHero,
}) {
  return (
    <HorizonPage title={content.meta.title} description={content.meta.description}>
      <JsonLd data={schemaData} />
      <main className={styles.main}>
        <div className={`container ${styles.container}`}>
          {/* HERO */}
          <header className={styles.hero}>
            <h1 className={styles.heroTitle}>{content.hero.title}</h1>
            <p className={styles.heroSubtitle}>{content.hero.subtitle}</p>
            <div className={styles.intro}>
              {content.hero.intro.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.ctaButtons}>
              <Link
                className="button button--primary button--lg"
                to={content.hero.primaryCta.href}
              >
                {content.hero.primaryCta.label}
              </Link>
              <Link
                className="button button--secondary button--lg"
                to={content.hero.secondaryCta.href}
              >
                {content.hero.secondaryCta.label}
              </Link>
            </div>
          </header>

          {afterHero}

          {/* SCREENSHOT */}
          <GladysScreenshot lang={lang} caption={content.screenshotCaption} />

          {/* THE PROBLEM */}
          <section className={styles.section} aria-labelledby="problem-title">
            <h2 id="problem-title" className={styles.sectionTitle}>
              {content.problem.title}
            </h2>
            <p className={styles.blockIntro}>{content.problem.intro}</p>
            <ul className={styles.bulletList}>
              {content.problem.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <p className={styles.blockOutro}>{content.problem.outro}</p>
          </section>

          {/* OPTIONAL COMPARISON TABLE (only pages that define it) */}
          {content.comparison && (
            <section className={styles.section} aria-labelledby="comparison-title">
              <h2 id="comparison-title" className={styles.sectionTitle}>
                {content.comparison.title}
              </h2>
              {content.comparison.intro && (
                <p className={styles.blockIntro}>{content.comparison.intro}</p>
              )}
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">{content.comparison.cols.feature}</th>
                      <th scope="col" className={styles.gladysCol}>
                        {content.comparison.cols.gladys}
                      </th>
                      <th scope="col">{content.comparison.cols.other}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {content.comparison.rows.map((row, i) => (
                      <tr key={i}>
                        <th scope="row">{row.feature}</th>
                        <td>{row.gladys}</td>
                        <td>{row.other}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {content.comparison.outro && (
                <p className={styles.blockOutro}>{content.comparison.outro}</p>
              )}
            </section>
          )}

          {/* FEATURES */}
          <section className={styles.section} aria-labelledby="features-title">
            <h2 id="features-title" className={styles.sectionTitle}>
              {content.features.title}
            </h2>
            <p className={styles.blockIntro}>{content.features.intro}</p>
            <div className={styles.cardGrid}>
              {content.features.cards.map((card, i) => (
                <Card key={i} {...card} />
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className={styles.section} aria-labelledby="how-title">
            <h2 id="how-title" className={styles.sectionTitle}>
              {content.how.title}
            </h2>
            <p className={styles.blockIntro}>{content.how.intro}</p>
            <ul className={styles.bulletList}>
              {content.how.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <p className={styles.blockOutro}>{content.how.outro}</p>
          </section>

          {/* OPTIONAL PRACTICAL SECTIONS (only pages that define them) */}
          {content.guides &&
            content.guides.map((section) => (
              <GuideSection key={section.id} section={section} />
            ))}

          {/* HARDWARE TO BUY (only pages listed in landingProducts.js) */}
          {productsPage && <AmazonProducts page={productsPage} lang={lang} />}

          {/* SOLUTION / GLADYS ANGLE */}
          <section className={styles.section} aria-labelledby="solution-title">
            <h2 id="solution-title" className={styles.sectionTitle}>
              {content.solution.title}
            </h2>
            <div className={styles.whyNotBoth}>
              {content.solution.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p className={styles.compareLink}>
                <Link to={content.solution.link.href}>
                  {content.solution.link.label}
                </Link>
              </p>
            </div>
          </section>

          {/* RELATED / INTERNAL MESH */}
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
                <p className={styles.faqAnswer}>
                  {item.answer}
                  {item.link ? (
                    <>
                      {" "}
                      <Link to={item.link.href}>{item.link.label}</Link>
                    </>
                  ) : null}
                </p>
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
    </HorizonPage>
  );
}
