import Link from "next/link";
import WinterLogo from "@/components/WinterLogo";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 shadow-frost ring-1 ring-frost-accent/30">
        <WinterLogo className="h-10 w-auto" />
      </span>
      <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-frost-accent">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
        Lost in the whiteout
      </h1>
      <p className="mt-4 max-w-md text-slate-300">
        This page drifted off the map. Let&apos;s get you back to safer ground.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-frost-accent px-5 py-2.5 text-sm font-semibold text-white shadow-frost transition-transform hover:scale-[1.03]"
        >
          Back home
        </Link>
        <Link
          href="/teams"
          className="rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-frost-accent/60"
        >
          View teams
        </Link>
      </div>
    </section>
  );
}
