/**
 * ============================================================================
 * PLACEHOLDER CONTENT — replace everything in this file with real org data.
 * ============================================================================
 * Every string below marked with a TODO comment (or obviously fake values like
 * "frostX", "Player Name", "partner-one") is a placeholder. Nothing here is
 * wired to a CMS or API yet — it's plain static data the pages read from.
 *
 * What to fill in:
 *  - GAMES        → blurbs / league names per title
 *  - ROSTER       → real player handles, names, roles, countries, photos
 *  - STAFF        → real staff names + roles
 *  - NEWS         → real articles (title, date, excerpt, body, image)
 *  - PARTNERS     → real partner names, tiers, links, logos
 *  - ORG          → founding year, location, mission, socials
 * ============================================================================
 */

export type Game = {
  slug: string;
  name: string;
  abbrev: string;
  logo: string; // official mark in /public/logos (white-friendly for dark theme)
  accent: string; // per-game accent hex used for tints/borders
  format: string; // TODO: confirm competitive format
  blurb: string; // TODO: real one-liner
};

export const GAMES: Game[] = [
  {
    slug: "fortnite",
    name: "Fortnite",
    abbrev: "FN",
    logo: "/logos/fortnite.svg",
    accent: "#8B5CF6", // violet
    format: "Duos / Trios",
    blurb: "Our battle-royale core grinding the competitive circuit.", // TODO
  },
  {
    slug: "rocket-league",
    name: "Rocket League",
    abbrev: "RL",
    logo: "/logos/rocket-league.svg",
    accent: "#3B82F6", // blue
    format: "3v3",
    blurb: "Three cars, one objective — chasing the RLCS pipeline.", // TODO
  },
  {
    slug: "r6-siege",
    name: "Rainbow Six Siege",
    abbrev: "R6",
    logo: "/logos/r6-siege.svg",
    accent: "#F59E0B", // amber
    format: "5v5 tactical",
    blurb: "Methodical, comms-heavy, built around an IGL core.", // TODO
  },
];

/** Look up a game by slug. */
export function gameBySlug(slug: string): Game | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export type Player = {
  handle: string; // TODO: real gamertag
  name: string; // TODO: real name (or leave blank)
  role: string;
  country: string; // TODO: ISO country / region label
  game: Game["slug"];
  // Optional profile fields (all TODO — fill in per player).
  bio?: string;
  twitch?: string; // channel URL
  x?: string; // x.com profile URL
};

// TODO: replace all of these with the real rosters.
export const ROSTER: Player[] = [
  { handle: "frostbite", name: "Player Name", role: "Duo", country: "US", game: "fortnite" },
  { handle: "glacial", name: "Player Name", role: "Duo", country: "CA", game: "fortnite" },
  { handle: "subzero", name: "Player Name", role: "Trio", country: "US", game: "fortnite" },

  { handle: "avalanche", name: "Player Name", role: "Striker", country: "US", game: "rocket-league" },
  { handle: "blizzard", name: "Player Name", role: "Midfield", country: "MX", game: "rocket-league" },
  { handle: "icefall", name: "Player Name", role: "Defender", country: "US", game: "rocket-league" },
  { handle: "flurry", name: "Player Name", role: "Substitute", country: "CA", game: "rocket-league" },

  { handle: "whiteout", name: "Player Name", role: "IGL", country: "US", game: "r6-siege" },
  { handle: "permafrost", name: "Player Name", role: "Entry", country: "BR", game: "r6-siege" },
  { handle: "hailstorm", name: "Player Name", role: "Flex", country: "US", game: "r6-siege" },
  { handle: "coldsnap", name: "Player Name", role: "Support", country: "CA", game: "r6-siege" },
  { handle: "icebound", name: "Player Name", role: "Anchor", country: "US", game: "r6-siege" },
];

export type StaffMember = {
  name: string; // TODO
  role: string;
};

// TODO: replace with real front-office + coaching staff.
export const STAFF: StaffMember[] = [
  { name: "Founder Name", role: "Founder & CEO" },
  { name: "Manager Name", role: "General Manager" },
  { name: "Coach Name", role: "Head Coach — R6" },
  { name: "Coach Name", role: "Head Coach — Rocket League" },
  { name: "Creator Name", role: "Content Lead" },
  { name: "Social Name", role: "Social & Community" },
];

