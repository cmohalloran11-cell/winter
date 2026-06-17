import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PlayerCard from "@/components/PlayerCard";
import GameLogo from "@/components/GameLogo";
import Reveal from "@/components/Reveal";
import { GAMES, rosterFor } from "@/lib/data";

export const metadata: Metadata = {
  title: "Teams — Winter",
  description: "Winter's competitive rosters across Fortnite, Rocket League, and Rainbow Six Siege.",
};

export default function TeamsPage() {
  return (
    <div className="pb-4">
      <PageHeader
        kicker="Rosters"
        title="Our teams"
        description="The competitors carrying the Winter crest across three titles."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-14">
        {GAMES.map((game) => {
          const roster = rosterFor(game.slug);
          return (
            <section key={game.slug}>
              <Reveal className="flex items-center gap-3">
                <span
                  className="inline-flex h-12 items-center rounded-xl bg-white/5 px-3.5"
                  style={{ boxShadow: `inset 0 0 0 1.5px ${game.accent}66` }}
                >
                  <GameLogo src={game.logo} name={game.name} className="h-7 w-auto" />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">{game.name}</h2>
                  <p
                    className="text-xs font-medium uppercase tracking-wide"
                    style={{ color: game.accent }}
                  >
                    {game.format}
                  </p>
                </div>
              </Reveal>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {roster.map((player, i) => (
                  <Reveal key={player.handle} delay={i * 0.05}>
                    <PlayerCard player={player} />
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
