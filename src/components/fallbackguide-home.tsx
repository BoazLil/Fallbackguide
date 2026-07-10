"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

import styles from "./fallbackguide-home.module.css";

type Persona = {
  alt: string;
  body: string;
  image: string;
  title: string;
};

const personas: Persona[] = [
  {
    alt: "Homesteader repairing a water filter at an off-grid homestead",
    body: "Harvest, herd, and repair help that never depends on the grid.",
    image: "/generated/fallbackguide-homestead-hero.jpg",
    title: "Homesteaders",
  },
  {
    alt: "Off-gridders with solar panel and antenna on a mountain ridge",
    body: "Solar, water, and power answers with zero bars of signal.",
    image: "/generated/fallbackguide-alpine-support.jpg",
    title: "Off-gridders",
  },
  {
    alt: "Prepper gear laid out by lantern light",
    body: "A calm second opinion for outages, storms, and the plans you hope to never run.",
    image: "/generated/fallbackguide-field-kit-still-life.jpg",
    title: "Preppers",
  },
  {
    alt: "Field team reviewing a map and tablet at a truck in a storm",
    body: "Shared, dependable guidance for crews working well past coverage.",
    image: "/generated/fallbackguide-roadside-mutual-aid.jpg",
    title: "Field teams",
  },
  {
    alt: "Family at a table during a storm power outage",
    body: "Simple answers your whole household can reach when the lights go out.",
    image: "/generated/fallbackguide-family-systems.jpg",
    title: "Everyday-ready families",
  },
];

const simulation = [
  {
    answer:
      "Use the gravity filter first. If you still need redundancy, boil for one minute and store in clean containers.",
    question: "How do I purify water if the storm takes out power tonight?",
  },
  {
    answer:
      "Cached map says the nearest marked shelter is 1.2 km north. Bring lights, warm layers, and keep everyone together.",
    question: "Where is the nearest shelter if cell service is gone?",
  },
  {
    answer:
      "Shift to low-power mode now. Your current battery plus the backup pack should cover radios, light, and check-ins through morning.",
    question: "How long will my batteries last if I only run essentials?",
  },
] as const;

const applyPath = "/apply";

