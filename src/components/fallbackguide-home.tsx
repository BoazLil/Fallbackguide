"use client";

import { rememberApplicationEmail } from "./application-prefill";

import TakeawayPlan from "./TakeawayPlan";
import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

import { communityCities, communityDefinitions, nationalHubs } from "@/lib/community-cities";

import styles from "./fallbackguide-home.module.css";

type Persona = {
  alt: string;
  body: string;
  image: string;
  title: string;
};

type DevicePlatform = "android" | "ios";

type SimulationScenario = {
  context: string;
  title: string;
  turns: Array<{
    answer: string;
    question: string;
  }>;
};

type SimulationTurn = {
  answer: string;
  question: string;
  scenarioContext: string;
  scenarioTitle: string;
  step: number;
  totalSteps: number;
};

type SimulationPanelProps = {
  className?: string;
  composerText: string;
  current: SimulationTurn;
  isTypingComposer: boolean;
  litBars: number;
  networkState: {
    colorClass: string;
    label: string;
  };
  onSignalChange: (value: number) => void;
  showTypingBubble: boolean;
  signal: number;
  sliderId: string;
};

const personas: Persona[] = [
  {
    alt: "Homesteader repairing a water filter at an off-grid homestead",
    body: "Harvest, herd, and repair help that never depends on the grid.",
    image: "/assets/persona-homesteaders.jpeg",
    title: "Homesteaders",
  },
  {
    alt: "Off-gridders with solar panel and antenna on a mountain ridge",
    body: "Solar, water, and power answers with zero bars of signal.",
    image: "/assets/persona-offgrid.jpeg",
    title: "Off-gridders",
  },
  {
    alt: "Prepper gear: lantern, radio, compass, map and phone by lamplight",
    body: "A calm second opinion for outages, storms, and the plans you hope to never run.",
    image: "/assets/persona-preppers.jpeg",
    title: "Preppers",
  },
  {
    alt: "Field team reviewing a map and tablet at a truck in a storm",
    body: "Shared, dependable guidance for crews working well past coverage.",
    image: "/assets/persona-fieldteams.jpeg",
    title: "Field teams",
  },
  {
    alt: "Family at a table during a storm power outage",
    body: "Simple answers your whole household can reach when the lights go out.",
    image: "/assets/persona-families.jpeg",
    title: "Everyday-ready families",
  },
];

