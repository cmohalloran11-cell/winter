import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import GameLogo from "@/components/GameLogo";
import StreamEmbed from "@/components/StreamEmbed";
import { STREAMERS, gameBySlug } from "@/lib/data";

export const metadata: Metadata = {
  title: "Streams — Winter",
  description: "Watch Winter players live across Fortnite, Rocket League, and Rainbow Six Siege.",
};

export default function StreamsPage() {
  return (
    <div className="pb-4">
      <PageHeader
        kicker="Live"
        title="Streams"
        description="Catch our players live on Twitch. Offline channels show their last broadcast."
      />

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="grid gap-6 lg:grid-cols-2">
          {STREAMERS.map((streamer, i) => {
            const game = gameBySlug(streamer.game);
            return (
              <Reveal key={streamer.channel} delay={i * 0.08}>
                <div className="frost-card overflow-hidden p-4">
                  <StreamEmbed channel={streamer.channel} />
                  <div className="mt-4 flex items-center justify-between px-1">
                    <div>
                      <p className="font-bold tracking-tight">{streamer.name}</p>
                      <p className="text-xs text-slate-400">twitch.tv/{streamer.channel}</p>
                    </div>
                    {game ? (
                      <span className="inline-flex h-9 items-center rounded-lg bg-white/5 px-2.5 ring-1 ring-white/10">
                        <GameLogo src={game.logo} name={game.name} className="h-4 w-auto" />
                      </span>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Twitch channels are placeholders — set real ones in lib/data.ts (STREAMERS).
        </p>
      </section>
    </div>
  );
}
