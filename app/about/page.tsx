import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ORG, STAFF } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Winter",
  description: "Who Winter is, what we stand for, and the people behind the crest.",
};

export default function AboutPage() {
  return (
    <div className="pb-4">
      <PageHeader kicker="The org" title="About Winter" description={ORG.mission} />

      {/* Quick facts */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Founded", value: ORG.founded },
            { label: "Based in", value: ORG.location },
            { label: "Titles", value: "3" },
          ].map((fact, i) => (
            <Reveal key={fact.label} delay={i * 0.08}>
              <div className="frost-card px-6 py-6 text-center">
                <p className="text-3xl font-extrabold tracking-tight text-frost-accent">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-slate-400">
                  {fact.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">What we stand for</h2>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {ORG.values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.08}>
              <div className="frost-card h-full px-6 py-6">
                <h3 className="text-lg font-bold tracking-tight text-frost-accent">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{value.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Staff */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">Front office & staff</h2>
          <p className="mt-1 text-slate-300">The people running the program.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STAFF.map((person, i) => (
            <Reveal key={`${person.name}-${person.role}`} delay={i * 0.05}>
              <div className="frost-card flex items-center gap-4 px-4 py-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-frost-accent/15 text-sm font-bold text-frost-accent">
                  {person.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bold tracking-tight">{person.name}</p>
                  <p className="truncate text-sm text-slate-300">{person.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
