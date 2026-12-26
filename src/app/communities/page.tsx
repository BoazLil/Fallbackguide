export const metadata = {
  title: "Find local preparedness groups by city | FallbackGuide",
  description: "Compare public training options and community search links. Start with Austin, New York City or Seattle, or browse the city directory."
};

import { CommunityDirectory } from "@/components/community-directory";

export default function CommunitiesPage() {
  return <>
    <CommunityDirectory />
    <nav className="wrap" aria-label="Local training guides" style={{paddingBlock:"2rem",display:"flex",flexWrap:"wrap",gap:"1.5rem",textDecoration:"underline"}}>
      <a href="/communities/austin">Austin preparedness classes</a>
      <a href="/communities/nyc">NYC volunteer training</a>
      <a href="/guides/seattle-preparedness-groups">Seattle neighborhood groups</a>
    </nav>
  </>;
}
