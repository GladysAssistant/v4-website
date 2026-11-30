import React from "react";
import cx from "classnames";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Translate, { translate } from "@docusaurus/Translate";

import HorizonPage from "../components/horizon/HorizonPage";
import horizonStyles from "../components/horizon/styles.module.css";
import Icon from "../components/paymentSuccess/icons";
import styles from "../components/paymentSuccess/styles.module.css";

// Where the checkout Worker sends a customer once their trial has started.
// The page's one job is to get the trial set up: open the activation email,
// then link the Gladys installed at home to the new Gladys Plus account.

const GLADYS_PLUS_URL = "https://plus.gladysassistant.com";
const COMMUNITY_URL = "https://community.gladysassistant.com/";
// An example address only: what matters is that it's the local one.
const LOCAL_ADDRESS = "http://192.168.1.30";

// Every way the activation email goes missing that people can fix on their
// own, so that nobody has to write in for it.
function MissingEmailHelp() {
  const items = [
    {
      icon: "alert",
      id: "paymentSuccess.mail.help.spam",
      message: "Look in your spam or junk folder.",
    },
    {
      icon: "mail",
      id: "paymentSuccess.mail.help.gmail",
      message:
        "Gmail: open the Promotions and Updates tabs, or search “Gladys Plus” in All Mail.",
    },
    {
      icon: "mail",
      id: "paymentSuccess.mail.help.outlook",
      message:
        "Outlook or Hotmail: open the Other tab, next to Focused, and the Junk Email folder.",
    },
    {
      icon: "clock",
      id: "paymentSuccess.mail.help.wait",
      message:
        "Some providers hold new senders back for a few minutes: give it 10 minutes, then search your mailbox for “Gladys Plus”.",
    },
  ];
  return (
    <details className={styles.mailHelp}>
      <summary>
        <Translate id="paymentSuccess.mail.help.summary">
          Didn't get the email?
        </Translate>
      </summary>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Icon name={item.icon} size={16} className={styles.mailHelpIcon} />
            <span>{translate({ id: item.id, message: item.message })}</span>
          </li>
        ))}
        <li>
          <Icon name="key" size={16} className={styles.mailHelpIcon} />
          <span>
            <Translate id="paymentSuccess.mail.help.typo">
              A typo in your address? The email went to the one entered on the
              payment page: start your trial again with the right address.
            </Translate>{" "}
            <Link to="/plus/">
              <Translate id="paymentSuccess.mail.help.typoLink">
                Start again
              </Translate>{" "}
              →
            </Link>
          </span>
        </li>
        <li>
          <Icon name="check" size={16} className={styles.mailHelpIcon} />
          <span>
            <Translate id="paymentSuccess.mail.help.used">
              The page says the link was already used or has expired? Activation
              links don't expire with time: yours has most likely already been
              used, so your account exists. Log in on plus.gladysassistant.com,
              with “I forgot my password” if needed.
            </Translate>{" "}
            <a href={GLADYS_PLUS_URL} target="_blank" rel="noopener noreferrer">
              <Translate id="paymentSuccess.mail.help.usedLink">
                Log in
              </Translate>{" "}
              →
            </a>
          </span>
        </li>
      </ul>
    </details>
  );
}

function Where({ icon, children }) {
  return (
    <div className={styles.where}>
      <Icon name={icon} size={14} />
      <span>{children}</span>
    </div>
  );
}

// A screenshot framed as an app window, labelled with where it happens (the
// local address vs plus.gladysassistant.com), the distinction that trips
// people up the most.
function Shot({ src, alt, width, height, label, narrow }) {
  return (
    <figure className={cx(styles.shot, narrow && styles.shotNarrow)}>
      <div className={styles.shotBar} aria-hidden="true">
        <span className={styles.shotDots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.shotLabel}>{label}</span>
      </div>
      {/* opens the full-size screenshot: the wide ones get small on phones */}
      <a href={src} target="_blank" rel="noopener noreferrer">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      </a>
    </figure>
  );
}

function Step({ number, children }) {
  return (
    <li className={styles.step}>
      <div className={styles.stepNumber} aria-hidden="true">
        {number}
      </div>
      <div className={styles.stepCard}>{children}</div>
    </li>
  );
}

