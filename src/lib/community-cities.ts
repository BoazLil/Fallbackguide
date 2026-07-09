export type RegionCode = "NE" | "S" | "MW" | "MTN" | "PAC";

export type LinkAccess = "public" | "gated" | "blocked";

export type CommunityDefinition = {
  definition: string;
  find: string;
  name: string;
  tag: string;
};

export type DirectoryLink = {
  access: LinkAccess;
  label: string;
  note?: string;
  url: string;
};

export type NationalHub = DirectoryLink & {
  description: string;
  kind: string;
  name: string;
};

export type CommunityCity = {
  city: string;
  region: RegionCode;
  slug: string;
  state: string;
};

export const regionLabels: Record<RegionCode, string> = {
  NE: "Northeast",
  S: "South",
  MW: "Midwest",
  MTN: "Mountain West",
  PAC: "Pacific West",
};

export const communityDefinitions: CommunityDefinition[] = [
  {
    name: "Preppers",
    tag: "PREP",
    definition:
      "People who prepare for disruptions — storms, outages, job loss, and supply problems — with food, water, reserves, and practical skills.",
    find: "prepping, preparedness, emergency preparedness",
  },
  {
    name: "Homesteaders",
    tag: "HMSTD",
    definition:
      "People producing more of their own food and goods — gardens, chickens, canning, bread, and repair. Not necessarily rural.",
    find: "homestead, urban homestead, backyard chickens",
  },
  {
    name: "Off-gridders",
    tag: "OFFGRD",
    definition:
      "People cutting dependence on utilities through their own power, water, and waste systems. Some go fully independent, most do it in parts.",
    find: "off grid, solar, rainwater, tiny home",
  },
  {
    name: "Survivalists",
    tag: "SRVL",
    definition:
      "Skills-first preparedness — wilderness skills, navigation, first aid, and staying functional when systems don't.",
    find: "survival, bushcraft, wilderness first aid",
  },
  {
    name: "Permaculture & self-sufficiency",
    tag: "PERMA",
    definition:
      "Land and lifestyle design aimed at resilience, regeneration, and low-input systems like food forests, water capture, and soil health.",
    find: "permaculture, self sufficiency, food forest",
  },
  {
    name: "Mutual aid & neighbors",
    tag: "AID",
    definition:
      "Neighbor-to-neighbor networks that share rides, tools, food, labor, and crisis support. Often the most useful and least ideological way in.",
    find: "mutual aid, neighborhood, Nextdoor",
  },
];

export const nationalHubs: NationalHub[] = [
  {
    access: "blocked",
    description: "Large general prepping community, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/preppers",
    name: "r/preppers",
    note: "Audit returned HTTP 403 in July 2026.",
    url: "https://www.reddit.com/r/preppers/",
  },
  {
    access: "blocked",
    description: "Preparedness, beginner-friendly, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/TwoXPreppers",
    name: "r/TwoXPreppers",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/TwoXPreppers/",
  },
  {
    access: "blocked",
    description: "Homesteading, land, animals, food, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/homestead",
    name: "r/homestead",
    note: "Audit returned HTTP 403 in July 2026.",
    url: "https://www.reddit.com/r/homestead/",
  },
  {
    access: "blocked",
    description: "Sister homesteading community, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/homesteading",
    name: "r/homesteading",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/homesteading/",
  },
  {
    access: "blocked",
    description: "Off-grid living and systems, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/offgrid",
    name: "r/offgrid",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/offgrid/",
  },
  {
    access: "blocked",
    description: "Skills and independence, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/selfreliance",
    name: "r/selfreliance",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/selfreliance/",
  },
  {
    access: "blocked",
    description: "Wilderness and survival skills, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/Survival",
    name: "r/Survival",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/Survival/",
  },
  {
    access: "blocked",
    description: "Regenerative land design, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/Permaculture",
    name: "r/Permaculture",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/Permaculture/",
  },
  {
    access: "blocked",
    description: "Food preservation community, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/canning",
    name: "r/canning",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/canning/",
  },
  {
    access: "blocked",
    description: "Growing your own food, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/vegetablegardening",
    name: "r/vegetablegardening",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/vegetablegardening/",
  },
  {
    access: "blocked",
    description: "Solar power and DIY systems, but blocked from the current audit environment",
    kind: "Reddit",
    label: "r/solar",
    name: "r/solar",
    note: "Reddit access is blocked from the audit environment.",
    url: "https://www.reddit.com/r/solar/",
  },
  {
    access: "public",
    description: "Long-running permaculture forum",
    kind: "Forum",
    label: "Permies",
    name: "Permies",
    note: "Verified public in July 2026.",
    url: "https://permies.com/",
  },
  {
    access: "blocked",
    description: "Large general survival forum, but blocked by anti-bot response in the audit environment",
    kind: "Forum",
    label: "Survivalist Boards",
    name: "Survivalist Boards",
    note: "Audit returned HTTP 406 in July 2026.",
    url: "https://www.survivalistboards.com/",
  },
  {
    access: "public",
    description: "Homesteading & self-reliance magazine",
    kind: "Reference",
    label: "Mother Earth News",
    name: "Mother Earth News",
    note: "Verified public in July 2026.",
    url: "https://www.motherearthnews.com/",
  },
  {
    access: "public",
    description: "Self-reliant living how-tos",
    kind: "Reference",
    label: "Backwoods Home",
    name: "Backwoods Home",
    note: "Verified public in July 2026.",
    url: "https://www.backwoodshome.com/",
  },
];