const simulationScenarios: SimulationScenario[] = [
  {
    context: "City blackout, no cell service",
    title: "Apartment blackout",
    turns: [
      {
        answer: "Find one flashlight, one water point, and one room to shelter in before moving on.",
        question: "Power just died and I have no bars. What first?",
      },
      {
        answer: "Keep the fridge shut. A closed fridge usually stays cold about 4 hours.",
        question: "Should I open the fridge to save food now?",
      },
      {
        answer: "Fill the tub and every clean bottle now in case building pressure drops later.",
        question: "How do I secure water in the apartment?",
      },
      {
        answer: "Use one battery radio, one phone on low power, and shut off nonessential devices.",
        question: "How do I stretch battery through the night?",
      },
      {
        answer: "If smoke, sparks, or medical danger appear, leave immediately using the stairwell.",
        question: "When do I stop sheltering and evacuate?",
      },
    ],
  },
  {
    context: "Day hike with injury and fading light",
    title: "Trail ankle injury",
    turns: [
      {
        answer: "Stop, sit, and compare both ankles. If it bends oddly or you cannot bear weight, treat it as severe.",
        question: "I rolled my ankle on the trail. What do I check first?",
      },
      {
        answer: "Use a wrap or cloth, then brace with two straight sticks if you have them.",
        question: "How do I stabilize it with basic gear?",
      },
      {
        answer: "Sip water, add calories, and avoid pushing hard until you choose a route out.",
        question: "Should I keep moving or stay put?",
      },
      {
        answer: "Choose the shortest safe route to a known trailhead, water, or ranger point already cached offline.",
        question: "What route should I use with no signal?",
      },
      {
        answer: "Make yourself visible before dark: bright layer out, whistle in sets of three, and stay near the trail.",
        question: "How do I help rescuers find me if night comes?",
      },
    ],
  },
  {
    context: "Fast-moving wildfire smoke near home",
    title: "Smoke and evacuation",
    turns: [
      {
        answer: "Check wind direction, close windows, and get your go-bag and keys next to the exit now.",
        question: "Smoke just reached the neighborhood. What first?",
      },
      {
        answer: "Leave sooner if visibility drops, ash falls heavily, or an official route is already threatened.",
        question: "How do I decide between staying and leaving?",
      },
      {
        answer: "Wear an N95 if you have one. If not, use the best close-fitting mask available and limit exertion.",
        question: "What should we use for the smoke itself?",
      },
      {
        answer: "Load documents, meds, water, chargers, pets, and one change of clothes per person.",
        question: "What absolutely goes in the car?",
      },
      {
        answer: "Use the preloaded offline route that avoids canyons and single-road choke points.",
        question: "Which kind of road is safest to take out?",
      },
    ],
  },
  {
    context: "Flooded home after storm surge",
    title: "Flash flood at home",
    turns: [
      {
        answer: "Go to the highest safe level immediately and avoid any room where outlets or power strips are wet.",
        question: "Water is entering the house. What first?",
      },
      {
        answer: "Only cut power if the panel is dry and reachable without stepping through water.",
        question: "Should I shut off electricity right now?",
      },
      {
        answer: "Do not walk into moving water. Six inches can knock you down and hide debris.",
        question: "Can I wade outside to get to the shed?",
      },
      {
        answer: "Collect drinking water, meds, lights, and blankets in one dry room above the flood line.",
        question: "What supplies should I consolidate upstairs?",
      },
      {
        answer: "Leave only when water rises toward you, the structure shifts, or you have a confirmed safe exit.",
        question: "When is it time to evacuate instead of shelter?",
      },
    ],
  },
  {
    context: "Car stranded overnight in winter",
    title: "Snowbound roadside stop",
    turns: [
      {
        answer: "Stay with the vehicle unless a warm shelter is clearly visible and very close.",
        question: "We slid off the road in snow. Do we leave the car?",
      },
      {
        answer: "Run the engine about 10 minutes each hour and clear the exhaust pipe every time.",
        question: "How do I use fuel safely through the night?",
      },
      {
        answer: "Layer clothing, insulate from the seats and floor, and keep one person checking everyone for shivering changes.",
        question: "How do we keep body heat up inside?",
      },
      {
        answer: "Crack one downwind window slightly so moisture and fumes can escape.",
        question: "Do we keep the windows sealed shut?",
      },
      {
        answer: "Make the car visible with hazards when possible, bright cloth on the antenna, and dome light only when you hear traffic.",
        question: "How do we make sure rescuers can spot us?",
      },
    ],
  },
];

const simulationTurns: SimulationTurn[] = simulationScenarios.flatMap((scenario) =>
  scenario.turns.map((turn, index) => ({
    answer: turn.answer,
    question: turn.question,
    scenarioContext: scenario.context,
    scenarioTitle: scenario.title,
    step: index + 1,
    totalSteps: scenario.turns.length,
  })),
);

const applyPath = "/apply";
const composerPrompt = "Ask a survival question...";
const heroVideoPath = "/videos/fallbackguide-offline-survival-ad.mp4";
const navItems = [
  { href: "#features", label: "Features" },
  { href: "#demo", label: "Demo" },
  { href: "#communities", label: "Communities" },
];
const featuredCommunitySlugs = ["nyc", "austin", "denver", "seattle"] as const;
const featuredCommunities = featuredCommunitySlugs
  .map((slug) => communityCities.find((city) => city.slug === slug))
  .filter((city): city is (typeof communityCities)[number] => Boolean(city));

function BookMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 6c-1.8-1.3-4.2-1.6-6.5-1.2C4.7 4.9 4 5.6 4 6.5v10.2c0 1 .9 1.7 1.9 1.5 2-.4 4.2-.2 6.1 1 1.9-1.2 4.1-1.4 6.1-1 1 .2 1.9-.5 1.9-1.5V6.5c0-.9-.7-1.6-1.5-1.7C16.2 4.4 13.8 4.7 12 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HeroMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 6c-1.8-1.3-4.2-1.6-6.5-1.2C4.7 4.9 4 5.6 4 6.5v10.2c0 1 .9 1.7 1.9 1.5 2-.4 4.2-.2 6.1 1 1.9-1.2 4.1-1.4 6.1-1 1 .2 1.9-.5 1.9-1.5V6.5c0-.9-.7-1.6-1.5-1.7C16.2 4.4 13.8 4.7 12 6Z"
        fill="currentColor"
      />
      <path d="M12 6v12" stroke="#FBF2E8" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="3.1" fill="#FBF2E8" />
      <path d="M12 10.4l.8 1.6-1.6 0z M12 13.6l-.8-1.6 1.6 0z" fill="#E9531C" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    >
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
    </svg>
  );
}

