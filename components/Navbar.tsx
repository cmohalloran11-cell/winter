"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import WinterLogo from "@/components/WinterLogo";

const LINKS = [
  { label: "Teams", href: "/teams" },
  { label: "Streams", href: "/streams" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
  { label: "Recruit", href: "/recruit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 px-4 pt-4"
    >
      <nav className="frost-card mx-auto max-w-6xl px-5 py-3">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 shadow-frost ring-1 ring-frost-accent/30">
              <WinterLogo className="h-6 w-auto" />
            </span>
            <span className="text-lg font-bold tracking-tight">Winter</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/5 hover:text-white ${
                      active ? "text-white" : "text-slate-300"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {/* CTA */}
            <Link
              href="/recruit"
              className="rounded-lg bg-frost-accent px-4 py-2 text-sm font-semibold text-white shadow-frost transition-transform hover:scale-[1.03] active:scale-100"
            >
              Join Winter
            </Link>

            {/* Hamburger (mobile only) */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-colors hover:text-white md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {open ? (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3">
                {LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 hover:text-white ${
                          active ? "bg-white/5 text-white" : "text-slate-300"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </div>
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