function Feature({ icon, title, plusOnly, children, links = [] }) {
  return (
    <div className={styles.feature}>
      <div className={styles.featureHead}>
        <span className={styles.featureIcon}>
          <Icon name={icon} size={18} />
        </span>
        <h3 className={styles.featureTitle}>{title}</h3>
        {plusOnly && (
          <span className={styles.featureBadge}>
            <Translate id="paymentSuccess.features.badgePlus">
              Plus plan
            </Translate>
          </span>
        )}
      </div>
      <p className={styles.featureText}>{children}</p>
      {links.length > 0 && (
        <div className={styles.featureLinks}>
          {links.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label} →
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function PaymentSuccessContent() {
  const { i18n } = useDocusaurusContext();
  const language = i18n.currentLocale;
  // The app screenshots only exist in French and English.
  const shotLang = language === "fr" ? "fr" : "en";
  const shotDir = useBaseUrl(`img/payment-success/${shotLang}`);
  const shot = (name) => `${shotDir}/${name}.webp`;
  const phoneSrc = useBaseUrl(`img/home/horizon/phone-${shotLang}-585.webp`);
  const founderPhoto = useBaseUrl("/img/pierre-gilles.jpg");

  const homeNetwork = translate({
    id: "paymentSuccess.where.home",
    message: "Your Gladys, on your home network",
  });
  const phoneAlt = translate({
    id: "paymentSuccess.phoneAlt",
    message: "The Gladys dashboard on a phone, through Gladys Plus",
  });

  return (
    <main className={styles.main}>
      <div className={cx("container", styles.container)}>
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <span className={styles.badge}>
              <Icon name="check" size={14} />
              <Translate id="paymentSuccess.hero.badge">
                Trial activated
              </Translate>
            </span>
            <h1 className={styles.heroTitle}>
              <Translate id="paymentSuccess.hero.title">
                Your Gladys Plus trial has started 🎉
              </Translate>
            </h1>
            <p className={styles.heroSubtitle}>
              <Translate id="paymentSuccess.hero.subtitle">
                30 days free, no credit card. Five short steps, about 5 minutes,
                and your home is reachable from anywhere, end-to-end encrypted.
              </Translate>
            </p>

            <div className={styles.mailCard}>
              <span className={styles.mailIcon}>
                <Icon name="mail" size={22} />
              </span>
              <div>
                <p className={styles.mailTitle}>
                  <Translate id="paymentSuccess.hero.mail.title">
                    First, check your inbox
                  </Translate>
                </p>
                <p className={styles.mailText}>
                  <Translate id="paymentSuccess.hero.mail.text">
                    An email with your activation link is on its way to the
                    address you entered on the payment page. It usually arrives
                    within a couple of minutes.
                  </Translate>
                </p>
                <MissingEmailHelp />
              </div>
            </div>

            <div className={styles.heroActions}>
              <a
                href="#steps"
                className="button button--primary button--lg"
                data-track="payment_success_see_steps"
              >
                <Translate id="paymentSuccess.hero.cta.steps">
                  See the 5 steps
                </Translate>
                <Icon name="arrowDown" size={18} className={styles.btnIcon} />
              </a>
              <Link
                to="/docs/plus/connect-gladys-plus/"
                className={styles.textLink}
                data-track="payment_success_hero_tutorial"
              >
                <Translate id="paymentSuccess.hero.cta.tutorial">
                  Detailed tutorial
                </Translate>{" "}
                →
              </Link>
            </div>
          </div>

          <div className={styles.heroPhone}>
            <div className={horizonStyles.phoneFrame}>
              <img
                src={phoneSrc}
                alt={phoneAlt}
                width="585"
                height="1266"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* NOT INSTALLED YET */}
        <aside className={styles.notice}>
          <span className={styles.noticeIcon}>
            <Icon name="home" size={20} />
          </span>
          <div className={styles.noticeBody}>
            <p className={styles.noticeTitle}>
              <Translate id="paymentSuccess.install.title">
                Gladys isn't installed at home yet?
              </Translate>
            </p>
            <p className={styles.noticeText}>
              <Translate id="paymentSuccess.install.text">
                Start there: Gladys runs on a Raspberry Pi, a mini PC or a NAS
                with Docker. Your 30-day trial leaves you plenty of time.
              </Translate>
            </p>
          </div>
          <Link
            to="/docs/"
            className={styles.noticeLink}
            data-track="payment_success_install_guide"
          >
            <Translate id="paymentSuccess.install.link">
              Installation guide
            </Translate>{" "}
            →
          </Link>
        </aside>

        {/* STEPS */}
        <section id="steps" className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Translate id="paymentSuccess.steps.title">
              Set up Gladys Plus in 5 steps
            </Translate>
          </h2>
          <p className={styles.sectionSubtitle}>
            <Translate id="paymentSuccess.steps.subtitle">
              Keep this page open, it walks you through to the end.
            </Translate>
          </p>

          <ol className={styles.steps}>
            <Step number="1">
              <Where icon="mail">
                <Translate id="paymentSuccess.step1.where">
                  Your inbox, then plus.gladysassistant.com
                </Translate>
              </Where>
              <h3 className={styles.stepTitle}>
                <Translate id="paymentSuccess.step1.title">
                  Create your Gladys Plus account
                </Translate>
              </h3>
              <div className={styles.stepSplit}>
                <div>
                  <p>
                    <Translate id="paymentSuccess.step1.text1">
                      Click the activation link in the email. On
                      plus.gladysassistant.com, enter your name and a password
                      of at least 8 characters: Gladys Plus then generates your
                      encryption keys.
                    </Translate>
                  </p>
                  <p>
                    <Translate id="paymentSuccess.step1.text2">
                      Log in, then turn on two-factor authentication (2FA) by
                      scanning the QR code with an authenticator app such as
                      Google Authenticator, Authy or 1Password. It is required
                      to connect your Gladys.
                    </Translate>
                  </p>
                  <p className={styles.note}>
                    <Translate id="paymentSuccess.step1.note">
                      The site then shows “One last step!”: that's expected,
                      nothing is broken. All that's left is to link the Gladys
                      installed at your home.
                    </Translate>
                  </p>
                  <Link
                    to="/docs/plus/two-factor-authentication/"
                    className={styles.textLink}
                  >
                    <Translate id="paymentSuccess.step1.help">
                      Trouble with 2FA?
                    </Translate>{" "}
                    →
                  </Link>
                </div>
                <div className={styles.checklist} aria-hidden="true">
                  <div className={styles.checklistBar}>
                    plus.gladysassistant.com
                  </div>
                  <ul>
                    <li>
                      <span className={styles.checklistIcon}>
                        <Icon name="mail" size={16} />
                      </span>
                      <Translate id="paymentSuccess.step1.list.link">
                        Activation link
                      </Translate>
                    </li>
                    <li>
                      <span className={styles.checklistIcon}>
                        <Icon name="key" size={16} />
                      </span>
                      <Translate id="paymentSuccess.step1.list.password">
                        Name and password
                      </Translate>
                    </li>
                    <li>
                      <span className={styles.checklistIcon}>
                        <Icon name="smartphone" size={16} />
                      </span>
                      <Translate id="paymentSuccess.step1.list.twoFactor">
                        2FA with your phone
                      </Translate>
                    </li>
                    <li className={styles.checklistNext}>
                      <span className={styles.checklistIcon}>
                        <Icon name="arrowRight" size={16} />
                      </span>
                      <Translate id="paymentSuccess.step1.list.next">
                        “One last step!”
                      </Translate>
                    </li>
                  </ul>
                </div>
              </div>
            </Step>

            <Step number="2">
              <Where icon="home">{homeNetwork}</Where>
              <h3 className={styles.stepTitle}>
                <Translate id="paymentSuccess.step2.title">
                  Open Gladys at home
                </Translate>
              </h3>
              <p>
                <Translate
                  id="paymentSuccess.step2.text"
                  values={{ address: <code>{LOCAL_ADDRESS}</code> }}
                >
                  {
                    "From your home network, open your Gladys at its usual address, for example {address}. Go to Settings, open the Gladys Plus tab (1), then click “I already have an account” (2)."
                  }
                </Translate>
              </p>
              <Shot
                src={shot("settings")}
                width="1200"
                height="440"
                label={`${LOCAL_ADDRESS} · Gladys`}
                alt={translate({
                  id: "paymentSuccess.step2.alt",
                  message:
                    "Gladys settings, Gladys Plus tab, with the “I already have an account” button highlighted",
                })}
              />
            </Step>

            <Step number="3">
              <Where icon="home">{homeNetwork}</Where>
              <h3 className={styles.stepTitle}>
                <Translate id="paymentSuccess.step3.title">
                  Log in with your Gladys Plus account
                </Translate>
              </h3>
              <div className={styles.stepSplit}>
                <div>
                  <p>
                    <Translate id="paymentSuccess.step3.text">
                      Enter the email and password of your Gladys Plus account,
                      the same as on plus.gladysassistant.com, then the 6-digit
                      code from your 2FA app.
                    </Translate>
                  </p>
                  <div className={styles.callout}>
                    <Icon name="key" size={18} className={styles.calloutIcon} />
                    <p>
                      <Translate id="paymentSuccess.step3.callout">
                        Gladys then shows your backup key. Keep it somewhere
                        safe outside Gladys, in a password manager for example:
                        you need it to restore your encrypted backups.
                      </Translate>
                    </p>
                  </div>
                </div>
                <Shot
                  narrow
                  src={shot("login")}
                  width="624"
                  height="390"
                  label={`${LOCAL_ADDRESS} · Gladys`}
                  alt={translate({
                    id: "paymentSuccess.step3.alt",
                    message: "The Gladys Plus login form in Gladys settings",
                  })}
                />
              </div>
            </Step>

            <Step number="4">
              <Where icon="home">{homeNetwork}</Where>
              <h3 className={styles.stepTitle}>
                <Translate id="paymentSuccess.step4.title">
                  Authorize your user
                </Translate>
              </h3>
              <p>
                <Translate id="paymentSuccess.step4.text">
                  Still in Settings, open the Users tab. On your user, in the
                  “Remote access · Gladys Plus” section, turn on the
                  “Authorized” switch.
                </Translate>
              </p>
              <Shot
                src={shot("authorize")}
                width="2382"
                height="690"
                label={`${LOCAL_ADDRESS} · Gladys`}
                alt={translate({
                  id: "paymentSuccess.step4.alt",
                  message:
                    "Settings, Users tab: the “Authorized” switch of the Remote access · Gladys Plus section is highlighted",
                })}
              />
              <p className={styles.why}>
                <Icon name="shield" size={16} className={styles.whyIcon} />
                <span>
                  <Translate id="paymentSuccess.step4.why">
                    Why this step? Gladys Plus is end-to-end encrypted. By
                    approving your keys here, at home, you make sure nobody, not
                    even the Gladys Plus servers, can reach your Gladys without
                    your consent.
                  </Translate>
                </span>
              </p>
            </Step>

            <Step number="5">
              <div className={styles.finalStep}>
                <div>
                  <Where icon="globe">
                    <Translate id="paymentSuccess.step5.where">
                      plus.gladysassistant.com, from anywhere
                    </Translate>
                  </Where>
                  <h3 className={styles.stepTitle}>
                    <Translate id="paymentSuccess.step5.title">
                      Your home, from anywhere
                    </Translate>
                  </h3>
                  <p>
                    <Translate id="paymentSuccess.step5.text">
                      Back on plus.gladysassistant.com, click “I connected my
                      instance, try again” and choose your Gladys user. That's
                      it: your dashboard is now available from anywhere.
                    </Translate>
                  </p>
                  <p className={styles.tip}>
                    <Icon
                      name="smartphone"
                      size={16}
                      className={styles.tipIcon}
                    />
                    <span>
                      <Translate id="paymentSuccess.step5.tip">
                        On your phone, add plus.gladysassistant.com to your home
                        screen and Gladys opens like an app.
                      </Translate>{" "}
                      <Link to="/docs/installation/phone/">
                        <Translate id="paymentSuccess.step5.tipLink">
                          Install Gladys on your phone
                        </Translate>{" "}
                        →
                      </Link>
                    </span>
                  </p>
                  <a
                    href={GLADYS_PLUS_URL}
                    className="button button--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="payment_success_open_gladys_plus"
                  >
                    <Translate id="paymentSuccess.step5.cta">
                      Open Gladys Plus
                    </Translate>
                    <Icon
                      name="external"
                      size={16}
                      className={styles.btnIcon}
                    />
                  </a>
                </div>
                <div className={styles.finalPhone}>
                  <div className={horizonStyles.phoneFrame}>
                    <img
                      src={phoneSrc}
                      alt={phoneAlt}
                      width="585"
                      height="1266"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </Step>
          </ol>
        </section>

        {/* TRIAL */}
        <section className={styles.trial} aria-labelledby="trial-title">
          <h2 id="trial-title" className={styles.trialTitle}>
            <Translate id="paymentSuccess.trial.title">
              How your trial works
            </Translate>
          </h2>
          <ul className={styles.trialList}>
            <li>
              <span className={styles.trialIcon}>
                <Icon name="clock" size={18} />
              </span>
              <Translate id="paymentSuccess.trial.item1">
                30 days to try every feature of your plan.
              </Translate>
            </li>
            <li>
              <span className={styles.trialIcon}>
                <Icon name="card" size={18} />
              </span>
              <Translate id="paymentSuccess.trial.item2">
                Gladys shows how many days are left. To keep going, click “Add a
                payment method”.
              </Translate>
            </li>
            <li>
              <span className={styles.trialIcon}>
                <Icon name="pause" size={18} />
              </span>
              <Translate id="paymentSuccess.trial.item3">
                No card at the end of the trial? Your subscription is simply
                paused, nothing is charged.
              </Translate>
            </li>
          </ul>
        </section>

        {/* FEATURES */}
        <section className={styles.section} aria-labelledby="features-title">
          <h2 id="features-title" className={styles.sectionTitle}>
            <Translate id="paymentSuccess.features.title">
              Make the most of your trial
            </Translate>
          </h2>
          <p className={styles.sectionSubtitle}>
            <Translate id="paymentSuccess.features.subtitle">
              A few ideas once your Gladys is connected.
            </Translate>
          </p>
          <div className={styles.features}>
            <Feature
              icon="mic"
              title="Google Home & Alexa"
              links={[
                {
                  to: "/docs/integrations/google-home/",
                  label: translate({
                    id: "paymentSuccess.features.voice.linkGoogle",
                    message: "Google Home guide",
                  }),
                },
                {
                  to: "/docs/integrations/alexa/",
                  label: translate({
                    id: "paymentSuccess.features.voice.linkAlexa",
                    message: "Alexa guide",
                  }),
                },
              ]}
            >
              <Translate id="paymentSuccess.features.voice.text">
                Control your lights, shutters and scenes by voice.
              </Translate>
            </Feature>
            <Feature
              icon="bell"
              title={translate({
                id: "paymentSuccess.features.offline.title",
                message: "Offline alert",
              })}
            >
              <Translate id="paymentSuccess.features.offline.text">
                An email when your Gladys stays unreachable, and another one
                when it's back. On by default.
              </Translate>
            </Feature>
            <Feature
              icon="database"
              plusOnly
              title={translate({
                id: "paymentSuccess.features.backups.title",
                message: "Nightly backups",
              })}
            >
              <Translate id="paymentSuccess.features.backups.text">
                Your Gladys is backed up every night, encrypted, with nothing to
                set up.
              </Translate>
            </Feature>
            <Feature
              icon="video"
              plusOnly
              title={translate({
                id: "paymentSuccess.features.camera.title",
                message: "Cameras",
              })}
              links={[
                {
                  to: "/docs/integrations/camera/",
                  label: translate({
                    id: "paymentSuccess.features.camera.link",
                    message: "Camera guide",
                  }),
                },
              ]}
            >
              <Translate id="paymentSuccess.features.camera.text">
                Watch your cameras live, from anywhere.
              </Translate>
            </Feature>
            <Feature
              icon="cpu"
              plusOnly
              title={translate({
                id: "paymentSuccess.features.ai.title",
                message: "Open-weight AI",
              })}
              links={[
                {
                  to: "/docs/integrations/openai/",
                  label: translate({
                    id: "paymentSuccess.features.ai.link",
                    message: "AI guide",
                  }),
                },
              ]}
            >
              <Translate id="paymentSuccess.features.ai.text">
                Talk to your home in plain language, with open-weight AI models
                hosted in France.
              </Translate>
            </Feature>
            <Feature
              icon="link"
              plusOnly
              title={translate({
                id: "paymentSuccess.features.mcp.title",
                message: "MCP server",
              })}
              links={[
                {
                  to: "/docs/integrations/mcp/",
                  label: translate({
                    id: "paymentSuccess.features.mcp.link",
                    message: "MCP guide",
                  }),
                },
              ]}
            >
              <Translate id="paymentSuccess.features.mcp.text">
                Connect your favorite AI assistant to your smart home.
              </Translate>
            </Feature>
            {language === "fr" && (
              <Feature
                icon="zap"
                plusOnly
                title="Enedis"
                links={[
                  {
                    to: "/docs/integrations/enedis/",
                    label: translate({
                      id: "paymentSuccess.features.enedis.link",
                      message: "Enedis guide",
                    }),
                  },
                ]}
              >
                <Translate id="paymentSuccess.features.enedis.text">
                  Track your Linky electricity consumption in Gladys.
                </Translate>
              </Feature>
            )}
          </div>
        </section>

        {/* HELP */}
        <section className={styles.section} aria-labelledby="help-title">
          <h2 id="help-title" className={styles.sectionTitle}>
            <Translate id="paymentSuccess.help.title">
              Stuck on a step?
            </Translate>
          </h2>
          <div className={styles.help}>
            <Link
              to="/docs/plus/connect-gladys-plus/"
              className={styles.helpCard}
              data-track="payment_success_help_tutorial"
            >
              <span className={styles.helpIcon}>
                <Icon name="book" size={20} />
              </span>
              <span className={styles.helpTitle}>
                <Translate id="paymentSuccess.help.tutorial.title">
                  Step-by-step tutorial
                </Translate>
              </span>
              <span className={styles.helpText}>
                <Translate id="paymentSuccess.help.tutorial.text">
                  Every step in detail, with screenshots and troubleshooting.
                </Translate>
              </span>
            </Link>
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.helpCard}
              data-track="payment_success_help_forum"
            >
              <span className={styles.helpIcon}>
                <Icon name="message" size={20} />
              </span>
              <span className={styles.helpTitle}>
                <Translate id="paymentSuccess.help.forum.title">
                  Community forum
                </Translate>
              </span>
              <span className={styles.helpText}>
                <Translate id="paymentSuccess.help.forum.text">
                  Ask the Gladys community: someone has probably had the same
                  question.
                </Translate>
              </span>
            </a>
            <Link
              to="/docs/plus/two-factor-authentication/"
              className={styles.helpCard}
              data-track="payment_success_help_2fa"
            >
              <span className={styles.helpIcon}>
                <Icon name="smartphone" size={20} />
              </span>
              <span className={styles.helpTitle}>
                <Translate id="paymentSuccess.help.twoFactor.title">
                  2FA troubleshooting
                </Translate>
              </span>
              <span className={styles.helpText}>
                <Translate id="paymentSuccess.help.twoFactor.text">
                  Code refused, new phone, lost app: how to get back into your
                  account.
                </Translate>
              </span>
            </Link>
          </div>

          <div className={styles.founder}>
            <img
              className={styles.founderPhoto}
              src={founderPhoto}
              alt="Pierre-Gilles Leymarie"
              width="72"
              height="72"
              loading="lazy"
            />
            <div>
              <p className={styles.founderTitle}>
                <Translate id="paymentSuccess.founder.title">
                  Thank you for trying Gladys Plus!
                </Translate>
              </p>
              <p className={styles.founderText}>
                <Translate id="paymentSuccess.founder.text">
                  I created Gladys Assistant in 2013 and build Gladys Plus
                  myself: it's what keeps this independent open-source project
                  going, with no investors and no ads. Enjoy your trial!
                </Translate>
              </p>
              <p className={styles.founderSignature}>
                Pierre-Gilles Leymarie ·{" "}
                <Translate id="paymentSuccess.founder.role">
                  founder of Gladys Assistant
                </Translate>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function PaymentSuccess() {
  return (
    <HorizonPage
      title={translate({
        id: "paymentSuccess.meta.title",
        message: "Your Gladys Plus trial has started",
      })}
      description={translate({
        id: "paymentSuccess.meta.description",
        message:
          "Set up Gladys Plus in 5 steps: activate your account, connect the Gladys installed at your home and reach your home from anywhere.",
      })}
    >
      <Head>
        {/* Post-checkout page: nothing to index. */}
        <meta name="robots" content="noindex, follow" />
      </Head>
      <PaymentSuccessContent />
    </HorizonPage>
  );
}

export default PaymentSuccess;
