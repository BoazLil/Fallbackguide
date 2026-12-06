import Link from "next/link";
import { notFound } from "next/navigation";

import { buildSearchLinks, communityCities, getCommunityCity, regionLabels } from "@/lib/community-cities";

export function generateStaticParams() {
  return communityCities.map((city) => ({ slug: city.slug }));
}

export default async function CommunityCityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getCommunityCity(slug);

  if (!city) {
    notFound();
  }

  const links = buildSearchLinks(city);

  return (
    <main className="communities-shell">
      <section className="communities-hero city-hero">
        <div className="wrap">
          <Link className="back-link mono" href="/communities">
            ← Back to all cities
          </Link>
          <p className="eyebrow">Local resilience directory</p>
          <h1>
            {city.city}, {city.state}
          </h1>
          <p className="communities-lede">
            Use these links to find preparedness-minded people nearby: preppers, homesteaders,
            off-griders, mutual-aid organizers, self-reliance circles, and adjacent local communities.
          </p>
          <p className="communities-meta">{regionLabels[city.region]} region</p>
          <a
            className="btn primary"
            href={links.public[0]?.url || "/communities"}
            rel="noreferrer"
            target={links.public[0]?.url ? "_blank" : undefined}
          >
            Start with public search
          </a>
        </div>
      </section>

      <section className="communities-links-section">
        <div className="wrap">
          <div className="community-links-grid">
            <div className="community-link-card">
              <h2>Verified public</h2>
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
    </main>
  );
}
