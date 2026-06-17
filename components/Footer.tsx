import Link from "next/link";
import WinterLogo from "@/components/WinterLogo";

type Social = {
  label: string;
  href: string;
  path: string; // SVG path data
};

// Placeholder hrefs — swap in real org handles later.
const SOCIALS: Social[] = [
  {
    label: "X",
    href: "#",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z",
  },
  {
    label: "Discord",
    href: "#",
    path: "M20.317 4.369A19.79 19.79 0 0 0 15.885 3a13.7 13.7 0 0 0-.617 1.27 18.27 18.27 0 0 0-5.535 0A13.7 13.7 0 0 0 9.116 3 19.79 19.79 0 0 0 4.68 4.369C1.86 8.553 1.09 12.63 1.475 16.65a19.94 19.94 0 0 0 6.073 3.06c.49-.668.926-1.377 1.301-2.122a12.9 12.9 0 0 1-2.05-.985c.172-.126.34-.257.502-.392a14.24 14.24 0 0 0 12.398 0c.164.139.332.27.5.392-.654.388-1.343.718-2.052.985.375.745.81 1.454 1.301 2.122a19.9 19.9 0 0 0 6.073-3.06c.45-4.66-.77-8.7-3.205-12.281ZM8.02 14.18c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.955 2.42-2.157 2.42Zm7.96 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.946 2.42-2.157 2.42Z",
  },
  {
    label: "Twitch",
    href: "#",
    path: "M4.265 0 1 3.265v14.47h4.265V21l3.265-3.265h2.61L19.735 12V0H4.265Zm14.163 11.184-2.61 2.61h-2.61l-2.286 2.286v-2.286H6.857V1.633h11.571v9.551ZM15.49 4.408h-1.633v4.898h1.633V4.408Zm-4.49 0H9.367v4.898H11V4.408Z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.546 15.568V8.432L15.818 12l-6.273 3.568Z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919C8.417 2.175 8.796 2.163 12 2.163Zm0-1.622C8.741.541 8.332.554 7.052.612 2.695.812.812 2.692.612 7.052.554 8.332.541 8.741.541 12c0 3.259.013 3.668.071 4.948.2 4.358 2.078 6.24 6.44 6.44 1.28.058 1.689.071 4.948.071 3.259 0 3.668-.013 4.948-.071 4.354-.2 6.242-2.078 6.439-6.44.058-1.28.072-1.689.072-4.948 0-3.259-.014-3.668-.072-4.948-.196-4.354-2.076-6.24-6.439-6.44C15.668.554 15.259.541 12 .541Zm0 5.838a5.62 5.62 0 1 0 0 11.24 5.62 5.62 0 0 0 0-11.24Zm0 9.269a3.649 3.649 0 1 1 0-7.298 3.649 3.649 0 0 1 0 7.298Zm5.838-10.405a1.313 1.313 0 1 0 0 2.626 1.313 1.313 0 0 0 0-2.626Z",
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 px-4 pb-8">
      <div className="frost-card mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-8 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 shadow-frost ring-1 ring-frost-accent/30">
            <WinterLogo className="h-7 w-auto" />
          </span>
          <div className="text-center sm:text-left">
            <p className="text-lg font-bold tracking-tight">Winter</p>
            <p className="text-sm text-slate-300">
              Fortnite · Rocket League · R6 Siege
            </p>
          </div>
        </div>

        <ul className="flex items-center gap-2">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <Link
                href={social.href}
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-frost-accent/60 hover:text-frost-accent"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d={social.path} />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Winter Esports. All rights reserved.
      </p>
    </footer>
  );
}
