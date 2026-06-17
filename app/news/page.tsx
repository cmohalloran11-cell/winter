import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NewsCard from "@/components/NewsCard";
import Reveal from "@/components/Reveal";
import { NEWS } from "@/lib/data";

export const metadata: Metadata = {
  title: "News — Winter",
  description: "Roster moves, results, and announcements from Winter Esports.",
};

export default function NewsPage() {
  return (
    <div className="pb-4">
      <PageHeader
        kicker="Newsroom"
        title="News"
        description="Roster moves, match results, and org announcements."
      />

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.06}>
              <NewsCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