const communityCityRows = [
  ["New York", "NY", "NE", "nyc"],
  ["Philadelphia", "PA", "NE", "philadelphia"],
  ["Boston", "MA", "NE", "boston"],
  ["Washington", "DC", "NE", "washingtondc"],
  ["Baltimore", "MD", "NE", "baltimore"],
  ["Pittsburgh", "PA", "NE", "pittsburgh"],
  ["Houston", "TX", "S", "houston"],
  ["San Antonio", "TX", "S", "sanantonio"],
  ["Dallas", "TX", "S", "dallas"],
  ["Austin", "TX", "S", "austin"],
  ["Fort Worth", "TX", "S", "fortworth"],
  ["El Paso", "TX", "S", "elpaso"],
  ["Arlington", "TX", "S", "arlington"],
  ["Jacksonville", "FL", "S", "jacksonville"],
  ["Miami", "FL", "S", "miami"],
  ["Tampa", "FL", "S", "tampa"],
  ["Charlotte", "NC", "S", "charlotte"],
  ["Raleigh", "NC", "S", "raleigh"],
  ["Nashville", "TN", "S", "nashville"],
  ["Memphis", "TN", "S", "memphis"],
  ["Oklahoma City", "OK", "S", "okc"],
  ["Tulsa", "OK", "S", "tulsa"],
  ["Louisville", "KY", "S", "louisville"],
  ["Atlanta", "GA", "S", "atlanta"],
  ["Virginia Beach", "VA", "S", "virginiabeach"],
  ["New Orleans", "LA", "S", "neworleans"],
  ["Chicago", "IL", "MW", "chicago"],
  ["Columbus", "OH", "MW", "columbus"],
  ["Indianapolis", "IN", "MW", "indianapolis"],
  ["Detroit", "MI", "MW", "detroit"],
  ["Milwaukee", "WI", "MW", "milwaukee"],
  ["Kansas City", "MO", "MW", "kansascity"],
  ["Omaha", "NE", "MW", "omaha"],
  ["Minneapolis", "MN", "MW", "minneapolis"],
  ["Wichita", "KS", "MW", "wichita"],
  ["St. Louis", "MO", "MW", "stlouis"],
  ["Cleveland", "OH", "MW", "cleveland"],
  ["Cincinnati", "OH", "MW", "cincinnati"],
  ["Phoenix", "AZ", "MTN", "phoenix"],
  ["Tucson", "AZ", "MTN", "tucson"],
  ["Mesa", "AZ", "MTN", "mesaaz"],
  ["Denver", "CO", "MTN", "denver"],
  ["Colorado Springs", "CO", "MTN", "coloradosprings"],
  ["Las Vegas", "NV", "MTN", "vegas"],
  ["Albuquerque", "NM", "MTN", "albuquerque"],
  ["Salt Lake City", "UT", "MTN", "saltlakecity"],
  ["Boise", "ID", "MTN", "boise"],
  ["Los Angeles", "CA", "PAC", "losangeles"],
  ["San Diego", "CA", "PAC", "sandiego"],
  ["San Jose", "CA", "PAC", "sanjose"],
  ["San Francisco", "CA", "PAC", "sanfrancisco"],
  ["Fresno", "CA", "PAC", "fresno"],
  ["Sacramento", "CA", "PAC", "sacramento"],
  ["Long Beach", "CA", "PAC", "longbeach"],
  ["Oakland", "CA", "PAC", "oakland"],
  ["Bakersfield", "CA", "PAC", "bakersfield"],
  ["Seattle", "WA", "PAC", "seattle"],
  ["Portland", "OR", "PAC", "portland"],
  ["Spokane", "WA", "PAC", "spokane"],
].map(([city, state, region, slug]) => ({ city, state, region, slug })) as CommunityCity[];

export const communityCities: CommunityCity[] = communityCityRows;

export function getCommunityCity(slug: string) {
  return communityCities.find((city) => city.slug.toLowerCase() === slug.toLowerCase());
}

export function buildSearchLinks(city: CommunityCity): {
  blocked: DirectoryLink[];
  gated: DirectoryLink[];
  public: DirectoryLink[];
} {
  const publicQuery = encodeURIComponent(`${city.city} ${city.state} preppers homestead off-grid mutual aid`);
  const redditQuery = encodeURIComponent(`${city.city} ${city.state} site:reddit.com/r preparedness`);
  const query = encodeURIComponent(`${city.city} preppers homesteading`);

  return {
    public: [
      {
        access: "public",
        label: "Google local resilience search",
        note: "Reliable public search starting point.",
        url: `https://www.google.com/search?q=${publicQuery}`,
      },
      {
        access: "public",
        label: "DuckDuckGo local resilience search",
        note: "Public search without sign-in.",
        url: `https://duckduckgo.com/?q=${publicQuery}`,
      },
      {
        access: "public",
        label: "Search public Reddit pages via Google",
        note: "Safer than guessing a city subreddit directly.",
        url: `https://www.google.com/search?q=${redditQuery}`,
      },
    ],
    gated: [
      {
        access: "gated",
        label: "Facebook groups",
        note: "Usually prompts login before you can inspect groups.",
        url: `https://www.facebook.com/search/groups/?q=${query}`,
      },
      {
        access: "gated",
        label: "Meetup",
        note: "Often prompts sign-in and location sharing.",
        url: `https://www.meetup.com/find/?keywords=${encodeURIComponent(`${city.city} preparedness`)}`,
      },
    ],
    blocked: [
      {
        access: "blocked",
        label: `Direct subreddit guess: r/${city.slug}`,
        note: "Current audit could not verify direct Reddit access from this environment.",
        url: `https://www.reddit.com/r/${city.slug}/`,
      },
    ],
  };
}
