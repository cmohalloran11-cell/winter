import Link from "next/link";
import Reveal from "@/components/Reveal";
import NewsCard from "@/components/NewsCard";
import Hero from "@/components/Hero";
import GameLogo from "@/components/GameLogo";
import { GAMES, NEWS } from "@/lib/data";

export default function Home() {
  const latestNews = NEWS.slice(0, 3);

  return (
    <div className="pb-4">
      <Hero />

      {/* Games */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">Where we compete</h2>
          <p className="mt-1 text-slate-300">Three titles. One frosted crest.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {GAMES.map((game, i) => (
            <Reveal key={game.slug} delay={i * 0.08}>
              <Link
                href="/teams"
                className="frost-card group relative flex h-full flex-col overflow-hidden px-6 py-6 transition-transform hover:-translate-y-1"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: game.accent }}
                />
                <span className="inline-flex h-11 items-center rounded-xl bg-white/5 px-3 ring-1 ring-white/10">
                  <GameLogo src={game.logo} name={game.name} className="h-6 w-auto" />
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-tight group-hover:text-frost-accent">
                  {game.name}
                </h3>
                <p
                  className="mt-0.5 text-xs font-medium uppercase tracking-wide"
                  style={{ color: game.accent }}
                >
                  {game.format}
                </p>
                <p className="mt-3 text-sm text-slate-300">{game.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Latest news */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Latest news</h2>
            <p className="mt-1 text-slate-300">Roster moves, results, announcements.</p>
          </div>
          <Link
            href="/news"
            className="hidden shrink-0 text-sm font-semibold text-frost-accent hover:underline sm:block"
          >
            All news →
          </Link>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestNews.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.08}>
              <NewsCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Recruit CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal className="frost-card flex flex-col items-center gap-4 px-8 py-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Think you&apos;re built for Winter?
          </h2>
          <p className="max-w-xl text-slate-300">
            We scout across all three titles. Open tryouts and player intake run
            year-round.
          </p>
          <Link
            href="/recruit"
            className="rounded-lg bg-frost-accent px-5 py-2.5 text-sm font-semibold text-white shadow-frost transition-transform hover:scale-[1.03]"
          >
            Start your tryout
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
