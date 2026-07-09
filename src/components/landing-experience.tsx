"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";

import { buildSearchLinks, communityCities, communityDefinitions, nationalHubs, regionLabels } from "@/lib/community-cities";

type LandingExperienceProps = {
  androidUrl: string;
  iosUrl: string;
  webUrl: string;
};

type QuestionAnswer = {
  q: string;
  a: string;
};

type FormState =
  | { status: "idle"; message: string }
  | { status: "submitting"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

type ChatMessage = {
  kind: "q" | "a";
  text: string;
};

type MediaFeature = {
  alt: string;
  badge: string;
  body: string;
  caption: string;
  eyebrow: string;
  image: string;
  title: string;
};

const consoleQas: QuestionAnswer[] = [
  {
    q: "How do I purify water?",
    a: "Use the filter kit. Follow the 3-step backflush. Boil for 1 minute if possible.",
  },
  {
    q: "Where is the nearest shelter?",
    a: "Check the cached map. Abandoned cabin 1.2 km north. Marked as a safe zone.",
  },
  {
    q: "How long will batteries last?",
    a: "Depends on usage. Solar pack: 3–5 days. Standard AA lithium: 10–12 hours.",
  },
  {
    q: "What are the emergency protocols?",
    a: "Signal SOS on the beacon. Stay put, conserve power, ration water first.",
  },
];

const demoConversation: QuestionAnswer[] = [
  {
    q: "How do I purify water?",
    a: "Use the filter kit. Follow the 3-step backflush. Boil for 1 minute if possible.",
  },
  {
    q: "Where is the nearest shelter?",
    a: "Check the offline map. Abandoned cabin 1.2 km north — marked as a safe zone.",
  },
  {
    q: "How long will batteries last?",
    a: "Depends on usage. AA lithium stores for years. Power bank gives roughly 5–7 recharges.",
  },
  {
    q: "What should I do in a storm?",
    a: "Stay indoors. Conserve power. The field manual is cached under Offline Data.",
  },
];

const platformChips = ["iOS", "Android", "Desktop web"];
const featuredCommunitySlugs = ["boise", "nashville", "tampa", "denver", "portland"];
const mediaFeatures: MediaFeature[] = [
  {
    alt: "A resilient off-grid homestead at blue hour with two people standing outside a cabin",
    badge: "EDITORIAL STILL",
    body:
      "A serious off-grid property should read as lived-in, useful, and self-sufficient. This is the emotional center of ArkOne's world: calm people, real systems, and no dependence on the grid staying polite.",
    caption: "Blue-hour homestead · solar + water + heat + local guidance",
    eyebrow: "HOMESTEAD READY",
    image: "/generated/arkone-homestead-hero.jpg",
    title: "Built for the moments when self-reliance stops being hypothetical.",
  },
  {
    alt: "Three civilians working under a roadside canopy after a storm with maps and basic field gear",
    badge: "APPROVED STILL",
    body:
      "This is the continuity story in plain terms: not apocalypse theater, not tactical cosplay, just ordinary people trying to stay useful when the road is wet, the power is unstable, and clear guidance matters.",
    caption: "Civilian mutual-aid roadside support · dusk after a storm",
    eyebrow: "CONTINUITY FIRST",
    image: "/generated/arkone-roadside-mutual-aid.jpg",
    title: "The product should feel like practical companionship under pressure.",
  },
  {
    alt: "A solo off-grid traveler using ArkOne inside a van in a remote desert pullout at night",
    badge: "DEVICE STORY",
    body:
      "The offline assistant becomes believable when it is shown in the place it is meant to earn trust: one person, one vehicle, one remote stop, and no expectation that a signal will save the situation.",
    caption: "Remote van workflow · low light · local model still answering",
    eyebrow: "OFFLINE IN MOTION",
    image: "/generated/arkone-van-demo.jpg",
    title: "Show the product in the quiet places where connectivity has already disappeared.",
  },
  {
    alt: "A family-scale off-grid property with greenhouse, pump wall, and morning maintenance work",
    badge: "FIELD SYSTEMS",
    body:
      "ArkOne also needs to belong in the rhythm of daily property work: water filtration, greenhouse routines, cold weather, backup power, and the kind of practical chores that make preparedness feel normal instead of theatrical.",
    caption: "Morning systems check · greenhouse + pump wall + stored water",
    eyebrow: "FAMILY SYSTEMS",
    image: "/generated/arkone-family-systems.jpg",
    title: "Preparedness should feel domestic, disciplined, and fully real.",
  },
  {
    alt: "Two civilians at a cold alpine roadside support stop with restrained gear and a slim antenna mast",
    badge: "EDGE CASE",
    body:
      "The alpine scene covers the harsher edge case without drifting into operator fantasy. It keeps the tone human-first while still signaling that ArkOne is meant to stay useful beyond suburban comfort.",
    caption: "High-country support stop · cold air · restrained field setup",
    eyebrow: "REMOTE SUPPORT",
    image: "/generated/arkone-alpine-support.jpg",
    title: "Remote terrain is part of the story, but the people stay the point.",
  },
  {
    alt: "A detailed still life of ArkOne-style field tools on a rough wooden table",
    badge: "DETAIL FRAME",
    body:
      "The still life gives the page a tactile close-up: batteries, radios, paper maps, mugs, gloves, and weathered surfaces. It helps the brand feel premium without pretending the environment is clean or abstract.",
    caption: "Tactile kit detail · maps + radio + power + field notes",
    eyebrow: "KIT DETAIL",
    image: "/generated/arkone-field-kit-still-life.jpg",
    title: "The material world matters as much as the interface.",
  },
];

const initialFormState: FormState = { status: "idle", message: "" };

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function makeLink(url: string) {
  return url === "#access" ? "#access" : url;
}

function FeatureMedia({ feature }: { feature: MediaFeature }) {
  return (
    <div className="visual-fallback-shell">
      <Image alt={feature.alt} height={920} priority={false} src={feature.image} width={1280} />
      <div className="visual-video-badge mono">{feature.badge}</div>
    </div>
  );
}

export function LandingExperience({ androidUrl, iosUrl, webUrl }: LandingExperienceProps) {
  const [signal, setSignal] = useState(100);
  const [clock, setClock] = useState("--:--");
  const [qaIndex, setQaIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [composerText, setComposerText] = useState("Ask a survival question...");
  const [composerActive, setComposerActive] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const appRef = useRef<HTMLElement | null>(null);
  const streamRef = useRef<HTMLDivElement | null>(null);
  const totalCommunityLinks =
    nationalHubs.length +
    communityCities.reduce((total, city) => {
      const links = buildSearchLinks(city);
      return total + links.public.length + links.gated.length + links.blocked.length;
    }, 0);
  const featuredCommunities = featuredCommunitySlugs
    .map((slug) => communityCities.find((city) => city.slug === slug))
    .filter((city): city is (typeof communityCities)[number] => Boolean(city));
  const [featuredCommunityIndex, setFeaturedCommunityIndex] = useState(0);

  const litBars = Math.max(0, Math.round(signal / 20));
  const networkState = signal > 66 ? "ONLINE" : signal > 20 ? "DEGRADED" : "OFFLINE";
  const sourceLabel =
    signal <= 20 ? "SOURCE: LOCAL AI MODEL · CACHED" : "SOURCE: CACHED SURVIVAL GUIDE";
  const featuredCommunity = featuredCommunities[featuredCommunityIndex % featuredCommunities.length];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClock(`${hh}:${mm}`);
    };

    updateClock();
    const intervalId = window.setInterval(updateClock, 15_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (signal > 20) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setQaIndex((current) => (current + 1) % consoleQas.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [signal]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const consoleNode = document.getElementById("console-demo");

    if (!consoleNode) {
      return;
    }

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started) {
            return;
          }

          started = true;
          window.setTimeout(() => {
            let next = 100;
            const intervalId = window.setInterval(() => {
              next = Math.max(0, next - 4);
              setSignal(next);

              if (next === 0) {
                window.clearInterval(intervalId);
              }
            }, 40);
          }, 700);
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(consoleNode);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      const staticMessages = demoConversation.flatMap((item) => [
        { kind: "q" as const, text: item.q },
        { kind: "a" as const, text: item.a },
      ]);
      setChatMessages(staticMessages);
      return;
    }

    const appNode = appRef.current;
    if (!appNode) {
      return;
    }

    let cancelled = false;
    let loopStarted = false;

    const runDemo = async () => {
      let index = 0;

      while (!cancelled) {
        const item = demoConversation[index % demoConversation.length];
        setComposerActive(true);
        setComposerText("");

        for (let cursor = 0; cursor <= item.q.length; cursor += 1) {
          if (cancelled) {
            return;
          }

          setComposerText(item.q.slice(0, cursor));
          await wait(38 + Math.random() * 40);
        }

        await wait(360);
        setChatMessages((current) =>
          [...current, { kind: "q" as const, text: item.q }].slice(-4),
        );
        setComposerText("Ask a survival question...");
        setComposerActive(false);
        await wait(500);
        setTyping(true);
        await wait(1150);
        setTyping(false);
        setChatMessages((current) =>
          [...current, { kind: "a" as const, text: item.a }].slice(-4),
        );
        await wait(2600);
        index += 1;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loopStarted) {
            loopStarted = true;
            void runDemo();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(appNode);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (featuredCommunities.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setFeaturedCommunityIndex((current) => (current + 1) % featuredCommunities.length);
    }, 3600);

    return () => window.clearInterval(intervalId);
  }, [featuredCommunities.length]);

  useEffect(() => {
    const streamNode = streamRef.current;

    if (!streamNode) {
      return;
    }

    streamNode.scrollTo({
      top: streamNode.scrollHeight,
      behavior: typing ? "smooth" : "auto",
    });
  }, [chatMessages, typing]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();

    if (!email) {
      setFormState({ status: "error", message: "Enter a valid email address." });
      return;
    }

    setFormState({ status: "submitting", message: "Opening the qualification form..." });
    const nextUrl = new URL("/apply", window.location.origin);
    nextUrl.searchParams.set("email", email);

    if (selectedPlatforms.length) {
      nextUrl.searchParams.set("platforms", selectedPlatforms.join(","));
    }

    window.location.href = nextUrl.toString();
  }

  async function handleHeroSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("heroEmail") || "").trim();

    if (!email) {
      setFormState({ status: "error", message: "Enter a valid email address." });
      return;
    }

    setFormState({ status: "submitting", message: "Opening the qualification form..." });
    const nextUrl = new URL("/apply", window.location.origin);
    nextUrl.searchParams.set("email", email);
    nextUrl.searchParams.set("platforms", "iOS,Android,Desktop web");
    window.location.href = nextUrl.toString();
  }

  function togglePlatform(platform: string) {
    setSelectedPlatforms((current) =>
      current.includes(platform)
        ? current.filter((item) => item !== platform)
        : [...current, platform],
    );
  }

  return (
    <>
      <svg aria-hidden="true" className="symbol-sprite" height="0" width="0">
        <symbol id="ark-logo" viewBox="0 0 24 24">
          <path d="M12 2 L21 20 L14.5 20 L12 13.5 L9.5 20 L3 20 Z" fill="var(--gold)" />
          <path d="M12 8.5 L15 15.5 L9 15.5 Z" fill="var(--void)" />
        </symbol>
      </svg>

      <header className="statusbar">
        <div className="wrap">
          <a className="brand" href="#top">
            <svg>
              <use href="#ark-logo" />
            </svg>
            ARKONE
          </a>
          <div className="status-items">
            <span className="hide-sm">34.0522°N 118.2437°W</span>
            <span className="hide-sm">
              <span className="dot" />
              &nbsp;MESH ACTIVE
            </span>
            <span className="offgrid">● OFF-GRID</span>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy reveal">
              <div className="eyebrow">Resilience-first AI</div>
              <h1>
                The signal fades.
                <br />
                Your guidance <span className="em">doesn&apos;t.</span>
              </h1>
              <p className="lede">
                ArkOne is an off-grid AI assistant built for the moment normal connectivity can&apos;t
                be trusted. <strong>TTYBOT</strong> runs on-device, so you keep practical answers,
                maps, and decision support with no service, no Wi-Fi, and no signal.
              </p>
              <div className="hero-chat-preview reveal" id="preview">
                <div className="hero-preview-copy">
                  <div className="eyebrow">Live preview · No connection</div>
                  <h2>Watch the question-and-answer flow before you download</h2>
                  <p>
                    This is the product simulation itself: ask a survival question, get a practical
                    answer back, and see how ArkOne behaves when the network drops out.
                  </p>
                </div>

                <section aria-label="Offline survival assistant preview" className="app hero-app" ref={appRef}>
                  <div className="app-bar">
                    <div className="app-logo">
                      <svg className="wifi-off" fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path d="M2 2l20 20M8.5 16.5a5 5 0 015-1M5 12.5a10 10 0 018-2.3M2 8.8A15 15 0 0110 6.2M20.5 9a15 15 0 00-4-2.4" />
                        <circle cx="12" cy="20" fill="var(--ember)" r="1" stroke="none" />
                      </svg>
                      <span className="wm">
                        ARKONE<span className="sub">OFFLINE MODE</span>
                      </span>
                    </div>
                    <div className="app-badges">
                      <div className="abadge">
                        <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path d="M2 2l20 20M5 12.5a10 10 0 018-2.3M8.5 16.5a5 5 0 015-1" />
                          <circle cx="12" cy="20" fill="var(--ember)" r="1" stroke="none" />
                        </svg>
                        <span className="t">
                          <b>OFFLINE</b>
                          <span>No connection</span>
                        </span>
                      </div>
                      <div className="abadge">
                        <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path d="M2 2l20 20M4 9a15 15 0 016-2.6M20.5 9a15 15 0 00-4-2.4M8.5 16.5a5 5 0 015-1" />
                        </svg>
                        <span className="t">
                          <b>DISCONNECTED</b>
                          <span>All networks offline</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="app-body">
                    <aside className="app-side">
                      <div className="newchat">
                        <svg fill="none" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        New Chat
                      </div>
                      <ul className="navlist">
                        <li className="active">Survival</li>
                        <li>Shelter</li>
                        <li>Water</li>
                        <li>Food</li>
                        <li>First Aid</li>
                        <li>Energy</li>
                        <li>Tools</li>
                        <li>Navigation</li>
                        <li>Logbook</li>
                      </ul>
                    </aside>

                    <div className="app-chat">
                      <div className="chat-title">Survival Q&amp;A</div>
                      <div className="stream" ref={streamRef}>
                        {chatMessages.map((message, index) => (
                          <div className={`msg show ${message.kind}`} key={`${message.kind}-${index}-${message.text}`}>
                            <span className="av">{message.kind === "q" ? "Q" : "A"}</span>
                            <span className="bub">{message.text}</span>
                          </div>
                        ))}
                        <div className={`typing ${typing ? "show" : ""}`}>
                          <i />
                          <i />
                          <i />
                        </div>
                      </div>
                      <div className="composer">
                        <span className={`txt ${composerActive ? "" : "empty"}`}>
                          {composerText}
                          {composerActive ? <span className="caret" /> : null}
                        </span>
                        <span className="send">
                          <svg strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                          </svg>
                        </span>
                      </div>
                    </div>

                    <aside className="app-rail">
                      <div className="disc pulse">
                        <svg className="bigwifi" fill="none" strokeWidth="1.6" viewBox="0 0 24 24">
                          <path d="M2 2l20 20M8.5 16.5a5 5 0 015-1M5 12.5a10 10 0 018-2.3M2 8.8A15 15 0 0110 6.2M20.5 9a15 15 0 00-4-2.4" />
                          <circle cx="12" cy="20" fill="#4A4E55" r="1.1" stroke="none" />
                        </svg>
                        <h4>Disconnected</h4>
                        <p>All features available offline. No internet connection.</p>
                      </div>
                      <div className="odata">
                        <h5>OFFLINE DATA</h5>
                        <div className="oitem">Offline Maps</div>
                        <div className="oitem">Survival Guide</div>
                        <div className="oitem">Field Manual</div>
                        <div className="oitem">Medical Guide</div>
                      </div>
                    </aside>
                  </div>
                </section>
                <p className="demo-note hero-demo-note">
                  RESPONSES COME FROM THE LOCAL AI MODEL · NOTHING LEAVES YOUR DEVICE
                </p>
              </div>
              <div className="cta-row">
                <a className="btn primary" href="#ios">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.4 12.9c0-2 1.6-3 1.7-3-1-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2 1 0 1.3-.6 2.5-.6s1.5.6 2.5.6 1.7-.9 2.3-1.9c.7-1 1-2 1-2.1 0-.1-2-.8-2-2.8zM14.6 6.1c.5-.7.9-1.6.8-2.6-.8 0-1.8.6-2.4 1.3-.5.6-1 1.5-.8 2.4.9.1 1.9-.5 2.4-1.1z" />
                  </svg>
                  iPhone &amp; iPad
                </a>
                <a className="btn" href="#android">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 9v7a2 2 0 002 2h8a2 2 0 002-2V9H6zm-3 .5v5a1.5 1.5 0 003 0v-5a1.5 1.5 0 00-3 0zm15 0v5a1.5 1.5 0 003 0v-5a1.5 1.5 0 00-3 0zM8.5 20v2a1.5 1.5 0 003 0v-2h-3zm4 0v2a1.5 1.5 0 003 0v-2h-3zM7.2 7.5h9.6c-.2-2-1.6-3.7-3.6-4.4l.9-1.6a.3.3 0 00-.5-.3l-1 1.7a6 6 0 00-3.7 0l-1-1.7a.3.3 0 00-.5.3l.9 1.6c-2 .7-3.4 2.4-3.6 4.4zM9.7 5.4a.6.6 0 110-1.2.6.6 0 010 1.2zm4.6 0a.6.6 0 110-1.2.6.6 0 010 1.2z" />
                  </svg>
                  Android
                </a>
                <a className="btn" href="#web">
                  <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect height="13" rx="1.5" width="18" x="3" y="4" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                  Web app
                </a>
                <a className="btn" href="/communities">
                  <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M4 20V8l8-4 8 4v12" />
                    <path d="M8 20v-5h8v5" />
                    <path d="M7 11h10" />
                  </svg>
                  Communities
                </a>
              </div>
              <form className="hero-capture" onSubmit={handleHeroSubmit}>
                <label className="hero-capture-label" htmlFor="heroEmail">
                  Start the pilot application
                </label>
                <div className="hero-capture-row">
                  <input
                    autoComplete="email"
                    id="heroEmail"
                    name="heroEmail"
                    placeholder="name@domain.com"
                    type="email"
                  />
                  <button className="btn primary" disabled={formState.status === "submitting"} type="submit">
                    {formState.status === "submitting" ? "Opening..." : "Apply now"}
                  </button>
                </div>
                {formState.message ? (
                  <p className={`hero-capture-message ${formState.status === "error" ? "error" : ""}`}>
                    {formState.message}
                  </p>
                ) : null}
              </form>
              <p className="fineprint">Qualification form first · TestFlight invites sent manually · Local AI model</p>
            </div>

            <div aria-label="Interactive signal demonstration" className="console reveal" id="console-demo">
              <div className="console-head">
                <span className="tag mono">FIELD TERMINAL // ARKONE</span>
                <span className="clock mono">{clock}</span>
              </div>

              <div className="row">
                <span className="k">NETWORK</span>
                <div className={`bars ${networkState !== "ONLINE" ? "warn" : ""}`}>
                  {[0, 1, 2, 3, 4].map((index) => (
                    <i className={index < litBars ? "on" : ""} key={index} />
                  ))}
                </div>
                <span
                  className={`netv mono ${networkState === "DEGRADED" ? "warn" : ""} ${
                    networkState === "OFFLINE" ? "off" : ""
                  }`}
                >
                  {networkState}
                </span>
              </div>

              <div className="row">
                <span className="k">ARKONE STATUS</span>
                <span className="pill mono">OPERATIONAL</span>
              </div>

              <div className="meter-wrap">
                <div className="meter-top">
                  <span className="k">GUIDANCE AVAILABLE</span>
                  <span className="v mono">100%</span>
                </div>
                <div className="track">
                  <div className="fill" />
                </div>
              </div>

              <div className="qa">
                <div className="q">{consoleQas[qaIndex].q}</div>
                <div>{consoleQas[qaIndex].a}</div>
                <span className="src mono">{sourceLabel}</span>
              </div>

              <div className="control">
                <label htmlFor="signal">DRAG TO CUT THE SIGNAL →</label>
                <input
                  aria-label="Network quality"
                  id="signal"
                  max="100"
                  min="0"
                  onChange={(event) => setSignal(Number(event.target.value))}
                  style={{ ["--p" as string]: `${signal}%` }}
                  type="range"
                  value={signal}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="thesis reveal">
          <div className="wrap">
            <div className="big">
              Weaker grid.
              <br />
              More useful.
            </div>
            <p>
              Most tools degrade the moment you lose connection. ArkOne is designed for the opposite.
              <b> When infrastructure gets weaker, the product becomes more valuable</b> — because
              that&apos;s exactly when you need clear, fast, dependable guidance the most.
            </p>
          </div>
        </section>

        <section className="section visual-story-section" id="visuals">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">See the world it belongs to</div>
              <h2>The product should feel like continuity, not just software.</h2>
              <p>
                ArkOne is being shaped for cabins, field kits, outages, road cases, and the quiet
                hours after normal infrastructure stops being dependable.
              </p>
            </div>
            <div className="visual-story-grid">
              {mediaFeatures.map((feature) => (
                <article className="visual-panel reveal" key={feature.eyebrow}>
                  <div className="visual-image-frame">
                    <FeatureMedia feature={feature} />
                  </div>
                  <div className="visual-panel-copy">
                    <div className="community-route-label mono">{feature.eyebrow}</div>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                    <p className="visual-caption mono">{feature.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">How it&apos;s built</div>
              <h2>Designed for degraded conditions, not ideal ones</h2>
              <p>
                Five principles shape every screen — so the product still holds up when the environment
                stops cooperating.
              </p>
            </div>
            <div className="grid-5">
              <div className="card reveal">
                <span className="num">01</span>
                <div className="ic">
                  <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M4 12h5l2-5 3 10 2-5h4" />
                  </svg>
                </div>
                <h3>Practical over theory</h3>
                <p>Short, action-oriented answers you can act on immediately — not lectures, not filler.</p>
              </div>
              <div className="card reveal">
                <span className="num">02</span>
                <div className="ic">
                  <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect height="12" rx="1.5" width="6" x="9" y="2" />
                    <rect height="13" rx="1.5" width="18" x="3" y="8" />
                  </svg>
                </div>
                <h3>Cross-platform access</h3>
                <p>Mobile apps for the field, desktop web for planning and setup. One product, wherever you are.</p>
              </div>
              <div className="card reveal">
                <span className="num">03</span>
                <div className="ic">
                  <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
                  </svg>
                </div>
                <h3>Resilience-first</h3>
                <p>Runs offline on a local model. No outage, no dead zone, and no crowded network can take it down.</p>
              </div>
              <div className="card reveal">
                <span className="num">04</span>
                <div className="ic">
                  <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <h3>Clarity under pressure</h3>
                <p>Interface and language built to reduce confusion in urgent moments, not add to it.</p>
              </div>
              <div className="card reveal">
                <span className="num">05</span>
                <div className="ic">
                  <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M3 21V8l9-5 9 5v13" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <h3>Ready for real life</h3>
                <p>Tuned for outages, remote property, field teams, and continuity planning — everyday preparedness.</p>
              </div>
              <div className="card reveal muted-card">
                <p className="mono">ARKONE v1.4.7 · OFFLINE MODE · ARK MESH READY · LOCAL-FIRST GUIDANCE ENGINE</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section scenarios-section" id="scenarios">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">Where it earns its place</div>
              <h2>Built for the situations that don&apos;t wait</h2>
            </div>
            <div className="scn">
              {[
                ["Power outages", "KEEP GUIDANCE WHEN THE POWER'S OUT"],
                ["Weather events", "STORMS · FLOODS · HEAT"],
                ["Rural & homestead", "PROPERTY & LAND MANAGEMENT"],
                ["Remote travel", "BEYOND CELL COVERAGE"],
                ["Field operations", "TEAMS IN THE FIELD"],
                ["Backup & continuity", "WHEN PRIMARY SYSTEMS FAIL"],
                ["Low-signal areas", "INTERMITTENT CONNECTIVITY"],
                ["Everyday readiness", "FAMILIES WHO THINK AHEAD"],
              ].map(([title, subtitle]) => (
                <a className="reveal" href="#access" key={title}>
                  <span>
                    {title}
                    <small>{subtitle}</small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section community-routes-section" id="communities-cta">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">Find your people</div>
              <h2>Start with the people already sharing skills, land knowledge, and local signal.</h2>
              <p>
                The directory is built to help you move from broad national communities into real city
                groups, public forums, and local discovery paths that match the way people actually prep.
              </p>
            </div>
            <div className="community-stats-panel reveal">
              <div className="community-stats-copy">
                <div className="community-route-label mono">MORE STATS</div>
                <h3>See how much of the directory is already mapped.</h3>
                <p>
                  The homepage now surfaces the size of the network up front, so you can see the
                  scope before dropping into featured cities and deeper links.
                </p>
              </div>
              <div className="community-home-stats" aria-label="Community directory stats">
                <article className="community-home-stat">
                  <strong>{communityCities.length}</strong>
                  <span>metros covered</span>
                </article>
                <article className="community-home-stat">
                  <strong>{communityDefinitions.length}</strong>
                  <span>community types</span>
                </article>
                <article className="community-home-stat">
                  <strong>{nationalHubs.length}</strong>
                  <span>national hubs</span>
                </article>
                <article className="community-home-stat">
                  <strong>{totalCommunityLinks}</strong>
                  <span>outbound links</span>
                </article>
              </div>
            </div>
            {featuredCommunity ? (
              <div className="community-feature-card reveal">
                <div>
                  <div className="community-route-label mono">FEATURED COMMUNITY ROTATION</div>
                  <h3>
                    {featuredCommunity.city}, {featuredCommunity.state}
                  </h3>
                  <p>
                    Currently surfacing <strong>{featuredCommunity.city}</strong> in the{" "}
                    {regionLabels[featuredCommunity.region]} mix. Jump into its city page, then branch
                    into Reddit, Facebook groups, and meetup discovery from there.
                  </p>
                </div>
                <div className="community-feature-actions">
                  <a className="btn primary" href={`/communities/${featuredCommunity.slug}`}>
                    Open {featuredCommunity.city}
                  </a>
                  <a className="btn" href="/communities#cities">
                    Browse all city pages
                  </a>
                </div>
              </div>
            ) : null}
            <div className="community-routes-grid">
              <a className="community-route-card reveal" href="/communities">
                <span className="community-route-label mono">DIRECTORY</span>
                <h3>Open the full communities map</h3>
                <p>Browse all supported metros, region filters, and local discovery links in one place.</p>
              </a>
              <a className="community-route-card reveal" href="/communities#national">
                <span className="community-route-label mono">OPEN LINKS</span>
                <h3>Start with national hubs</h3>
                <p>Read logged-out Reddit communities and public forums before you go local.</p>
              </a>
              <a className="community-route-card reveal" href="/communities#cities">
                <span className="community-route-label mono">CITY GUIDES</span>
                <h3>Jump into U.S. city pages</h3>
                <p>Search the city directory and open local Reddit, Facebook, and meetup discovery links.</p>
              </a>
              <a className="community-route-card reveal" href="/communities#vet">
                <span className="community-route-label mono">SAFETY CHECK</span>
                <h3>Read groups before you join them</h3>
                <p>Use the vetting checklist so you find useful people instead of noise, scams, or fear loops.</p>
              </a>
            </div>
          </div>
        </section>

        <section className="section platforms-section" id="get">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">Three ways in</div>
              <h2>One product. iPhone, Android, and desktop.</h2>
              <p>The website is the front door — pick the surface that fits your situation.</p>
            </div>
            <div className="plat">
              <div className="p reveal" id="ios">
                <div className="head">
                  <h3>iPhone &amp; iPad</h3>
                </div>
                <div className="tag mono">IOS · APP STORE</div>
                <p>
                  Portable, everyday access in the field. Carry your guidance layer in your pocket and
                  keep it working off-grid.
                </p>
                <a className="btn primary" href={makeLink(iosUrl)}>
                  Download on the App Store
                </a>
              </div>
              <div className="p reveal" id="android">
                <div className="head">
                  <h3>Android</h3>
                </div>
                <div className="tag mono">ANDROID · GET IT ON GOOGLE PLAY</div>
                <p>
                  Broad device flexibility for backup phones and rugged operational use. Install on the
                  hardware you already trust.
                </p>
                <a className="btn" href={makeLink(androidUrl)}>
                  Get it on Google Play
                </a>
              </div>
              <div className="p reveal" id="web">
                <div className="head">
                  <h3>Desktop web</h3>
                </div>
                <div className="tag mono">WEB · BROWSER</div>
                <p>
                  The larger screen for planning, setup, research, and ongoing operations. No install —
                  open and go.
                </p>
                <a className="btn" href={makeLink(webUrl)}>
                  Open the web app
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="access" id="access">
          <div className="wrap">
            <div className="reveal">
              <div className="eyebrow access-eyebrow">Early access</div>
              <h2>Some paths are still rolling out.</h2>
              <p>
                Every early user now goes through a short qualification form so we can learn who you are,
                review your use case, and send the right install path for your device, including the
                offline iOS TestFlight flow. Bookmark{" "}
                <a href="https://ttybot.com">ttybot.com</a> to check back anytime.
              </p>
            </div>
            <form className={`form reveal ${formState.status === "success" ? "sent" : ""}`} onSubmit={handleSubmit}>
              <div className="fields">
                <label className="lbl" htmlFor="email">
                  YOUR EMAIL
                </label>
                <input autoComplete="email" id="email" name="email" placeholder="name@domain.com" type="email" />
                <div className="lbl chips-label">PLATFORMS YOU WANT</div>
                <div className="chips" id="chips">
                  {platformChips.map((platform) => {
                    const selected = selectedPlatforms.includes(platform);
                    return (
                      <button
                        aria-pressed={selected}
                        className="chip"
                        key={platform}
                        onClick={() => togglePlatform(platform)}
                        type="button"
                      >
                        {platform}
                      </button>
                    );
                  })}
                </div>
                <button className="btn primary" disabled={formState.status === "submitting"} type="submit">
                  {formState.status === "submitting" ? "Opening..." : "Start application →"}
                </button>
                {formState.status === "error" ? <p className="form-error">{formState.message}</p> : null}
              </div>
              <div className="ok">
                ✓ {formState.message || "APPLICATION FORM READY — COMPLETE IT TO QUALIFY FOR THE RELEASE LINK."}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <a className="brand" href="#top">
              <svg>
                <use href="#ark-logo" />
              </svg>
              ARKONE
            </a>
            <span className="coords mono">34.0522°N 118.2437°W · ELEV 2,048 FT · OFF-GRID</span>
            <nav>
              <a href="#how">How it works</a>
              <a href="#preview">Preview</a>
              <a href="#get">Get the app</a>
              <a href="/communities">US communities</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="#access">Early access</a>
            </nav>
          </div>
          <div className="foot-bottom">
            <a className="domain" href="https://ttybot.com">
              <span className="mono">ttybot.com</span> — Talk To Your Bot, offline.
            </a>
            <span className="foot-copy mono">AN ARKONE PRODUCT · © 2026 · <a href="/privacy">PRIVACY</a> · <a href="/terms">TERMS</a></span>
          </div>
        </div>
      </footer>
    </>
  );
}
