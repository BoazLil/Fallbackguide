import Image from "next/image";

import { AccessForm } from "@/components/access-form";

const iosUrl = process.env.NEXT_PUBLIC_ARKONE_IOS_URL || "#access";
const androidUrl = process.env.NEXT_PUBLIC_ARKONE_ANDROID_URL || "#access";
const webUrl = process.env.NEXT_PUBLIC_ARKONE_WEB_URL || "#access";
const hasIosUrl = Boolean(process.env.NEXT_PUBLIC_ARKONE_IOS_URL);
const hasAndroidUrl = Boolean(process.env.NEXT_PUBLIC_ARKONE_ANDROID_URL);
const hasWebUrl = Boolean(process.env.NEXT_PUBLIC_ARKONE_WEB_URL);

const featureCards = [
  {
    title: "Offline by default",
    copy: "Runs local models and local knowledge packs, so answers stay available when the network disappears.",
  },
  {
    title: "Built for rough conditions",
    copy: "Designed for outages, storms, rural properties, cabins, field ops, and long-duration off-grid use.",
  },
  {
    title: "Action over theory",
    copy: "Turns manuals, procedures, and gear notes into short checklists you can actually use under stress.",
  },
  {
    title: "Graceful power modes",
    copy: "Switch from full guidance to low-power or emergency mode without losing your critical workflows.",
  },
];

const useCases = [
  "Grid outages and severe weather response",
  "Homestead systems: water, power, food, repairs",
  "Remote cabins, overland travel, and field teams",
  "Preparedness plans for families and mutual-aid groups",
];

const stack = [
  "Local inference with no cloud dependency for core answers",
  "On-device retrieval over manuals, SOPs, and property-specific notes",
  "Emergency mode optimized for low compute and low battery conditions",
  "Operator-facing UI that favors clarity, big actions, and fast decision support",
];