export type NewsItem = {
  slug: string;
  title: string; // TODO
  category: "Roster" | "Results" | "Announcement";
  date: string; // TODO: real publish date
  excerpt: string; // TODO
  body: string[]; // TODO: real article paragraphs
};

// TODO: replace with real news. Each item also powers /news/[slug].
export const NEWS: NewsItem[] = [
  {
    slug: "winter-enters-r6",
    title: "Winter announces its Rainbow Six Siege roster",
    category: "Announcement",
    date: "2026-06-10",
    excerpt:
      "Placeholder summary. Swap this for the real announcement copy and a hero image.",
    body: [
      "Placeholder article body. Replace these paragraphs with the real story.",
      "Add as many paragraphs as you need — each string in `body` renders as its own paragraph.",
    ],
  },
  {
    slug: "rl-top-eight-finish",
    title: "Rocket League squad lands a top-eight finish",
    category: "Results",
    date: "2026-06-04",
    excerpt: "Placeholder summary describing the result and what's next.",
    body: ["Placeholder recap of the event.", "Replace with the real write-up."],
  },
  {
    slug: "fortnite-duo-signing",
    title: "New Fortnite duo joins the Winter program",
    category: "Roster",
    date: "2026-05-28",
    excerpt: "Placeholder summary introducing the new signing(s).",
    body: ["Placeholder bio and welcome note.", "Replace with the real signing story."],
  },
  {
    slug: "org-launch",
    title: "Hello, Winter: the org goes live",
    category: "Announcement",
    date: "2026-05-15",
    excerpt: "Placeholder launch announcement. Set the tone for the brand here.",
    body: ["Placeholder founding story.", "Replace with the real launch post."],
  },
];

/** Partnership tiers, highest to lowest. */
export type PartnerTier = "Premier" | "Official" | "Community";

export type Partner = {
  name: string; // TODO: real partner name
  tier: PartnerTier;
  url: string; // TODO: real partner URL
};

// TODO: replace with real partners (and add logos to /public).
export const PARTNERS: Partner[] = [
  { name: "Partner One", tier: "Premier", url: "#" },
  { name: "Partner Two", tier: "Premier", url: "#" },
  { name: "Partner Three", tier: "Official", url: "#" },
  { name: "Partner Four", tier: "Official", url: "#" },
  { name: "Partner Five", tier: "Community", url: "#" },
  { name: "Partner Six", tier: "Community", url: "#" },
];

/** Org-level facts surfaced on About / Footer / Home. */
export const ORG = {
  name: "Winter",
  // TODO: real values below
  founded: "2026",
  location: "Location TBD",
  mission:
    "Placeholder mission statement. Describe what Winter stands for and the kind of competitors it builds.",
  values: [
    { title: "Cold focus", body: "Placeholder value description." }, // TODO
    { title: "Built together", body: "Placeholder value description." }, // TODO
    { title: "Always sharper", body: "Placeholder value description." }, // TODO
  ],
  socials: [
    { label: "X", url: "#" }, // TODO
    { label: "Discord", url: "#" }, // TODO
    { label: "Twitch", url: "#" }, // TODO
    { label: "YouTube", url: "#" }, // TODO
    { label: "Instagram", url: "#" }, // TODO
  ],
  // TODO: real recruiting inbox
  recruitEmail: "recruit@example.com",
  // TODO: real Discord invite — tryouts happen here
  discordInvite: "https://discord.gg/your-invite",
};

export type Streamer = {
  name: string; // TODO: display name
  channel: string; // TODO: real Twitch channel (login name, not URL)
  game: Game["slug"];
};

// TODO: replace with real Twitch channels for the org's streamers.
export const STREAMERS: Streamer[] = [
  { name: "frostbite", channel: "winter_fn", game: "fortnite" },
  { name: "avalanche", channel: "winter_rl", game: "rocket-league" },
  { name: "whiteout", channel: "winter_r6", game: "r6-siege" },
];

/** Helper: roster filtered to one game. */
export function rosterFor(gameSlug: string): Player[] {
  return ROSTER.filter((p) => p.game === gameSlug);
}

/** Helper: a single player by handle (used as the profile slug). */
export function playerByHandle(handle: string): Player | undefined {
  return ROSTER.find((p) => p.handle.toLowerCase() === handle.toLowerCase());
}

/** Helper: a single news item by slug. */
export function newsBySlug(slug: string): NewsItem | undefined {
  return NEWS.find((n) => n.slug === slug);
}
