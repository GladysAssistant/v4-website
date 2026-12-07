import React, { useState } from "react";
import cx from "classnames";
import Translate, { translate } from "@docusaurus/Translate";
import styles from "./styles.module.css";

const Check = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.featureCheck}
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

import {
  getCheckoutUrl,
  handleCheckoutClick,
  RECOMMENDED_PERIOD,
} from "./checkout";
import useRegion from "./useRegion";
import { PRICES, formatPrice } from "./pricing";

function yearlySavings(monthlyPrice, yearlyPrice, currency) {
  return formatPrice(monthlyPrice * 12 - yearlyPrice, currency);
}

function PriceLine({ period, monthlyPrice, yearlyPrice, currency }) {
  const display =
    period === "yearly"
      ? formatPrice(yearlyPrice / 12, currency)
      : formatPrice(monthlyPrice, currency);
  const savings = yearlySavings(monthlyPrice, yearlyPrice, currency);

  return (
    <>
      <div className={styles.pricingPriceLine}>
        <span className={styles.pricingPrice}>{display}</span>
        <span className={styles.pricingPeriod}>
          <Translate id="gladysPlusPage.v2.perMonthShort">/ month</Translate>
        </span>
      </div>
      <div className={styles.pricingBilling}>
        {period === "yearly" ? (
          <>
            <Translate
              id="gladysPlusPage.v2.billingYearlyAmount"
              values={{ amount: formatPrice(yearlyPrice, currency) }}
            >
              {"{amount} billed yearly"}
            </Translate>
            <div className={styles.pricingSavings}>
              <Translate
                id="gladysPlusPage.v2.billingYearlySavings"
                values={{ amount: savings }}
              >
                {"You save {amount}/year"}
              </Translate>
            </div>
          </>
        ) : (
          <Translate id="gladysPlusPage.v2.billingMonthly">
            No commitment · cancel anytime
          </Translate>
        )}
      </div>
    </>
  );
}

function Plan({
  language,
  period,
  planKey,
  name,
  tagline,
  monthlyPrice,
  yearlyPrice,
  currency,
  features,
  highlighted,
  badgeLabel,
}) {
  const checkoutHref = getCheckoutUrl(language, planKey, period);

  return (
    <div
      className={cx(styles.pricingCard, {
        [styles.pricingCardHighlighted]: highlighted,
        [styles.pricingCardLite]: !highlighted,
      })}
    >
      {highlighted && badgeLabel && (
        <div className={styles.pricingBadge}>{badgeLabel}</div>
      )}
      <div className={styles.pricingHeader}>
        <div className={styles.pricingPlanName}>{name}</div>
        {tagline && <div className={styles.pricingTagline}>{tagline}</div>}
        <PriceLine
          period={period}
          monthlyPrice={monthlyPrice}
          yearlyPrice={yearlyPrice}
          currency={currency}
        />
      </div>

      <ul className={styles.pricingFeatures}>
        {features.map((feature, i) => (
          <li key={i}>
            <Check />
            {typeof feature === "string" ? (
              <span>{feature}</span>
            ) : (
              <span>
                {feature.label}
                {feature.isNew && (
                  <span className={styles.featureNewBadge}>
                    <Translate id="gladysPlusPage.v2.feature.newBadge">
                      New
                    </Translate>
                  </span>
                )}
              </span>
            )}
          </li>
        ))}
      </ul>

      <a
        href={checkoutHref}
        onClick={handleCheckoutClick}
        className={cx(
          "button",
          highlighted ? "button--primary" : "button--secondary",
          styles.pricingCta,
        )}
        data-track={`plus_click_subscribe_${planKey}_${period}`}
      >
        <Translate id="gladysPlusPage.v2.startTrialCta">
          Start 1-month free trial
        </Translate>
      </a>
      <div className={styles.pricingNoCc}>
        <Translate id="gladysPlusPage.v2.noCreditCard">
          No credit card required
        </Translate>
      </div>
    </div>
  );
}

