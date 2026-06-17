import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import GameLogo from "@/components/GameLogo";
import { ROSTER, playerByHandle, gameBySlug } from "@/lib/data";

export function generateStaticParams() {
  return ROSTER.map((p) => ({ player: p.handle }));
}

export function generateMetadata({
  params,
}: {
  params: { player: string };
}): Metadata {
  const player = playerByHandle(params.player);
  if (!player) return { title: "Player not found — Winter" };
  return {
    title: `${player.handle} — Winter`,
    description: `${player.handle} (${player.role}) — Winter ${gameBySlug(player.game)?.name ?? ""} roster.`,
  };
}

export default function PlayerProfile({ params }: { params: { player: string } }) {
  const player = playerByHandle(params.player);
  if (!player) notFound();

  const game = gameBySlug(player.game);
  const accent = game?.accent ?? "#38BDF8";
  const initials = player.handle.slice(0, 2).toUpperCase();

  return (
    <div className="mx-auto max-w-3xl px-4 pt-14 pb-4">
      <Reveal>
        <Link
          href="/teams"
          className="text-sm font-semibold text-frost-accent hover:underline"
        >
          ← Back to teams
        </Link>

        {/* Hero */}
        <div
          className="frost-card mt-5 overflow-hidden"
          style={{ borderTop: `3px solid ${accent}` }}
        >
          <div className="flex flex-col items-center gap-5 px-6 py-10 text-center sm:flex-row sm:text-left">
            <div
              className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-white/10 text-3xl font-extrabold text-white"
              style={{ boxShadow: `inset 0 0 0 2px ${accent}66` }}
            >
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-extrabold tracking-tight">{player.handle}</h1>
              <p className="mt-1 text-slate-300">{player.name}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{ backgroundColor: `${accent}26`, color: accent }}
                >
                  {player.role}
                </span>
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                  {player.country}
                </span>
              </div>
            </div>
            {game ? (
              <span className="inline-flex h-12 items-center rounded-xl bg-white/5 px-3.5 ring-1 ring-white/10">
                <GameLogo src={game.logo} name={game.name} className="h-7 w-auto" />
              </span>
            ) : null}
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6">
          <h2 className="text-lg font-bold tracking-tight">About</h2>
          <p className="mt-2 leading-relaxed text-slate-300">
            {player.bio ??
              "Placeholder bio. Add a short background for this player in lib/data.ts (bio field)."}
          </p>
        </div>

        {/* Socials */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={player.twitch ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-frost-accent/60 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M4.265 0 1 3.265v14.47h4.265V21l3.265-3.265h2.61L19.735 12V0H4.265Zm14.163 11.184-2.61 2.61h-2.61l-2.286 2.286v-2.286H6.857V1.633h11.571v9.551Z" />
            </svg>
            Twitch
          </Link>
          <Link
            href={player.x ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-frost-accent/60 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
            </svg>
            X
          </Link>
        </div>
        <p className="mt-3 text-xs text-slate-400">
          Social links are placeholders — add real ones in lib/data.ts.
        </p>
      </Reveal>
    </div>
  );
}
