"use client";

import { useMemo, useState } from "react";

import {
  buildSearchLinks,
  communityCities,
  communityDefinitions,
  nationalHubs,
  regionLabels,
  type RegionCode,
} from "@/lib/community-cities";

const allRegionOptions: Array<"ALL" | RegionCode> = ["ALL", "NE", "S", "MW", "MTN", "PAC"];

const definitionToneClass: Record<string, string> = {
  PREP: "fd-def-prep",
  HMSTD: "fd-def-hmstd",
  OFFGRD: "fd-def-offgrd",
  SRVL: "fd-def-srvl",
  PERMA: "fd-def-perma",
  AID: "fd-def-aid",
};

const regionToneClass: Record<RegionCode, string> = {
  NE: "fd-region-ne",
  S: "fd-region-s",
  MW: "fd-region-mw",
  MTN: "fd-region-mtn",
  PAC: "fd-region-pac",
};

export function CommunityDirectory() {
  const [activeRegion, setActiveRegion] = useState<"ALL" | RegionCode>("ALL");
  const [query, setQuery] = useState("");
  const totalDirectoryLinks = useMemo(() => {
    return (
      nationalHubs.length +
      communityCities.reduce((total, city) => {
        const links = buildSearchLinks(city);
        return total + links.public.length + links.gated.length + links.blocked.length;
      }, 0)
    );
  }, []);
  const accessibleNationalHubs = useMemo(
    () => nationalHubs.filter((hub) => hub.access === "public"),
    [],
  );
  const blockedNationalHubs = useMemo(
    () => nationalHubs.filter((hub) => hub.access === "blocked"),
    [],
  );

  const filteredCities = useMemo(() => {
    return communityCities.filter((city) => {
      if (activeRegion !== "ALL" && city.region !== activeRegion) {
        return false;
      }

      if (!query.trim()) {
        return true;
      }

      const haystack = `${city.city} ${city.state} ${regionLabels[city.region]}`.toLowerCase();
      return haystack.includes(query.trim().toLowerCase());
    });
  }, [activeRegion, query]);

  return (
    <main className="field-directory">
      <header className="fd-hero">
        <div className="fd-topo" aria-hidden="true" />
        <div className="wrap fd-inner">
          <div className="fd-eyebrow">Field Directory · Self-Reliance Communities</div>
          <h1>
            Find your people <em>before</em> you need them.
          </h1>
          <p className="fd-lede">
            A living map of where preppers, homesteaders, off-gridders, and neighbors organize online
            — sorted by city, with the reliable open links kept separate from the ones that ask you to
            sign in.
          </p>
          <div className="fd-lede" style={{fontSize:"1rem",lineHeight:1.6}}>
            <strong>Can I join a group?</strong> Anyone can browse this directory. Each organizer sets its own rules.
            Check the group’s location, age limits and training requirements before signing up.
            <div style={{marginTop:".75rem"}}>Need an offline guide on your phone? <a style={{textDecoration:"underline"}} href="/apply">Apply for FallbackGuide app access</a>. This is separate from group membership.</div>
          </div>
          <div className="fd-coord">SCOPE: 60 U.S. METROS · CATEGORIES: 6 · UPDATED: JULY 2026</div>
          <div className="fd-stats" aria-label="Directory stats">
            <article className="fd-stat-card">
              <strong>{communityCities.length}</strong>
              <span>metros covered</span>
            </article>
            <article className="fd-stat-card">
              <strong>{communityDefinitions.length}</strong>
              <span>community types</span>
            </article>
            <article className="fd-stat-card">
              <strong>{nationalHubs.length}</strong>
              <span>national hubs</span>
            </article>
            <article className="fd-stat-card">
              <strong>{totalDirectoryLinks}</strong>
              <span>outbound links</span>
            </article>
          </div>
        </div>
      </header>

      <section className="fd-section" id="what">
        <div className="wrap">
          <div className="fd-sec-head">
            <span className="fd-sec-num">01</span>
            <h2>Who&apos;s in these communities</h2>
          </div>
          <p className="fd-sec-note">
            Plain-language definitions, because the labels overlap and none of them mean what a
            headline thinks they mean.
          </p>
          <div className="fd-defs">
            {communityDefinitions.map((item) => (
              <article className={`fd-def ${definitionToneClass[item.tag] ?? ""}`} key={item.tag}>
                <h3>
                  {item.name}
                  <span className="fd-tag">{item.tag}</span>
                </h3>
                <p>{item.definition}</p>
                <div className="fd-find">
                  SEARCH: <b>{item.find}</b>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fd-section" id="national">
        <div className="wrap">
          <div className="fd-sec-head">
            <span className="fd-sec-num">02</span>
            <h2>National hubs — verified by access status</h2>
          </div>
          <p className="fd-sec-note">
            The public ones are safe to browse directly. The blocked ones may exist, but they did not
            expose readable pages from the audit environment, so they are not labeled as open.
          </p>
          <div className="fd-national">
            {accessibleNationalHubs.map((hub) => (
              <a href={hub.url} key={hub.name} rel="noreferrer" target="_blank">
                <span className="fd-kind">{hub.kind}</span>
                <span className="fd-name">{hub.name}</span>
                <span className="fd-desc">{hub.description}</span>
              </a>
            ))}
          </div>
          <div className="fd-audit-block">
            <h3>Blocked or anti-bot in the audit environment</h3>
            <div className="fd-links fd-links-blocked">
              {blockedNationalHubs.map((hub) => (
                <a href={hub.url} key={hub.name} rel="noreferrer" target="_blank">
                  {hub.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fd-section" id="cities">
        <div className="wrap">
          <div className="fd-sec-head">
            <span className="fd-sec-num">03</span>
            <h2>The city directory</h2>
          </div>
          <p className="fd-sec-note">
            Tap a city to open its guide. Links are split into what you can read without signing in and
            what may prompt a login, so you always know before you click.
          </p>

          <div className="fd-controls">
            <label className="fd-search">
              <input
                aria-label="Search cities"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a city or state…"
                type="search"
                value={query}
              />
            </label>
            <div className="fd-filters" role="group" aria-label="Filter by region">
              {allRegionOptions.map((code) => (
                <button
                  aria-pressed={activeRegion === code}
                  className={`fd-chip ${code === "ALL" ? "fd-chip-all" : regionToneClass[code]}`}
                  key={code}
                  onClick={() => setActiveRegion(code)}
                  type="button"
                >
                  {code === "ALL" ? "All regions" : regionLabels[code]}
                </button>
              ))}
            </div>
          </div>

          <div className="fd-legend">
            <span>
              <span className="fd-dot fd-open" />
              Verified public
            </span>
            <span>
              <span className="fd-dot fd-gated" />
              Login-gated
            </span>
            <span>
              <span className="fd-dot fd-blocked" />
              Blocked or unverifiable
            </span>
          </div>

          <div className="fd-count">
            {filteredCities.length} {filteredCities.length === 1 ? "city" : "cities"} shown
          </div>

          <div className="fd-grid">
            {filteredCities.length ? (
              filteredCities.map((city, index) => {
                const links = buildSearchLinks(city);
                return (
                  <details className={`fd-station ${regionToneClass[city.region]}`} key={`${city.city}-${city.state}`}>
                    <summary>
                      <div>
                        <h3>{city.city}</h3>
                        <div className="fd-st">
                          {city.state} · <span className="fd-region-pill">{regionLabels[city.region]}</span>
                        </div>
                      </div>
                      <div className="fd-node mono">
                        NODE {String(index + 1).padStart(3, "0")}
                        <br />
                        {city.region}
                      </div>
                    </summary>

                    <div className="fd-guide">
                      <p className="fd-orient">
                        Start with the public search links first, then move into gated platforms only if
                        the open web confirms there is a real local community worth following.
                      </p>

                      <div className="fd-lgroup">
                        <div className="fd-h">
                          <span className="fd-dot fd-open" />
                          Verified public
                        </div>
                        <div className="fd-links">
                          {links.public.map((link) => (
                            <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="fd-lgroup gated">
                        <div className="fd-h">
                          <span className="fd-dot fd-gated" />
                          Login-gated
                        </div>
                        <div className="fd-links">
                          {links.gated.map((link) => (
                            <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="fd-lgroup blocked">
                        <div className="fd-h">
                          <span className="fd-dot fd-blocked" />
                          Blocked or unverifiable
                        </div>
                        <div className="fd-links">
                          {links.blocked.map((link) => (
                            <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      <p className="fd-editor">
                        <b>Editor&apos;s note:</b> replace this with a true {city.city} guide once written —
                        verified local groups, meetups, and land/water notes for the area.
                      </p>
                    </div>
                  </details>
                );
              })
            ) : (
              <div className="fd-empty">No match. Try a state abbreviation, or reset the region filter.</div>
            )}
          </div>
        </div>
      </section>

      <section className="fd-section" id="vet">
        <div className="wrap">
          <div className="fd-sec-head">
            <span className="fd-sec-num">04</span>
            <h2>Read a community before you join it</h2>
          </div>
          <p className="fd-sec-note">
            Online groups range from genuinely useful to gatekept, scammy, or extreme. A few minutes of
            reading usually tells you which.
          </p>
          <div className="fd-vet">
            {[
              ["CHECK 01", "Is it alive?", "Look at the last few posts. Real questions answered this week beat 40,000 members and silence since 2021."],
              ["CHECK 02", "Skills or fear?", "The good ones trade knowledge — canning, water, solar, gardens, first aid. Walk away from groups that mostly sell dread."],
              ["CHECK 03", "Who's welcome?", "Healthy communities welcome beginners and disagreement. Watch for gatekeeping, purity tests, or hostility to outsiders."],
              ["CHECK 04", "Meet in daylight", "Going from online to in-person? Meet in public first, tell someone where you'll be, and let trust build slowly."],
            ].map(([num, title, copy]) => (
              <div className="fd-step" key={num}>
                <div className="fd-step-num">{num}</div>
                <h4>{title}</h4>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="fd-footer">
        <div className="wrap fd-footer-wrap">
          <div className="fd-maint">
            <h4>Maintainer notes</h4>
            <p>
              July 2026 audit result: direct Reddit links were blocked from the current environment,
              Facebook and Meetup were gated, and only a subset of the national forums were fully public.
            </p>
            <p>
              The strongest version of this directory is your own writing: use the city guide template
              to publish a real guide per city, then swap the editor note for that finished guide.
            </p>
            <p className="mono">
              TEMPLATE: <a href="/city-guide-template.md">/city-guide-template.md</a>
            </p>
            <p className="mono">
              LEGAL: <a href="/privacy">/privacy</a> · <a href="/terms">/terms</a> ·{" "}
              <a href="https://x.com/fallbackguide" rel="noreferrer" target="_blank">
                @fallbackguide
              </a>
            </p>
          </div>
          <div className="fd-maint">
            <h4>Why this exists</h4>
            <p>
              Resilience is mostly relationships built ahead of time — a neighbor with a generator,
              someone who knows the land, a group that shares a harvest.
            </p>
            <p className="mono">STAY FOUND. // BUILD THE NETWORK EARLY.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
