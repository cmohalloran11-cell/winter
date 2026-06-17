# Winter — esports org website

Marketing site for **Winter**, a competitive esports organization fielding
rosters in **Fortnite**, **Rocket League**, and **Rainbow Six Siege**.

Dark-navy "frost" theme with canvas snowfall, frosted-glass cards, and motion.

## Stack

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v3 (config-based theme tokens)
- Framer Motion (hero, scroll reveals, mobile nav)

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing — animated hero, games, latest news, recruit CTA |
| `/teams` | Rosters across all three titles |
| `/teams/[player]` | Per-player profile pages |
| `/streams` | Live Twitch embeds |
| `/news` + `/news/[slug]` | Newsroom + articles |
| `/about` | Mission, values, staff |
| `/partners` | Partners by tier |
| `/recruit` | Tryouts (routed through Discord) |
| `*` | Custom themed 404 |

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production

```bash
npm run build
npm start
```

## Deploy (Vercel)

Zero config — Vercel auto-detects Next.js. Import this repo at
[vercel.com/new](https://vercel.com/new) and deploy. No environment variables
are required (all content is static). The Twitch embeds read the current host
at runtime, so they work on the Vercel domain automatically.

## Editing content

All placeholder content lives in [`lib/data.ts`](lib/data.ts) — rosters,
staff, news, partners, streamers, and org info. Items marked `// TODO` (and
obviously fake values like `Player Name`, `partner-one`, `winter_fn`) are
placeholders to replace with real data. Nothing is wired to a CMS yet.

Still to fill in: real rosters & player bios/socials, news articles, partner
names + logos, Twitch channels, the Discord invite, footer/social links, and
org details (founding year, location, mission).

## Note on game logos

The Fortnite, Rocket League, and Rainbow Six Siege marks in `public/logos/`
are third-party trademarks, used here to indicate which titles Winter competes
in. They are not owned by this project.
