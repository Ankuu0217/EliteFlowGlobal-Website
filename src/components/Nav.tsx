import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { navLinks, site } from "@/content/site";

/**
 * AnimatedTopDock equivalent (in-house): glass capsule nav with springy
 * magnification on hover (desktop), normal accessible nav semantics and a
 * full mobile menu. On the home page it slides in after the hero (the hero
 * carries its own header); everywhere else it is always visible. It also
 * reveals on keyboard focus so it is never unreachable.
 */
export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.78);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const visible = pathname !== "/" || scrolled || focused || open;

  return (
    <header
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-24 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-4 sm:px-8">
        <Link
          to="/"
          aria-label={`${site.name} home`}
          className="glass flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-acid font-display text-sm font-extrabold text-ink-2">
            E
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-cream">
            EliteFlow<span className="text-acid">Global</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="glass hidden items-center gap-1 rounded-full p-1.5 lg:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[13px] font-medium transition-all duration-300 hover:scale-110 hover:bg-cream/10 hover:text-cream ${
                  isActive ? "bg-cream/12 text-cream" : "text-muted"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="group hidden items-center gap-1.5 rounded-full bg-acid px-5 py-2.5 text-sm font-semibold text-ink-2 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(228,255,58,.4)] sm:inline-flex"
          >
            Book a live demo
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="glass grid h-11 w-11 place-items-center rounded-full text-cream lg:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="mx-4 mt-3 rounded-3xl glass p-3 sm:mx-8 lg:hidden">
          <ul className="grid gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <NavLink
                  to={l.href}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 font-display text-lg font-medium ${
                      isActive ? "bg-cream/10 text-acid" : "text-cream"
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
                className="block rounded-2xl bg-acid px-4 py-3.5 text-center font-display text-lg font-semibold text-ink-2"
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