const entryPoints = [
  {
    title: "iPhone / iPad",
    copy: "Download the iOS build from the App Store for the mobile field version.",
    href: iosUrl,
    label: hasIosUrl ? "Download on the App Store" : "Request iOS access",
    note: hasIosUrl ? "Best for daily carry, travel kits, and fast field access." : "Store link gets dropped in as soon as the listing is ready.",
  },
  {
    title: "Android",
    copy: "Install the Android build from Google Play for rugged and backup devices.",
    href: androidUrl,
    label: hasAndroidUrl ? "Get it on Google Play" : "Request Android access",
    note: hasAndroidUrl ? "Good fit for field phones, backup handsets, and wider hardware choice." : "Play Store link gets dropped in as soon as the listing is ready.",
  },
  {
    title: "Desktop Web",
    copy: "Open the browser version on a laptop or desktop when a bigger screen is better.",
    href: webUrl,
    label: hasWebUrl ? "Open the web app" : "Request desktop access",
    note: hasWebUrl ? "Designed for planning, setup, and longer operating sessions." : "Desktop web URL gets dropped in as soon as the hosted app is ready.",
  },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">ARK-7 Emergency AI Console</p>
          <h1>When the networks fail, your guidance still shows up.</h1>
          <p className="hero-text">
            ARK-7 is an offline survival intelligence system for off-grid living, homesteading,
            preparedness, and field response. Use it on iPhone, Android, or desktop web depending on
            the situation, while keeping the product centered on practical guidance when normal
            connectivity fails.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#download">
              Choose your device
            </a>
            <a className="secondary-link" href="#system">
              See how it works
            </a>
          </div>
          <ul className="signal-strip" aria-label="product highlights">
            <li>iPhone + Android</li>
            <li>Desktop web access</li>
            <li>Local knowledge packs</li>
            <li>Field-ready UX</li>
          </ul>
        </div>

        <div className="hero-visual-stack">
          <div className="visual-frame">
            <Image
              alt="ArkOne survival AI product hero showing desktop and mobile interfaces in a warm off-grid environment"
              className="visual-image"
              height={900}
              priority
              src="/generated/arkone-hero.png"
              width={1200}
            />
          </div>

          <div className="console-card" aria-label="ARK-7 capability summary">
            <div className="console-header">
              <span>Preparedness Grade</span>
              <strong>Off-grid ready</strong>
            </div>
            <div className="console-screen">
              <div>
                <span className="screen-label">Offline tools</span>
                <strong>Weather, shelter, water, medical, navigation</strong>
              </div>
              <div>
                <span className="screen-label">Knowledge packs</span>
                <strong>Manuals, SOPs, maps, inventories, local notes</strong>
              </div>
              <div>
                <span className="screen-label">Modes</span>
                <strong>Normal, low-power, emergency</strong>
              </div>
            </div>
            <div className="console-footer">
              <span>No internet required</span>
              <span>Designed for degraded conditions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div>
          <span className="stat-value">3 modes</span>
          <span className="stat-label">Normal, low-power, emergency</span>
        </div>
        <div>
          <span className="stat-value">3 platforms</span>
          <span className="stat-label">iOS, Android, desktop web</span>
        </div>
        <div>
          <span className="stat-value">1 job</span>
          <span className="stat-label">Keep useful guidance alive</span>
        </div>
      </section>

      <section className="download-panel" id="download">
        <div className="section-copy">
          <p className="eyebrow">Access options</p>
          <h2>Choose the version that fits the device in front of you.</h2>
          <p>
            The project needs a clear public website, direct mobile download paths for iPhone and
            Android, and a browser-based path for users working from a laptop or desktop machine.
          </p>
        </div>

        <div className="download-grid">
          {entryPoints.map((entry) => (
            <article className="download-card" key={entry.title}>
              <p className="download-kicker">{entry.title}</p>
              <h3>{entry.label}</h3>
              <p>{entry.copy}</p>
              <a className="primary-link download-link" href={entry.href}>
                {entry.label}
              </a>
              <p className="download-note">{entry.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-grid">
        <div className="section-copy">
          <p className="eyebrow">Why ARK-7</p>
          <h2>Made for the moment normal software stops being useful.</h2>
          <p>
            Most AI products assume full connectivity, infinite battery, and calm conditions. ARK-7
            is designed for the opposite. It gives operators a local model, curated offline knowledge,
            and a clear interface that keeps working when the environment gets hostile.
          </p>
        </div>

        <div className="feature-grid">
          {featureCards.map((card) => (
            <article className="feature-card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="visual-story-grid" aria-label="ARK-7 field imagery">
        <article className="story-card">
          <div className="story-image-shell">
            <Image
              alt="ArkOne product mockup in a brighter warm off-grid setting"
              className="story-image"
              height={900}
              src="/generated/arkone-story.png"
              width={1200}
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Homestead operations</p>
            <h3>One system for backup power, water, and daily continuity.</h3>
            <p>
              Keep procedures, inventories, maintenance notes, and emergency playbooks available on
              site, even when the internet is gone.
            </p>
          </div>
        </article>

        <article className="story-card">
          <div className="story-image-shell">
            <Image
              alt="Illustrated field response scene showing navigation and offline guidance"
              className="story-image"
              height={900}
              src="/field-scene.svg"
              width={1200}
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Remote response</p>
            <h3>Maps, triage, and action checklists that stay usable under pressure.</h3>
            <p>
              Designed for cabins, storms, rural teams, overland travel, and anyone planning for
              low-signal or no-signal conditions.
            </p>
          </div>
        </article>
      </section>

      <section className="dual-panel" id="system">
        <article className="info-panel">
          <p className="eyebrow">How it works</p>
          <h2>A local AI stack built for resilience.</h2>
          <ul className="detail-list">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="info-panel warm">
          <p className="eyebrow">Best fit</p>
          <h2>Who this is for.</h2>
          <ul className="detail-list">
            {useCases.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="quote-panel">
        <p className="eyebrow">Core promise</p>
        <blockquote>
          Be ready before the signal goes quiet.
        </blockquote>
        <p>
          ARK-7 is for people who plan ahead: families, remote operators, off-grid properties, cabin
          owners, expedition teams, and preparedness-minded communities.
        </p>
      </section>

      <section className="access-panel" id="access">
        <div className="section-copy">
          <p className="eyebrow">Early access</p>
          <h2>Request a pilot slot.</h2>
          <p>
            Tell us how you plan to use ARK-7 and we&apos;ll follow up with access details, platform
            options, deployment choices, and the right knowledge-pack starting point.
          </p>
        </div>
        <AccessForm />
      </section>
    </main>
  );
}
