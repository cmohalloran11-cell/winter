"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import WinterLogo from "@/components/WinterLogo";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12">
      <div className="frost-card relative overflow-hidden px-8 py-20 text-center sm:py-28">
        {/* Pulsing accent glow */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-frost-accent/20 blur-3xl"
          animate={{ opacity: [0.25, 0.5, 0.25], scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative"
        >
          <motion.span
            variants={item}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10 shadow-frost ring-1 ring-frost-accent/30"
          >
            <motion.span
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <WinterLogo className="h-10 w-auto" />
            </motion.span>
          </motion.span>

          <motion.span
            variants={item}
            className="mt-6 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-frost-accent"
          >
            Cold-blooded competition
          </motion.span>

          <motion.h1
            variants={item}
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl"
          >
            Winter Esports
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-4 max-w-xl text-slate-300"
          >
            A competitive program fielding rosters in Fortnite, Rocket League,
            and Rainbow Six Siege.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/teams"
              className="rounded-lg bg-frost-accent px-5 py-2.5 text-sm font-semibold text-white shadow-frost transition-transform hover:scale-[1.03]"
            >
              Meet the teams
            </Link>
            <Link
              href="/recruit"
              className="rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-frost-accent/60"
            >
              Try out for Winter
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