function PricingTable({ language }) {
  const [period, setPeriod] = useState(RECOMMENDED_PERIOD);
  const region = useRegion();
  const prices = PRICES[region];
  const { currency } = prices;

  const monthlyLabel = translate({
    id: "gladysPlusPage.v2.toggleMonthly",
    message: "Monthly",
  });
  const yearlyLabel = translate({
    id: "gladysPlusPage.v2.toggleYearly",
    message: "Yearly",
  });
  const saveLabel = translate({
    id: "gladysPlusPage.v2.toggleSave",
    message: "2 months free",
  });

  // ---- Lite features (image: remote, voice, open API, MCP)
  const liteFeatures = [
    translate({
      id: "gladysPlusPage.v2.feature.remote",
      message: "End-to-end encrypted remote access",
    }),
    {
      label: translate({
        id: "gladysPlusPage.v2.feature.offlineAlert",
        message: "Email alert when your Gladys goes offline",
      }),
      isNew: true,
    },
    translate({
      id: "gladysPlusPage.v2.feature.voice",
      message: "Google Home & Amazon Alexa",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.api",
      message: "Open REST API",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.mcp",
      message: "MCP server (Model Context Protocol)",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.family",
      message: "Accounts for the whole family, at no extra cost",
    }),
  ];

  // ---- Plus features (everything in Lite + extras)
  const plusFeatures = [
    translate({
      id: "gladysPlusPage.v2.plus.includesLite",
      message: "Everything in Lite, plus:",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.backups",
      message: "Daily encrypted backups (E2E)",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.camera",
      message: "Remote camera streaming",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.ai",
      message: "Open-Weight AI models",
    }),
    translate({
      id: "gladysPlusPage.v2.feature.enedis",
      message: "Enedis integration (electricity usage, France)",
    }),
  ];

  return (
    <div className={styles.pricingWrapper} id="pricing">
      <div className={styles.toggleWrapper}>
        <div className={styles.toggleLabel}>
          <Translate id="gladysPlusPage.v2.toggleLabel">
            Choose your billing:
          </Translate>
        </div>
        <div
          className={styles.toggle}
          role="tablist"
          aria-label="Billing period"
        >
          <button
            type="button"
            role="tab"
            aria-selected={period === "monthly"}
            className={cx(styles.toggleBtn, {
              [styles.toggleBtnActive]: period === "monthly",
            })}
            onClick={() => setPeriod("monthly")}
            data-track="plus_toggle_monthly"
          >
            {monthlyLabel}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={period === "yearly"}
            className={cx(styles.toggleBtn, {
              [styles.toggleBtnActive]: period === "yearly",
            })}
            onClick={() => setPeriod("yearly")}
            data-track="plus_toggle_yearly"
          >
            {yearlyLabel}
            <span className={styles.toggleSaveBadge}>{saveLabel}</span>
          </button>
        </div>
      </div>

      <div className={styles.pricingGrid}>
        <Plan
          language={language}
          period={period}
          planKey="lite"
          name="Lite"
          tagline={translate({
            id: "gladysPlusPage.v2.lite.tagline",
            message: "Your home from anywhere, without opening a single port",
          })}
          monthlyPrice={prices.lite.monthly}
          yearlyPrice={prices.lite.yearly}
          currency={currency}
          features={liteFeatures}
        />
        <Plan
          language={language}
          period={period}
          planKey="plus"
          name="Plus"
          tagline={translate({
            id: "gladysPlusPage.v2.plus.tagline",
            message: "Never lose your setup, plus cameras and AI",
          })}
          monthlyPrice={prices.plus.monthly}
          yearlyPrice={prices.plus.yearly}
          currency={currency}
          features={plusFeatures}
          highlighted
          badgeLabel={translate({
            id: "gladysPlusPage.v2.plus.badge",
            message: "Most popular",
          })}
        />
      </div>

      <div className={styles.pricingFootnote}>
        <Translate id="gladysPlusPage.v2.guarantee">
          ✓ 1 month free trial (no credit card) · ✓ Satisfied or refunded · ✓ No
          commitment
        </Translate>
      </div>
    </div>
  );
}

export default PricingTable;
