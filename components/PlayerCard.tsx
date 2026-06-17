import Link from "next/link";
import type { Player } from "@/lib/data";
import { gameBySlug } from "@/lib/data";

/**
 * Roster card — links to the player's profile. Tinted with its game's accent.
 * Uses a handle-initials avatar as a placeholder for real player photos.
 */
export default function PlayerCard({ player }: { player: Player }) {
  const initials = player.handle.slice(0, 2).toUpperCase();
  const accent = gameBySlug(player.game)?.accent ?? "#38BDF8";

  return (
    <Link
      href={`/teams/${player.handle}`}
      className="frost-card group flex items-center gap-4 px-4 py-4 transition-transform hover:-translate-y-0.5"
    >
      <div
        className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-white/10 text-lg font-bold text-white"
        style={{ boxShadow: `inset 0 0 0 1.5px ${accent}66` }}
      >
        {initials}
      </div>
      <div className="min-w-0">
        <p className="truncate text-base font-bold tracking-tight group-hover:text-white">
          {player.handle}
        </p>
        <p className="truncate text-sm text-slate-300">{player.name}</p>
        <div className="mt-1.5 flex items-center gap-2 text-xs">
          <span
            className="rounded-full px-2 py-0.5 font-medium"
            style={{ backgroundColor: `${accent}26`, color: accent }}
          >
            {player.role}
          </span>
          <span className="text-slate-400">{player.country}</span>
        </div>
      </div>
    </Link>
  );
}