function PhoneMenuIcon({ kind }: { kind: "bag" | "list" | "chat" }) {
  if (kind === "bag") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M6 8a4 4 0 018 0M5 8h14v11a2 2 0 01-2 2H7a2 2 0 01-2-2z" />
        <path d="M10 8V6a2 2 0 014 0v2" />
      </svg>
    );
  }

  if (kind === "list") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="6" y="4" width="12" height="17" rx="2" />
        <path d="M9 3h6v3H9z" />
        <path d="M9.5 11l1.3 1.3L13 10M9.5 16l1.3 1.3L13 15" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 5h16v11H8l-4 4z" />
      <path
        d="M12 12.5c-1.5-1-2.5-1.8-2.5-3A1.6 1.6 0 0112 8a1.6 1.6 0 012.5 1.5c0 1.2-1 2-2.5 3z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function PersonaArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function FallbackGuideHome() {
  const [heroEmail, setHeroEmail] = useState("");
  const [ctaEmail, setCtaEmail] = useState("");
  const [heroMediaView, setHeroMediaView] = useState<"video" | "app">("video");
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(false);
  const [devicePlatform, setDevicePlatform] = useState<DevicePlatform>("ios");
  const [signal, setSignal] = useState(100);
  const [activeIndex, setActiveIndex] = useState(0);
  const [composerText, setComposerText] = useState(composerPrompt);
  const [isTypingComposer, setIsTypingComposer] = useState(false);
  const [showTypingBubble, setShowTypingBubble] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const current = simulationTurns[activeIndex];

  useEffect(() => {
    const userAgent = window.navigator.userAgent;

    if (/Android/i.test(userAgent)) {
      setDevicePlatform("android");
      return;
    }

    if (/iPhone|iPad|iPod/i.test(userAgent)) {
      setDevicePlatform("ios");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    let signalValue = 100;

    const composerTimer = window.setTimeout(() => {
      signalValue = 100;

      const runSequence = async () => {
        for (let i = 0; !cancelled; i = (i + 1) % simulationTurns.length) {
          const next = simulationTurns[i];
          setActiveIndex(i);
          setIsTypingComposer(true);
          setComposerText("");

          for (let j = 0; j <= next.question.length && !cancelled; j += 1) {
            setComposerText(next.question.slice(0, j));
            await new Promise((resolve) => window.setTimeout(resolve, 32));
          }

          if (cancelled) {
            return;
          }

          await new Promise((resolve) => window.setTimeout(resolve, 320));
          setIsTypingComposer(false);
          setComposerText(composerPrompt);
          setShowTypingBubble(true);
          await new Promise((resolve) => window.setTimeout(resolve, 1050));
          setShowTypingBubble(false);
          await new Promise((resolve) => window.setTimeout(resolve, 2500));
        }
      };

      void runSequence();
    }, 800);

    const signalTimer = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        signalValue = Math.max(0, signalValue - 4);
        setSignal(signalValue);

        if (signalValue <= 0) {
          window.clearInterval(interval);
        }
      }, 42);
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(composerTimer);
      window.clearTimeout(signalTimer);
    };
  }, []);

  const networkState = useMemo(() => {
    if (signal > 66) {
      return { colorClass: styles.online, label: "ONLINE" };
    }

    if (signal > 20) {
      return { colorClass: styles.degraded, label: "DEGRADED" };
    }

    return { colorClass: styles.offline, label: "OFFLINE" };
  }, [signal]);

  const litBars = Math.max(0, Math.round(signal / 20));

  async function submitToApply(email: string) {
    const normalizedEmail = email.trim();

    if (normalizedEmail) {
      try {
        await fetch("/api/access/email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: normalizedEmail,
          }),
        });
      } catch {
        // Redirect even if the lightweight capture fails so the full intake remains reachable.
      }

      rememberApplicationEmail(normalizedEmail);
    }

    window.location.href = applyPath;
  }

  async function handleHeroSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitToApply(heroEmail);
  }

  async function handleCtaSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitToApply(ctaEmail);
  }

  function toggleHeroVideoPlayback() {
    const video = heroVideoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      void video.play();
      return;
    }

    video.pause();
  }

  function renderSimulationPhone(className?: string) {
    return (
      <div className={`${styles.phoneWrap} ${className ?? ""}`}>
        <div className={`${styles.phone} ${devicePlatform === "android" ? styles.phoneAndroid : styles.phoneIos}`}>
          <div className={styles.phoneScreen}>
            <div
              className={`${styles.phoneStatus} ${
                devicePlatform === "android" ? styles.phoneStatusAndroid : styles.phoneStatusIos
              }`}
            >
              <span>{devicePlatform === "android" ? "17:29" : "9:41"}</span>
              <span
                className={`${styles.phoneSignals} ${
                  devicePlatform === "android" ? styles.phoneSignalsAndroid : styles.phoneSignalsIos
                }`}
              >
                <svg aria-hidden="true" viewBox="0 0 17 11" fill="currentColor">
                  <rect y="7" width="3" height="4" rx="1" />
                  <rect x="4.5" y="5" width="3" height="6" rx="1" />
                  <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
                  <rect x="13.5" width="3" height="11" rx="1" />
                </svg>
                <svg aria-hidden="true" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.3">
                  <path d="M1 4.5C4.5 1.5 11.5 1.5 15 4.5M3.3 7C5.7 5 10.3 5 12.7 7M6 9.3c1.2-1 2.8-1 4 0" />
                </svg>
                <span className={styles.phoneBattery}>
                  <span className={styles.phoneBatteryLevel} />
                </span>
                <span className={styles.phoneBatteryPct}>43</span>
              </span>
            </div>

            <div className={styles.phonePreviewSurface}>
              <SimulationPanel
                className={styles.simHero}
                composerText={composerText}
                current={current}
                isTypingComposer={isTypingComposer}
                litBars={litBars}
                networkState={networkState}
                onSignalChange={setSignal}
                showTypingBubble={showTypingBubble}
                signal={signal}
                sliderId="hero-network-quality"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.site}>
        <header className={styles.nav} id="top">
          <Link className={styles.brand} href="#top">
            <span className={styles.brandMark}>
              <HeroMark />
            </span>
            <span>
              <span className={styles.brandName}>FallbackGuide</span>
              <span className={styles.brandTag}>Offline Survival AI</span>
            </span>
          </Link>

          <nav aria-label="Primary" className={styles.navLinks}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.navActions}>
            <a className={styles.secondaryLink} href="#demo">
              Watch how it works
            </a>
            <Link className={styles.primaryButton} href={applyPath}>
              Apply now
            </Link>
          </div>
        </header>

        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.heroEyebrow}>Offline-ready guidance for real-world emergencies</div>
            <h1 className={styles.heroTitle}>
              The signal fades.
              <br />
              Your guidance
              <br />
              <span>doesn&apos;t.</span>
            </h1>
            <p className={styles.heroLead}>
              When power, signal, or maps disappear, FallbackGuide keeps step-by-step survival help
              on your phone. No cloud, no account, no connection required.
            </p>

            <div className={styles.heroValueStrip} aria-label="What FallbackGuide helps with">
              <span>Outages</span>
              <span>Storm evacuations</span>
              <span>Off-grid travel</span>
            </div>

            <p style={{maxWidth:"50ch",fontSize:"1rem",lineHeight:1.55,marginBottom:"1.1rem"}}>
              Apply for app access with your device details and how you plan to use it.
              Looking for a local group? <a style={{textDecoration:"underline"}} href="/communities">Browse groups without applying</a>.
            </p>
            <form className={styles.signup} onSubmit={handleHeroSubmit}>
              <div className={styles.signupRow}>
                <input
                  className={styles.field}
                  onChange={(event) => setHeroEmail(event.currentTarget.value)}
                  placeholder="you@email.com"
                  required
                  type="email"
                  value={heroEmail}
                />
                <button className={styles.signupSubmit} type="submit">
                  Apply now
                </button>
              </div>
              <div className={styles.assurances}>
                <span>
                  <span className={styles.dot} />
                  Works fully offline
                </span>
                <span>
                  <span className={styles.dot} />
                  No account needed
                </span>
                <span>
                  <span className={styles.dot} />
                  iOS · Android · Web
                </span>
              </div>
            </form>

            <a className={styles.heroDemoLink} href="#demo">
              See the product flow
            </a>

            <div className={styles.heroInlinePreview}>
              <div className={styles.heroInlinePreviewHeader}>
                <span className={styles.heroInlineLabel}>Offline simulator</span>
                <span className={styles.heroInlineHint}>See how the app answers with zero bars.</span>
              </div>
              {renderSimulationPhone(styles.phoneDesktop)}
            </div>
          </div>

          <div className={styles.heroMedia}>
            <div className={styles.heroMediaTabs} role="tablist" aria-label="Hero preview mode">
              <button
                aria-selected={heroMediaView === "video"}
                className={`${styles.heroMediaTab} ${heroMediaView === "video" ? styles.heroMediaTabActive : ""}`}
                onClick={() => setHeroMediaView("video")}
                role="tab"
                type="button"
              >
                Watch video
              </button>
              <button
                aria-selected={heroMediaView === "app"}
                className={`${styles.heroMediaTab} ${heroMediaView === "app" ? styles.heroMediaTabActive : ""}`}
                onClick={() => setHeroMediaView("app")}
                role="tab"
                type="button"
              >
                App preview
              </button>
            </div>

            <div
              className={`${styles.videoCard} ${heroMediaView === "video" ? styles.mediaPanelActive : styles.mediaPanelInactive}`}
              id="demo"
            >
              <div className={styles.videoChrome}>
                <span>FallbackGuide in the field</span>
                <span>47 sec</span>
              </div>
              <div className={styles.videoViewport}>
                <div className={styles.videoStage}>
                  <button
                    aria-label={isHeroVideoPlaying ? "Pause video" : "Play video"}
                    className={`${styles.videoOverlay} ${isHeroVideoPlaying ? styles.videoOverlayHidden : ""}`}
                    onClick={toggleHeroVideoPlayback}
                    type="button"
                  >
                    <span className={styles.videoOverlayButton}>
                      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
                        <path d="M12 9.5v13l11-6.5z" fill="currentColor" />
                      </svg>
                    </span>
                    <span className={styles.videoOverlayLabel}>Play video</span>
                  </button>
                  <video
                    aria-label="FallbackGuide survival app advertisement"
                    className={styles.heroVideo}
                    controls
                    loop
                    muted
                    onPause={() => setIsHeroVideoPlaying(false)}
                    onPlay={() => setIsHeroVideoPlaying(true)}
                    playsInline
                    preload="metadata"
                    ref={heroVideoRef}
                  >
                    <source src={heroVideoPath} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>

            {renderSimulationPhone(
              `${styles.phoneMobile} ${heroMediaView === "app" ? styles.mediaPanelActive : styles.mediaPanelInactive}`,
            )}
          </div>

          <div className={styles.landscape} aria-hidden="true">
            <svg viewBox="0 0 1280 300" preserveAspectRatio="xMidYMax slice">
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
        </section>

        <section className={styles.features} id="features">
          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M2 8.5C5.5 5 18.5 5 22 8.5M5 11.5C7.5 9 16.5 9 19 11.5M8 14.5c2-1.8 6-1.8 8 0M12 18.5v.01" strokeLinecap="round" />
                  <path d="M2 3l19 19" />
                </svg>
              </span>
              <h3 className={styles.cardTitle}>Works Offline</h3>
            </div>
            <p className={styles.cardBody}>
              Use it during outages, storms, travel, or anywhere the internet is gone. The local
              model is already on your device.
            </p>
          </article>

          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>
                <PhoneMenuIcon kind="list" />
              </span>
              <h3 className={styles.cardTitle}>Local Survival AI</h3>
            </div>
            <p className={styles.cardBody}>
              A private survival model trained on preparedness knowledge, built to help directly on
              your phone.
            </p>
          </article>

          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>
                <PhoneMenuIcon kind="chat" />
              </span>
              <h3 className={styles.cardTitle}>Private by Design</h3>
            </div>
            <p className={styles.cardBody}>
              Your questions stay on your phone. No cloud processing, no sharing, and no tracking
              layered on top.
            </p>
          </article>
        </section>

        <section className={styles.who} id="who">
          <div className={styles.whoHead}>
            <span className={`${styles.eyebrow} ${styles.eyebrowTint}`}>Who it&apos;s for</span>
            <h2 className={styles.whoTitle}>Made for the way you already live</h2>
            <p className={styles.whoLead}>Whoever you are, it meets you where the grid can&apos;t.</p>
          </div>

          <div className={styles.personaGrid}>
            {personas.map((persona) => (
              <article className={styles.persona} key={persona.title}>
                <div className={styles.personaImage}>
                  <Image alt={persona.alt} height={800} src={persona.image} width={1200} />
                </div>
                <div className={styles.personaBody}>
                  <h3 className={styles.personaTitle}>{persona.title}</h3>
                  <p className={styles.personaDesc}>{persona.body}</p>
                </div>
              </article>
            ))}

            <Link className={`${styles.persona} ${styles.personaCta}`} href="#access">
              <span className={styles.personaCtaIcon}>
                <PersonaArrow />
              </span>
              <h3>…and that&apos;s you, too.</h3>
              <p>Whoever relies on staying ready — apply now and get the right install path.</p>
              <span className={styles.personaGo}>Apply now →</span>
            </Link>
          </div>
        </section>

        <section className={styles.communitySection} id="community">
          <div className={styles.communityIntro}>
            <div>
              <span className={`${styles.eyebrow} ${styles.eyebrowTint}`}>Community resources</span>
              <h2 className={styles.communityTitle}>Preparedness gets stronger when it&apos;s shared.</h2>
              <p className={styles.communityLead}>
                The core launch is the offline survival assistant. Around it, we&apos;re keeping the
                broader community resource layer visible so people can find practical local entry
                points, real groups, and trusted hubs when they want them.
              </p>
            </div>

            <div className={styles.communityStats}>
              <article className={styles.communityStat}>
                <strong>{communityCities.length}</strong>
                <span>metros mapped</span>
              </article>
              <article className={styles.communityStat}>
                <strong>{communityDefinitions.length}</strong>
                <span>community types</span>
              </article>
              <article className={styles.communityStat}>
                <strong>{nationalHubs.length}</strong>
                <span>national hubs</span>
              </article>
            </div>
          </div>

          <div className={styles.communityPanels}>
            <article className={styles.communityFeatureCard}>
              <h3>Find your local resilience circle</h3>
              <p>
                Browse the transferred community directory for preppers, homesteaders, off-gridders,
                self-reliance groups, and the mutual-aid networks that matter most when systems fail.
              </p>
              <div className={styles.communityFeatureActions}>
                <Link className={styles.primaryButton} href="/communities">
                  Open community directory
                </Link>
                <Link className={styles.secondaryLink} href="/apply">
                  Apply as a community lead
                </Link>
              </div>
            </article>

            <article className={styles.communityFeatureCard}>
              <h3>Future additions planned</h3>
              <p>
                The phone-first offline assistant is the current product. Broader platform additions
                may come later as the product expands.
              </p>
              <ul className={styles.communityBullets}>
                <li>Cached maps</li>
                <li>Desktop support</li>
                <li>Expanded local guide layers</li>
              </ul>
            </article>
          </div>

          <div className={styles.communityRoutes}>
            {featuredCommunities.map((city) => (
              <Link className={styles.communityRouteCard} href={`/communities/${city.slug}`} key={city.slug}>
                <span className={styles.communityRouteLabel}>Community guide</span>
                <h3>
                  {city.city}, {city.state}
                </h3>
                <p>
                  Local search routes for preparedness, homesteading, off-grid, and mutual-aid
                  communities.
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.cta} id="access">
          <svg className={styles.ctaHills} viewBox="0 0 1280 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d="M0 120 Q300 70 640 108 T1280 120 V220 H0 Z" fill="#C8410F" />
            <path d="M0 165 Q320 120 640 158 T1280 172 V220 H0 Z" fill="#B23A0D" />
          </svg>

          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Apply now</h2>
            <p className={styles.ctaLead}>
              Start the active application flow and we&apos;ll review the right platform fit.
            </p>

            <form className={styles.signup} onSubmit={handleCtaSubmit}>
              <div className={`${styles.signupRow} ${styles.ctaSignupRow}`}>
                <input
                  className={`${styles.field} ${styles.ctaField}`}
                  onChange={(event) => setCtaEmail(event.currentTarget.value)}
                  placeholder="you@email.com"
                  required
                  type="email"
                  value={ctaEmail}
                />
                <button className={styles.ctaSubmit} type="submit">
                  Apply now
                </button>
              </div>
              <p className={styles.ctaNote}>We&apos;ll never spam you. Unsubscribe anytime.</p>
            </form>
          </div>
        </section>

        <TakeawayPlan />
      <footer className={styles.footer}>
          <span className={styles.brand}>
            <span className={styles.footerMark}>
              <BookMark />
            </span>
            <span>
              <span className={styles.footerName}>FallbackGuide</span>
              <span className={styles.footerTag}>Offline Survival AI</span>
            </span>
          </span>
          <div className={styles.footerMeta}>
            <nav aria-label="Legal" className={styles.footerLinks}>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/communities">Communities</Link>
              <a href="https://x.com/fallbackguide" rel="noreferrer" target="_blank">
                @fallbackguide
              </a>
            </nav>
            <span className={styles.footerLegal}>© 2026 FallbackGuide. Built for the disconnected.</span>
          </div>
        </footer>
      </div>
    </main>
  );
}

