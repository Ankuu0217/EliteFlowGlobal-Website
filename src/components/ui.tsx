import {
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { site } from "@/content/site";

/** Per-page SEO: sets document title + meta description. */
export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
  return null;
}

/** Reactive media query (for sizing canvas/hover components). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

/** Mount children only when scrolled near — for heavy canvas/WebGL sections. */
export function LazyMount({
  children,
  className,
  minHeight = 320,
}: {
  children: ReactNode;
  className?: string;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ minHeight: show ? undefined : minHeight }}>
      {show ? children : null}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.04] tracking-tight text-cream sm:text-5xl">
        {title}
      </h2>
      {body ? <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{body}</p> : null}
    </Reveal>
  );
}

export function Btn({
  to,
  href,
  children,
  variant = "acid",
  className = "",
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "acid" | "ghost" | "wa";
  className?: string;
}) {
  const styles =
    variant === "acid"
      ? "bg-[#101014] text-white shadow-[0_14px_32px_-14px_rgba(16,16,20,.55)] hover:bg-[#23232b]"
      : variant === "wa"
        ? "bg-emerald-700 text-white shadow-[0_14px_32px_-14px_rgba(4,120,87,.6)] hover:bg-emerald-800"
        : "border border-line bg-white/85 text-cream shadow-sm hover:border-[#101014]/30";
  const cls = `group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
    </>
  );
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  return <a href={href} className={cls}>{inner}</a>;
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl glass">
      {faqs.map((f) => (
        <details key={f.q} className="faq group">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold text-cream sm:text-lg">
            {f.q}
            <Plus size={20} className="faq-plus shrink-0 text-lime-800" aria-hidden />
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

const FieldSoftBlurred = lazy(() => import("@/components/originkit/ui/field-soft-blurred"));

/** Big closing CTA over the Originkit soft-blurred WebGL field. */
export function CtaBand({
  title,
  body,
  primary = "Book a live demo",
  primaryTo = "/contact",
  secondary = "Claim free AI audit",
  secondaryTo = "/contact#audit",
}: {
  title: ReactNode;
  body: string;
  primary?: string;
  primaryTo?: string;
  secondary?: string;
  secondaryTo?: string;
}) {
  return (
    <Section className="py-20 sm:py-28">
      <div className="noise relative overflow-hidden rounded-[2rem] border border-line shadow-[0_32px_72px_-36px_rgba(16,16,20,.35)]">
        <LazyMount className="absolute inset-0" minHeight={420}>
          <Suspense fallback={null}>
            <FieldSoftBlurred
              background="#f2f5ec"
              baseColor="#5ec98d"
              accentColor="#9d7bfa"
              speed={34}
              scale={110}
              style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }}
            />
          </Suspense>
        </LazyMount>
        <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/25 to-transparent" aria-hidden />
        <div className="relative px-6 py-16 text-center sm:px-12 sm:py-24">
          <p className="eyebrow">{site.tagline}</p>
          <h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted">{body}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Btn to={primaryTo}>{primary}</Btn>
            <Btn to={secondaryTo} variant="ghost">{secondary}</Btn>
          </div>
          <p className="mt-6 font-mono text-xs tracking-wider text-dim">
            {site.email} · {site.phoneDisplay}
          </p>
        </div>
      </div>
    </Section>
  );
}

/** Inner-page hero with glow, dotted grid and optional marker phrase. */
export function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  body: string;
  children?: ReactNode;
}) {
  return (
    <div className="noise relative overflow-hidden">
      <div className="gridlines absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" aria-hidden />
      <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet-300/40 blur-[120px]" aria-hidden />
      <div className="absolute right-[-8rem] top-24 h-72 w-72 rounded-full bg-emerald-300/35 blur-[100px]" aria-hidden />
      <Section className="relative pb-16 pt-36 sm:pt-44">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-display mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-cream sm:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{body}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>
      </Section>
    </div>
  );
}
