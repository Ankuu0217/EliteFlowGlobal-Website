import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { navLinks, site } from "@/content/site";

/**
 * Slim light top bar (light redesign): logo left, primary links centre-left,
 * utility links + black CTA right — the reference hero's nav rhythm.
 * Always visible; gains a hairline + stronger blur once scrolled.
 * Accessible semantics and a full mobile menu preserved.
 */
export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-[#f8f8f6]/85 shadow-[0_8px_32px_-20px_rgba(16,16,20,.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-[#f8f8f6]/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#101014] font-display text-sm font-extrabold text-acid">
            E
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-cream">
            EliteFlow<span className="text-emerald-700">Global</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 hover:bg-[#101014]/[.05] hover:text-cream ${
                  isActive ? "text-cream underline decoration-lime-500 decoration-2 underline-offset-8" : "text-muted"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/contact"
            className="hidden px-2 py-2 text-[13.5px] font-medium text-muted transition-colors hover:text-cream xl:block"
          >
            Contact
          </Link>
          <Link
            to="/contact"
            className="group hidden items-center gap-1.5 rounded-full bg-[#101014] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#23232b] sm:inline-flex"
          >
            Book a demo
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white/80 text-cream lg:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="mx-4 mb-4 rounded-3xl border border-line bg-white p-3 shadow-[0_24px_48px_-20px_rgba(16,16,20,.25)] sm:mx-8 lg:hidden">
          <ul className="grid gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <NavLink
                  to={l.href}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 font-display text-lg font-medium ${
                      isActive ? "bg-lime-100 text-lime-900" : "text-cream"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/contact"
                className="block rounded-2xl bg-[#101014] px-4 py-3.5 text-center font-display text-lg font-semibold text-white"
              >
                Book a live demo
              </Link>
              <p className="px-4 pb-2 pt-3 text-center font-mono text-xs text-muted">
                {site.email} · {site.phoneDisplay}
              </p>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