function barsFromSignal(litBars: number) {
  return [0, 1, 2, 3, 4].map((index) => index < litBars);
}

function SimulationPanel({
  className,
  composerText,
  current,
  isTypingComposer,
  litBars,
  networkState,
  onSignalChange,
  showTypingBubble,
  signal,
  sliderId,
}: SimulationPanelProps) {
  return (
    <div className={className ? `${styles.sim} ${className}` : styles.sim}>
      <div className={styles.simBar}>
        <span className={styles.simBrand}>
          FALLBACKGUIDE
          <small>OFFLINE SURVIVAL AI</small>
        </span>
        <span className={styles.simScenario}>
          <strong>{current.scenarioTitle}</strong>
          <small>
            {current.scenarioContext} · {current.step}/{current.totalSteps}
          </small>
        </span>
        <span className={styles.simConn}>
          <i />
          NO CONNECTION
        </span>
      </div>

      <div className={styles.simStream}>
        <div className={`${styles.simSlot} ${styles.simSlotQuestion}`}>
          <div className={`${styles.simMsg} ${styles.simQuestion}`}>
            <span className={`${styles.simAvatar} ${styles.simAvatarQuestion}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1" />
              </svg>
            </span>
            <span className={`${styles.simBubble} ${styles.simBubbleQuestion}`}>{current.question}</span>
          </div>
        </div>

        <div className={`${styles.simSlot} ${styles.simSlotAnswer}`}>
          {showTypingBubble ? (
            <div className={styles.simTyping}>
              <i />
              <i />
              <i />
            </div>
          ) : (
            <div className={`${styles.simMsg} ${styles.simAnswer}`}>
              <span className={`${styles.simAvatar} ${styles.simAvatarAnswer}`}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M2 2l20 20M8.5 16.5a5 5 0 015-1M5 12.5a10 10 0 018-2.3" />
                </svg>
              </span>
              <span className={`${styles.simBubble} ${styles.simBubbleAnswer}`}>{current.answer}</span>
            </div>
          )}
        </div>
      </div>

      <div className={styles.simComposer}>
        <span className={styles.simComposerText}>
          {composerText}
          {isTypingComposer ? <i className={styles.simCaret} /> : null}
        </span>
        <span className={styles.simSend}>
          <SendIcon />
        </span>
      </div>

      <div className={styles.simConsole}>
        <div className={styles.simRow}>
          <span className={styles.simLabel}>NETWORK</span>
          <span className={styles.simBars}>
            {barsFromSignal(litBars).map((active, index) => (
              <i
                className={active ? networkState.colorClass : styles.barOff}
                key={index}
                style={{ height: `${6 + index * 3}px` }}
              />
            ))}
          </span>
          <span className={`${styles.simNet} ${networkState.colorClass}`}>{networkState.label}</span>
        </div>

        <div className={styles.simRowSecondary}>
          <span className={styles.simLabel}>GUIDANCE AVAILABLE</span>
          <span className={styles.simNetStatic}>100%</span>
        </div>

        <div className={styles.simMeter}>
          <i />
        </div>

        <label className={styles.simHint} htmlFor={sliderId}>
          DRAG TO CUT THE SIGNAL — GUIDANCE HOLDS →
        </label>
        <input
          aria-label="Network quality"
          className={styles.simSlider}
          id={sliderId}
          max="100"
          min="0"
          onChange={(event) => onSignalChange(Number(event.currentTarget.value))}
          type="range"
          value={signal}
        />
      </div>
    </div>
  );
}
