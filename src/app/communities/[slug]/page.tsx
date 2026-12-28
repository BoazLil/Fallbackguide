import Link from "next/link";
import { notFound } from "next/navigation";

import { buildSearchLinks, communityCities, getCommunityCity, regionLabels } from "@/lib/community-cities";

export function generateStaticParams() {
  return communityCities.map((city) => ({ slug: city.slug }));
}

const regional: Record<string, {title:string; intro:string; label:string; url:string; question:string}> = {
  austin: {
    title: "Austin preparedness groups: Ready Together or CERT?",
    intro: "Choose Austin’s free Ready Together class for household basics or multi-day CERT training for hands-on practice. Check the city’s schedule before you register.",
    label: "Compare Austin classes and registration",
    url: "https://www.austintexas.gov/ready-central-texas/education-and-training",
    question: "Bringing a neighbor? Ready Together covers what to keep in a kit and how to make a plan together. For Community Emergency Response Team (CERT) training, check that you can attend all sessions. If the last listed class has passed, use the city’s training request form to ask about the next one."
  },
  nyc: {
    title: "NYC preparedness groups and volunteer training",
    intro: "For a structured volunteer group in New York City, start with NYC Emergency Management’s Community Emergency Response Team (CERT) program. Applicants attend a virtual orientation before basic training. The city explains eligibility, screening and course requirements on its enrollment page.",
    label: "Review NYC CERT requirements and orientation",
    url: "https://www.nyc.gov/site/em/volunteer/nyc-cert-join.page",
    question: "Looking for a smaller commitment? Search by borough and neighborhood. Ask whether the next event is a public introduction or a meeting for trained volunteers before you go."
  }
};

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const city=getCommunityCity(slug);
  if(!city) return {};
  return {title:(regional[slug]?.title ?? (city.city + ", " + city.state + " preparedness community directory")) + " | FallbackGuide",
    description:regional[slug]?.intro.split(". ").slice(0,2).join(". ") ?? ("Find public search links for local preparedness, homesteading and mutual aid in " + city.city + ", " + city.state + ".")};
}

export default async function CommunityCityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getCommunityCity(slug);

  if (!city) {
    notFound();
  }

  const links = buildSearchLinks(city);
  const area = regional[slug];

  return (
    <main className="communities-shell">
      <section className="communities-hero city-hero">
        <div className="wrap">
          <Link className="back-link mono" href="/communities">
            ← Back to all cities
          </Link>
          <p className="eyebrow">Local resilience directory</p>
          <h1>
            {area?.title ?? (city.city + ", " + city.state)}
          </h1>
          {area ? <>
            <p className="communities-lede">{area.intro}</p>
            <p style={{maxWidth:"62ch", lineHeight:1.65, margin:"1em 0"}}>{area.question}</p>
          </> : <p className="communities-lede">Search for preparedness groups, homesteaders and mutual aid networks near {city.city}. Check who runs each group and whether it has a recent public meeting before sharing contact details.</p>}
          <p className="communities-meta">{regionLabels[city.region]} region</p>
          <a
            className="btn primary"
            href={area?.url || links.public[0]?.url || "/communities"}
            rel="noreferrer"
            target={links.public[0]?.url ? "_blank" : undefined}
          >
            {area?.label ?? "Start with public search"}
          </a>
        </div>
      </section>

      <section className="communities-links-section">
        <div className="wrap">
          <div className="community-links-grid">
            <div className="community-link-card">
              <h2>Public search links</h2>
              <div className="fd-links">
                {links.public.map((link) => (
                  <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="community-link-card">
              <h2>Login-gated</h2>
              <div className="fd-links">
                {links.gated.map((link) => (
                  <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="community-link-card">
              <h2>Blocked or unverifiable</h2>
              <div className="fd-links">
                {links.blocked.map((link) => (
                  <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {area && <aside className="wrap" style={{paddingBlock:"2rem",lineHeight:1.65}}>
        <h2>Before your first meeting</h2>
        <p>Save the address, start time and organizer’s public contact offline. For a paper backup, use the contact sheet checklist on the <Link href="/#takeaway-plan" style={{textDecoration:"underline"}}>FallbackGuide home page</Link>.</p>
      </aside>}
    </main>
  );
}
