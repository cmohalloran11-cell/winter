import Reveal from "@/components/Reveal";

type PageHeaderProps = {
  kicker?: string;
  title: string;
  description?: string;
};

/** Frosted hero band used at the top of each page. */
export default function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12">
      <Reveal className="frost-card px-8 py-12 text-center sm:py-16">
        {kicker ? (
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-frost-accent">
            {kicker}
          </span>
        ) : null}
        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">{description}</p>
        ) : null}
      </Reveal>
    </section>
  );
}
