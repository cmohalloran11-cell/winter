import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import GameLogo from "@/components/GameLogo";
import { GAMES, ORG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Recruit — Winter",
  description: "Try out for Winter Esports. All tryouts run through our Discord — across Fortnite, Rocket League, and R6 Siege.",
};

const PERKS = [
  { title: "Coaching & VOD review", body: "Structured practice with dedicated coaching staff." }, // TODO
  { title: "Org support", body: "Travel, bootcamps, and admin handled so you can focus." }, // TODO
  { title: "A real platform", body: "Content, socials, and partners that put you in front of fans." }, // TODO
];

const STEPS = [
  "Join the Winter Discord.", // TODO: confirm exact flow
  "Head to the #tryouts channel and read the pinned requirements.",
  "Post your game, rank/peak, and a short intro — staff will reach out.",
];

export default function RecruitPage() {
  return (
    <div className="pb-4">
      <PageHeader
        kicker="Recruit"
        title="Try out for Winter"
        description="We scout year-round across all three titles. Every tryout starts in our Discord."
      />

      {/* Perks */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {PERKS.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 0.08}>
              <div className="frost-card h-full px-6 py-6">
                <h3 className="text-lg font-bold tracking-tight text-frost-accent">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{perk.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Open spots */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">Open intake</h2>
          <p className="mt-1 text-slate-300">
            Accepting applications for every title. {/* TODO: mark specific open/closed spots */}
          </p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {GAMES.map((game, i) => (
            <Reveal key={game.slug} delay={i * 0.08}>
              <div className="frost-card flex items-center justify-between px-6 py-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 items-center rounded-lg bg-white/5 px-2.5 ring-1 ring-white/10">
                    <GameLogo src={game.logo} name={game.name} className="h-5 w-auto" />
                  </span>
                  <div>
                    <p className="font-bold tracking-tight">{game.name}</p>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      {game.format}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  Open
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Discord CTA */}
      <section className="mx-auto max-w-3xl px-4 pt-16">
        <Reveal className="frost-card flex flex-col items-center px-8 py-12 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#5865F2] text-white shadow-frost">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
              <path d="M20.317 4.369A19.79 19.79 0 0 0 15.885 3a13.7 13.7 0 0 0-.617 1.27 18.27 18.27 0 0 0-5.535 0A13.7 13.7 0 0 0 9.116 3 19.79 19.79 0 0 0 4.68 4.369C1.86 8.553 1.09 12.63 1.475 16.65a19.94 19.94 0 0 0 6.073 3.06c.49-.668.926-1.377 1.301-2.122a12.9 12.9 0 0 1-2.05-.985c.172-.126.34-.257.502-.392a14.24 14.24 0 0 0 12.398 0c.164.139.332.27.5.392-.654.388-1.343.718-2.052.985.375.745.81 1.454 1.301 2.122a19.9 19.9 0 0 0 6.073-3.06c.45-4.66-.77-8.7-3.205-12.281ZM8.02 14.18c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.955 2.42-2.157 2.42Zm7.96 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.946 2.42-2.157 2.42Z" />
            </svg>
          </span>

          <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            Tryouts happen in our Discord
          </h2>
          <p className="mt-3 max-w-md text-slate-300">
            That&apos;s where scouting, scrims, and player intake all live. Join,
            head to the tryouts channel, and introduce yourself.
          </p>

          <ol className="mt-6 w-full max-w-md space-y-2 text-left">
            {STEPS.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-frost-accent/15 text-xs font-bold text-frost-accent">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <Link
            href={ORG.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#5865F2] px-6 py-3 text-sm font-semibold text-white shadow-frost transition-transform hover:scale-[1.03]"
          >
            Join the Winter Discord
          </Link>

          <p className="mt-4 text-xs text-slate-400">
            Prefer email? Reach us at{" "}
            <a
              href={`mailto:${ORG.recruitEmail}`}
              className="font-medium text-frost-accent hover:underline"
            >
              {ORG.recruitEmail}
            </a>
            .
          </p>
        </Reveal>
      </section>
    </div>
  );
}
