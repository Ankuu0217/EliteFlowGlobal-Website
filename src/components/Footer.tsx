import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/content/site";

/**
 * Light premium footer (replaces Originkit footer-05, whose glowing-hourglass
 * + light-on-dark wordmark canvas could not be themed light).
 * Keeps the giant wordmark moment, now as ink/emerald gradient type on the
 * bright canvas, with real routes and contact details only.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-white/60">
      <div
        className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-emerald-200/40 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-24 h-72 w-72 rounded-full bg-violet-200/40 blur-[100px]"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label={`${site.name} home`}>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#101014] font-display text-sm font-extrabold text-acid">
                E
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-cream">
                EliteFlow<span className="text-emerald-700">Global</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[44ch] leading-relaxed text-muted">
              WhatsApp API campaigns, broadcasting and click-to-WhatsApp ads from
              our own messaging portal — with AI automation underneath.{" "}
              {site.tagline}
            </p>
            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#101014] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#23232b]"
            >
              Book a live demo
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-dim">
                Platform
              </h2>
              <ul className="mt-5 space-y-3">
                {navLinks.slice(0, 5).map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="text-[15px] text-muted transition-colors hover:text-cream">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-dim">
                Company
              </h2>
              <ul className="mt-5 space-y-3">
                {navLinks.slice(5).map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="text-[15px] text-muted transition-colors hover:text-cream">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact" className="text-[15px] text-muted transition-colors hover:text-cream">
                    Contact & demo
                  </Link>
                </li>
                <li>
                  <Link to="/contact#audit" className="text-[15px] text-muted transition-colors hover:text-cream">
                    Free AI audit
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-dim">
                Talk to us
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] text-muted">
                <li>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-cream">
                    <Mail size={15} className="text-emerald-700" aria-hidden /> {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-cream">
                    <Phone size={15} className="text-emerald-700" aria-hidden /> {site.phoneDisplay}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-emerald-700" aria-hidden />
                  {site.locations.join(" · ")}
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Giant wordmark */}
        <div className="dotted relative select-none overflow-hidden [mask-image:linear-gradient(180deg,black_55%,transparent)]" aria-hidden>
          <p className="text-gradient whitespace-nowrap text-center font-display text-[11.5vw] font-bold leading-[0.92] tracking-[-0.04em] lg:text-[10rem]">
            EliteFlowGlobal
          </p>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-xs text-dim">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.footerLocation} · {site.tagline}
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-cream">Privacy</Link>
            <Link to="/terms" className="transition-colors hover:text-cream">Terms</Link>
            <Link to="/contact" className="transition-colors hover:text-cream">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
