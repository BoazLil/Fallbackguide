import Link from "next/link";
import { notFound } from "next/navigation";

import { buildSearchLinks, communityCities, getCommunityCity } from "@/lib/community-cities";

export function generateStaticParams() {
  return communityCities.map((city) => ({ slug: city.slug }));
}

export default function CommunityCityPage({ params }: { params: { slug: string } }) {
  const city = getCommunityCity(params.slug);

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
          {city.localSubreddit ? (
            <a className="btn primary" href={city.localSubreddit} rel="noreferrer" target="_blank">
              Open the local subreddit
            </a>
          ) : null}
        </div>
      </section>

      <section className="communities-links-section">
        <div className="wrap">
          <div className="community-links-grid">
            {links.map((link) => (
              <a className="community-link-card" href={link.href} key={link.title} rel="noreferrer" target="_blank">
                <h2>{link.title}</h2>
                <p>{link.note}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
