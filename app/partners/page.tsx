import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { PARTNERS, ORG, type PartnerTier } from "@/lib/data";

export const metadata: Metadata = {
  title: "Partners — Winter",
  description: "The brands that power Winter Esports.",
};

const TIERS: PartnerTier[] = ["Premier", "Official", "Community"];

export default function PartnersPage() {
  return (
    <div className="pb-4">
      <PageHeader
        kicker="Partners"
        title="Powered by"
        description="The brands behind the bench. Logos are placeholders for now."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 pt-14">
        {TIERS.map((tier) => {
          const tierPartners = PARTNERS.filter((p) => p.tier === tier);
          if (tierPartners.length === 0) return null;
          return (
            <section key={tier}>
              <Reveal>
                <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-slate-400">
                  <span className="h-px w-6 bg-white/20" />
                  {tier} partners
                </h2>
              </Reveal>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tierPartners.map((partner, i) => (
                  <Reveal key={partner.name} delay={i * 0.06}>
                    <Link
                      href={partner.url}
                      className="frost-card flex h-28 items-center justify-center px-6 transition-transform hover:-translate-y-1"
                    >
                      {/* Logo placeholder — replace with the partner's mark */}
                      <span className="text-lg font-bold tracking-tight text-slate-400">
                        {partner.name}
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}

        {/* Become a partner */}
        <Reveal className="frost-card flex flex-col items-center gap-4 px-8 py-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Partner with Winter
          </h2>
          <p className="max-w-xl text-slate-300">
            Reach a competitive, year-round audience across three titles. Tell us
            what you have in mind.
          </p>
          <Link
            href={`mailto:${ORG.recruitEmail}`}
            className="rounded-lg bg-frost-accent px-5 py-2.5 text-sm font-semibold text-white shadow-frost transition-transform hover:scale-[1.03]"
          >
            Get in touch
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
