import Link from "next/link";

import { communityCities } from "@/lib/community-cities";

export default function CommunitiesPage() {
  return (
    <main className="communities-shell">
      <section className="communities-hero">
        <div className="wrap">
          <p className="eyebrow">US community directory</p>
          <h1>Find preparedness, homesteading, and off-grid communities by city.</h1>
          <p className="communities-lede">
            Start with the biggest US cities and jump into relevant local online communities. Each city
            page gives you direct links into Reddit, Facebook group discovery, and broader web searches
            for preppers, homesteaders, off-griders, and adjacent resilience circles.
          </p>
          <p className="communities-meta">
            Initial city set is based on the largest US cities by population. Search links are used on
            purpose so the directory stays useful even when individual group URLs change.
          </p>
        </div>
      </section>

      <section className="communities-grid-section">
        <div className="wrap">
          <div className="communities-grid">
            {communityCities.map((city, index) => (
              <Link className="community-card" href={`/communities/${city.slug}`} key={city.slug}>
                <span className="community-rank mono">#{index + 1}</span>
                <h2>
                  {city.city}, {city.state}
                </h2>
                <p>{city.region} region community links</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
