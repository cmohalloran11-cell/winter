import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { NEWS, newsBySlug } from "@/lib/data";

export function generateStaticParams() {
  return NEWS.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const item = newsBySlug(params.slug);
  if (!item) return { title: "Article not found — Winter" };
  return { title: `${item.title} — Winter`, description: item.excerpt };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const item = newsBySlug(params.slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 pt-14 pb-4">
      <Reveal>
        <Link
          href="/news"
          className="text-sm font-semibold text-frost-accent hover:underline"
        >
          ← Back to news
        </Link>

        <div className="mt-5 flex items-center gap-2 text-xs">
          <span className="rounded-full bg-frost-accent/10 px-2 py-0.5 font-medium text-frost-accent">
            {item.category}
          </span>
          <span className="text-slate-400">{item.date}</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {item.title}
        </h1>

        {/* Hero image placeholder */}
        <div className="mt-6 flex aspect-[16/9] items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/10 to-frost-accent/5 text-sky-300">
          <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>

        <div className="mt-6 space-y-4 text-slate-300">
          {item.body.map((para, i) => (
            <p key={i} className="leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </Reveal>
    </article>
  );
}
