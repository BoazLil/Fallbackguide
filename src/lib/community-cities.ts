export type CommunityCity = {
  city: string;
  state: string;
  slug: string;
  region: string;
  localSubreddit?: string;
};

export const communityCities: CommunityCity[] = [
  { city: "New York City", state: "New York", slug: "new-york-city", region: "Northeast", localSubreddit: "https://www.reddit.com/r/nyc/" },
  { city: "Los Angeles", state: "California", slug: "los-angeles", region: "West", localSubreddit: "https://www.reddit.com/r/LosAngeles/" },
  { city: "Chicago", state: "Illinois", slug: "chicago", region: "Midwest", localSubreddit: "https://www.reddit.com/r/chicago/" },
  { city: "Houston", state: "Texas", slug: "houston", region: "South", localSubreddit: "https://www.reddit.com/r/houston/" },
  { city: "Phoenix", state: "Arizona", slug: "phoenix", region: "West", localSubreddit: "https://www.reddit.com/r/phoenix/" },
  { city: "Philadelphia", state: "Pennsylvania", slug: "philadelphia", region: "Northeast", localSubreddit: "https://www.reddit.com/r/philadelphia/" },
  { city: "San Antonio", state: "Texas", slug: "san-antonio", region: "South", localSubreddit: "https://www.reddit.com/r/sanantonio/" },
  { city: "San Diego", state: "California", slug: "san-diego", region: "West", localSubreddit: "https://www.reddit.com/r/sandiego/" },
  { city: "Dallas", state: "Texas", slug: "dallas", region: "South", localSubreddit: "https://www.reddit.com/r/Dallas/" },
  { city: "San Jose", state: "California", slug: "san-jose", region: "West", localSubreddit: "https://www.reddit.com/r/SanJose/" },
  { city: "Austin", state: "Texas", slug: "austin", region: "South", localSubreddit: "https://www.reddit.com/r/Austin/" },
  { city: "Jacksonville", state: "Florida", slug: "jacksonville", region: "South", localSubreddit: "https://www.reddit.com/r/jacksonville/" },
  { city: "Fort Worth", state: "Texas", slug: "fort-worth", region: "South", localSubreddit: "https://www.reddit.com/r/FortWorth/" },
  { city: "Columbus", state: "Ohio", slug: "columbus", region: "Midwest", localSubreddit: "https://www.reddit.com/r/Columbus/" },
  { city: "Indianapolis", state: "Indiana", slug: "indianapolis", region: "Midwest", localSubreddit: "https://www.reddit.com/r/indianapolis/" },
  { city: "Charlotte", state: "North Carolina", slug: "charlotte", region: "South", localSubreddit: "https://www.reddit.com/r/Charlotte/" },
  { city: "San Francisco", state: "California", slug: "san-francisco", region: "West", localSubreddit: "https://www.reddit.com/r/sanfrancisco/" },
  { city: "Seattle", state: "Washington", slug: "seattle", region: "West", localSubreddit: "https://www.reddit.com/r/Seattle/" },
  { city: "Denver", state: "Colorado", slug: "denver", region: "West", localSubreddit: "https://www.reddit.com/r/Denver/" },
  { city: "Washington", state: "District of Columbia", slug: "washington-dc", region: "South", localSubreddit: "https://www.reddit.com/r/washingtondc/" },
  { city: "Nashville", state: "Tennessee", slug: "nashville", region: "South", localSubreddit: "https://www.reddit.com/r/nashville/" },
  { city: "Oklahoma City", state: "Oklahoma", slug: "oklahoma-city", region: "South", localSubreddit: "https://www.reddit.com/r/okc/" },
  { city: "El Paso", state: "Texas", slug: "el-paso", region: "South", localSubreddit: "https://www.reddit.com/r/elpaso/" },
  { city: "Boston", state: "Massachusetts", slug: "boston", region: "Northeast", localSubreddit: "https://www.reddit.com/r/boston/" },
  { city: "Portland", state: "Oregon", slug: "portland", region: "West", localSubreddit: "https://www.reddit.com/r/Portland/" },
];

export function getCommunityCity(slug: string) {
  return communityCities.find((city) => city.slug === slug);
}

export function buildSearchLinks(city: CommunityCity) {
  const place = `${city.city}, ${city.state}`;
  const encodedPlace = encodeURIComponent(place);

  return [
    {
      title: "Reddit: prepper communities",
      href: `https://www.reddit.com/search/?q=${encodedPlace}%20preppers`,
      note: `Search Reddit for prepper groups and threads around ${place}.`,
    },
    {
      title: "Reddit: homesteading communities",
      href: `https://www.reddit.com/search/?q=${encodedPlace}%20homesteading`,
      note: `Find local homesteading discussion, buy/sell tips, and nearby land-use conversations.`,
    },
    {
      title: "Facebook groups: preppers",
      href: `https://www.facebook.com/search/groups?q=${encodedPlace}%20preppers`,
      note: `Look for private and public Facebook groups focused on preparedness in ${place}.`,
    },
    {
      title: "Facebook groups: homesteading / off-grid",
      href: `https://www.facebook.com/search/groups?q=${encodedPlace}%20homesteading%20off-grid`,
      note: `Surface local off-grid, backyard food, resilience, and mutual-aid groups.`,
    },
    {
      title: "Web search: off-grid community",
      href: `https://www.google.com/search?q=${encodedPlace}%20off-grid%20community`,
      note: `Catch independent forums, Discords, blogs, event listings, and regional directories.`,
    },
    {
      title: "Web search: mutual aid / emergency readiness",
      href: `https://www.google.com/search?q=${encodedPlace}%20mutual%20aid%20emergency%20preparedness`,
      note: `Useful for city-level resilience networks that are not labeled as prepper groups.`,
    },
  ];
}