export function FallbackGuideHome() {
  const [signal, setSignal] = useState(100);
  const [email, setEmail] = useState("");
  const step = signal > 66 ? 0 : signal > 33 ? 1 : 2;

  const current = useMemo(() => simulation[step], [step]);
  const networkState = signal > 66 ? "Online" : signal > 33 ? "Degraded" : "Offline";
  const sourceLabel = signal > 33 ? "Cached guides + local model" : "Local model only";

  function handleAccessSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();

    if (email.trim()) {
      params.set("email", email.trim());
    }

    window.location.href = params.toString() ? `${applyPath}?${params.toString()}` : applyPath;
  }

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link className={styles.brand} href="/">
            <span className={styles.brandMark}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 6c-1.8-1.3-4.2-1.6-6.5-1.2C4.7 4.9 4 5.6 4 6.5v10.2c0 1 .9 1.7 1.9 1.5 2-.4 4.2-.2 6.1 1 1.9-1.2 4.1-1.4 6.1-1 1 .2 1.9-.5 1.9-1.5V6.5c0-.9-.7-1.6-1.5-1.7C16.2 4.4 13.8 4.7 12 6Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span>
              <span className={styles.brandName}>FallbackGuide</span>
              <span className={styles.brandTag}>Offline Survival AI</span>
            </span>
          </Link>

          <nav className={styles.headerLinks}>
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#who">Who it&apos;s for</a>
            <Link className={styles.primaryButton} href={applyPath}>
              Join early access
            </Link>
          </nav>
        </header>

        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>Offline survival AI</div>
            <h1 className={styles.heroTitle}>The guide that still works when the signal doesn&apos;t.</h1>
            <p className={styles.heroLead}>
              FallbackGuide keeps practical answers, maps, and decision support available on your own
              device for outages, storms, field work, homesteads, and low-signal days you can&apos;t
              afford to improvise through.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href={applyPath}>
                Get early access
              </Link>
              <a className={styles.secondaryButton} href="#how">
                See the offline demo
              </a>
            </div>
            <div className={styles.heroMeta}>
              <span>No cloud dependency</span>
              <span>Private on-device answers</span>
              <span>Made for real outages</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <span className={styles.bubble}>
              <span className={styles.bubbleDot} />
              No signal needed
            </span>

            <div className={styles.phone}>
              <div className={styles.phoneScreen}>
                <div className={styles.phoneTop}>
                  <span>6:42</span>
                  <span className={styles.phoneStatus}>
                    <b>Offline</b>
                    <span className={styles.phoneBar}>
                      <span />
                      <span />
                      <span />
                      <span />
                    </span>
                  </span>
                </div>

                <div className={styles.phoneHero}>
                  <span className={styles.phonePill}>On-device survival guide</span>
                  <h3>Practical help when bars hit zero.</h3>
                  <p>
                    Ask about water, power, shelter, routes, radios, first aid, or the next thing
                    breaking in the dark.
                  </p>
                </div>

                <div className={styles.phoneCards}>
                  <div className={styles.phoneCard}>
                    <span className={styles.phoneIcon}>W</span>
                    <span>
                      <span className={styles.phoneCardLabel}>Water &amp; sanitation</span>
                      <span className={styles.phoneCardMeta}>filters, boil rules, storage</span>
                    </span>
                  </div>
                  <div className={styles.phoneCard}>
                    <span className={styles.phoneIcon}>P</span>
                    <span>
                      <span className={styles.phoneCardLabel}>Power &amp; batteries</span>
                      <span className={styles.phoneCardMeta}>runtime, charging, fallback plans</span>
                    </span>
                  </div>
                  <div className={styles.phoneCard}>
                    <span className={styles.phoneIcon}>A</span>
                    <span>
                      <span className={styles.phoneCardLabel}>Offline answers</span>
                      <span className={styles.phoneCardMeta}>plain language, step-by-step</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.phoneLandscape} aria-hidden="true">
              <svg viewBox="0 0 1280 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
                <defs>
                  <linearGradient id="fg-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FBF2E8" />
                    <stop offset="1" stopColor="#FBE7D6" />
                  </linearGradient>
                </defs>
                <rect width="1280" height="300" fill="url(#fg-sky)" />
                <circle cx="640" cy="150" r="120" fill="#FCEEDF" />
                <path d="M0 150 Q200 100 420 138 T900 120 T1280 150 V300 H0 Z" fill="#F7D2B0" />
                <path d="M0 190 Q260 140 520 178 T1040 168 T1280 196 V300 H0 Z" fill="#EFA877" />
                <g fill="#E58B54">
                  <path d="M250 176l14 26h-28z M250 190l16 30h-32z" />
                  <path d="M980 168l13 24h-26z M980 181l15 28h-30z" />
                  <path d="M1080 174l12 22h-24z M1080 186l14 26h-28z" />
                </g>
                <g>
                  <rect x="588" y="176" width="64" height="42" rx="2" fill="#C8410F" />
                  <path d="M582 178l38-24 38 24z" fill="#A8340B" />
                  <rect x="600" y="192" width="14" height="14" fill="#FBE7C0" />
                  <rect x="626" y="192" width="14" height="14" fill="#FBE7C0" />
                </g>
                <path d="M0 250 Q280 200 560 236 T1120 224 T1280 258 V300 H0 Z" fill="#D9752F" />
                <path
                  d="M640 218 C600 238 720 250 660 272 C620 286 700 296 660 300"
                  stroke="#F3D9B4"
                  strokeWidth="14"
                  fill="none"
                  strokeLinecap="round"
                  opacity=".85"
                />
                <path d="M0 285 Q320 250 640 278 T1280 288 V300 H0 Z" fill="#C05C1E" />
              </svg>
            </div>
          </div>
        </section>

        <section className={styles.featureGrid} id="features">
          <article className={styles.featureCard}>
            <span className={styles.phoneIcon}>Ø</span>
            <h3>Works offline</h3>
            <p>Every answer, map, and checklist runs without service because the model already lives on your device.</p>
          </article>
          <article className={styles.featureCard}>
            <span className={styles.phoneIcon}>P</span>
            <h3>On-device and private</h3>
            <p>Nothing you ask needs to leave your phone, which means your situation stays with you.</p>
          </article>
          <article className={styles.featureCard}>
            <span className={styles.phoneIcon}>?</span>
            <h3>Plain-language guidance</h3>
            <p>Clear, do-this-now answers for outages, storms, water, power, first aid, and field decisions.</p>
          </article>
        </section>
      </div>

      <section className={styles.sectionDark} id="how">
        <div className={styles.shell}>
          <div>
            <div className={styles.eyebrow}>See it work offline</div>
            <h2>
              Ask a question.
              <br />
              Cut the signal.
              <br />
              Watch it keep going.
            </h2>
            <p>
              This is the product promise in one interaction: degrade the network and the guidance meter
              stays intact because the answers are coming from the assistant already on your device.
            </p>
            <ul className={styles.darkList}>
              <li>
                <span className={styles.check}>✓</span>
                Answers served from the local model
              </li>
              <li>
                <span className={styles.check}>✓</span>
                Cached maps, guides, and field manuals
              </li>
              <li>
                <span className={styles.check}>✓</span>
                Same assistant on phone and desktop
              </li>
            </ul>
          </div>

          <div className={styles.simCard}>
            <div className={styles.simHeader}>
              <h3>FallbackGuide simulation</h3>
              <span>{networkState}</span>
            </div>

            <div className={styles.simMessages}>
              <div className={styles.simBubbleUser}>{current.question}</div>
              <div className={styles.simBubbleGuide}>{current.answer}</div>
            </div>

            <div className={styles.simStatusBar}>
              <div className={styles.simLabels}>
                <span>Drag to cut the signal</span>
                <span>{signal}%</span>
              </div>
              <input
                aria-label="Signal strength"
                className={styles.simMeter}
                max="100"
                min="0"
                onChange={(event) => setSignal(Number(event.currentTarget.value))}
                type="range"
                value={signal}
              />
              <div className={styles.simFoot}>
                <span>Guidance source</span>
                <span>{sourceLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionLight} id="who">
        <div className={styles.shell}>
          <div className={styles.sectionIntro}>
            <div className={styles.eyebrow}>Who it&apos;s for</div>
            <h2>Made for the way you already live</h2>
            <p>Whoever you are, it meets you where the grid can&apos;t.</p>
          </div>

          <div className={styles.personaGrid}>
            {personas.map((persona) => (
              <article className={styles.personaCard} key={persona.title}>
                <div className={styles.personaImage}>
                  <Image alt={persona.alt} height={800} src={persona.image} width={1200} />
                </div>
                <div className={styles.personaBody}>
                  <h3>{persona.title}</h3>
                  <p>{persona.body}</p>
                </div>
              </article>
            ))}

            <Link className={styles.personaCta} href="#access">
              <span className={styles.phoneIcon}>→</span>
              <strong>…and that&apos;s you, too.</strong>
              <p>Whoever relies on staying ready, get early access and carry it in your pocket.</p>
              <span>Join early access →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} id="access">
        <svg className={styles.ctaWaves} viewBox="0 0 1280 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 120 Q300 70 640 108 T1280 120 V220 H0 Z" fill="#C8410F" />
          <path d="M0 165 Q320 120 640 158 T1280 172 V220 H0 Z" fill="#B23A0D" />
        </svg>

        <div className={styles.shell}>
          <h2>
            Get on the list before
            <br />
            the next outage does.
          </h2>
          <p>
            Join early access and we&apos;ll route you to the full intake so we can send the right download
            path when your platform opens.
          </p>

          <form className={styles.ctaForm} onSubmit={handleAccessSubmit}>
            <input
              className={styles.ctaInput}
              onChange={(event) => setEmail(event.currentTarget.value)}
              placeholder="you@email.com"
              type="email"
              value={email}
            />
            <button className={styles.ctaButton} type="submit">
              Join early access
            </button>
          </form>
          <div className={styles.ctaNote}>No noise. Just the release and the right install path.</div>
        </div>
      </section>

      <div className={styles.shell}>
        <footer className={styles.footer}>
          <span className={styles.brand}>
            <span className={styles.brandMark}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 6c-1.8-1.3-4.2-1.6-6.5-1.2C4.7 4.9 4 5.6 4 6.5v10.2c0 1 .9 1.7 1.9 1.5 2-.4 4.2-.2 6.1 1 1.9-1.2 4.1-1.4 6.1-1 1 .2 1.9-.5 1.9-1.5V6.5c0-.9-.7-1.6-1.5-1.7C16.2 4.4 13.8 4.7 12 6Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span>
              <span className={styles.brandName}>FallbackGuide</span>
              <span className={styles.brandTag}>Offline Survival AI</span>
            </span>
          </span>

          <span className={styles.footerSmall}>fallbackguide.com · © 2026</span>
        </footer>
      </div>
    </main>
  );
}
