export type RegionCode = "NE" | "S" | "MW" | "MTN" | "PAC";

export type CommunityDefinition = {
  name: string;
  tag: string;
  definition: string;
  find: string;
};

export type NationalHub = {
  name: string;
  description: string;
  kind: string;
  url: string;
};

export type CommunityCity = {
  city: string;
  state: string;
  region: RegionCode;
  slug: string;
};

export type DirectoryLink = {
  label: string;
  url: string;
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
  { name: "r/preppers", description: "Largest general prepping community", kind: "Reddit", url: "https://www.reddit.com/r/preppers/" },
  { name: "r/TwoXPreppers", description: "Preparedness, beginner-friendly", kind: "Reddit", url: "https://www.reddit.com/r/TwoXPreppers/" },
  { name: "r/homestead", description: "Homesteading, land, animals, food", kind: "Reddit", url: "https://www.reddit.com/r/homestead/" },
  { name: "r/homesteading", description: "Sister homesteading community", kind: "Reddit", url: "https://www.reddit.com/r/homesteading/" },
  { name: "r/offgrid", description: "Off-grid living and systems", kind: "Reddit", url: "https://www.reddit.com/r/offgrid/" },
  { name: "r/selfreliance", description: "Skills and independence", kind: "Reddit", url: "https://www.reddit.com/r/selfreliance/" },
  { name: "r/Survival", description: "Wilderness and survival skills", kind: "Reddit", url: "https://www.reddit.com/r/Survival/" },
  { name: "r/Permaculture", description: "Regenerative land design", kind: "Reddit", url: "https://www.reddit.com/r/Permaculture/" },
  { name: "r/canning", description: "Food preservation done safely", kind: "Reddit", url: "https://www.reddit.com/r/canning/" },
  { name: "r/vegetablegardening", description: "Growing your own food", kind: "Reddit", url: "https://www.reddit.com/r/vegetablegardening/" },
  { name: "r/solar", description: "Solar power, DIY to whole-home", kind: "Reddit", url: "https://www.reddit.com/r/solar/" },
  { name: "Permies", description: "Long-running permaculture forum", kind: "Forum", url: "https://permies.com/" },
  { name: "Survivalist Boards", description: "Large general survival forum", kind: "Forum", url: "https://www.survivalistboards.com/" },
  { name: "Mother Earth News", description: "Homesteading & self-reliance magazine", kind: "Reference", url: "https://www.motherearthnews.com/" },
  { name: "Backwoods Home", description: "Self-reliant living how-tos", kind: "Reference", url: "https://www.backwoodshome.com/" },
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
  ["Dallas", "TX", "S", "Dallas"],
  ["Austin", "TX", "S", "Austin"],
  ["Fort Worth", "TX", "S", "FortWorth"],
  ["El Paso", "TX", "S", "ElPaso"],
  ["Arlington", "TX", "S", "Dallas"],
  ["Jacksonville", "FL", "S", "jacksonville"],
  ["Miami", "FL", "S", "Miami"],
  ["Tampa", "FL", "S", "tampa"],
  ["Charlotte", "NC", "S", "Charlotte"],
  ["Raleigh", "NC", "S", "raleigh"],
  ["Nashville", "TN", "S", "nashville"],
  ["Memphis", "TN", "S", "memphis"],
  ["Oklahoma City", "OK", "S", "okc"],
  ["Tulsa", "OK", "S", "tulsa"],
  ["Louisville", "KY", "S", "Louisville"],
  ["Atlanta", "GA", "S", "Atlanta"],
  ["Virginia Beach", "VA", "S", "virginiabeach"],
  ["New Orleans", "LA", "S", "NewOrleans"],
  ["Chicago", "IL", "MW", "chicago"],
  ["Columbus", "OH", "MW", "Columbus"],
  ["Indianapolis", "IN", "MW", "indianapolis"],
  ["Detroit", "MI", "MW", "Detroit"],
  ["Milwaukee", "WI", "MW", "milwaukee"],
  ["Kansas City", "MO", "MW", "kansascity"],
  ["Omaha", "NE", "MW", "Omaha"],
  ["Minneapolis", "MN", "MW", "minneapolis"],
  ["Wichita", "KS", "MW", "wichita"],
  ["St. Louis", "MO", "MW", "StLouis"],
  ["Cleveland", "OH", "MW", "Cleveland"],
  ["Cincinnati", "OH", "MW", "cincinnati"],
  ["Phoenix", "AZ", "MTN", "phoenix"],
  ["Tucson", "AZ", "MTN", "Tucson"],
  ["Mesa", "AZ", "MTN", "mesaAZ"],
  ["Denver", "CO", "MTN", "Denver"],
  ["Colorado Springs", "CO", "MTN", "ColoradoSprings"],
  ["Las Vegas", "NV", "MTN", "vegas"],
  ["Albuquerque", "NM", "MTN", "Albuquerque"],
  ["Salt Lake City", "UT", "MTN", "SaltLakeCity"],
  ["Boise", "ID", "MTN", "Boise"],
  ["Los Angeles", "CA", "PAC", "LosAngeles"],
  ["San Diego", "CA", "PAC", "sandiego"],
  ["San Jose", "CA", "PAC", "SanJose"],
  ["San Francisco", "CA", "PAC", "sanfrancisco"],
  ["Fresno", "CA", "PAC", "fresno"],
  ["Sacramento", "CA", "PAC", "Sacramento"],
  ["Long Beach", "CA", "PAC", "longbeach"],
  ["Oakland", "CA", "PAC", "oakland"],
  ["Bakersfield", "CA", "PAC", "Bakersfield"],
  ["Seattle", "WA", "PAC", "Seattle"],
  ["Portland", "OR", "PAC", "Portland"],
  ["Spokane", "WA", "PAC", "Spokane"],
].map(([city, state, region, slug]) => ({ city, state, region, slug })) as CommunityCity[];

export const communityCities: CommunityCity[] = communityCityRows;

export function getCommunityCity(slug: string) {
  return communityCities.find((city) => city.slug.toLowerCase() === slug.toLowerCase());
}

export function buildSearchLinks(city: CommunityCity): {
  open: DirectoryLink[];
  gated: DirectoryLink[];
} {
  const query = encodeURIComponent(`${city.city} preppers homesteading`);

  return {
    open: [
      { label: `r/${city.slug}`, url: `https://www.reddit.com/r/${city.slug}/` },
      { label: "r/preppers", url: "https://www.reddit.com/r/preppers/" },
      { label: "r/homestead", url: "https://www.reddit.com/r/homestead/" },
    ],
    gated: [
      { label: "Facebook groups", url: `https://www.facebook.com/search/groups/?q=${query}` },
      { label: "Meetup", url: `https://www.meetup.com/find/?keywords=${encodeURIComponent(`${city.city} preparedness`)}` },
    ],
  };
}
