import Link from "next/link";
import type { NewsItem } from "@/lib/data";

/** Article preview card. The image area is a placeholder until real art exists. */
export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link
      href={`/news/${item.slug}`}
      className="frost-card group block overflow-hidden transition-transform hover:-translate-y-1"
    >
      {/* Image placeholder */}
      <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-sky-500/10 to-frost-accent/5 text-sky-300">
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-frost-accent/10 px-2 py-0.5 font-medium text-frost-accent">
            {item.category}
          </span>
          <span className="text-slate-400">{item.date}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-frost-accent">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-300">{item.excerpt}</p>
      </div>
    </Link>
  );
}
