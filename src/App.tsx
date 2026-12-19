import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Nav from "@/components/Nav";
import { Btn, LazyMount, Seo } from "@/components/ui";

const Home = lazy(() => import("@/pages/Home"));
const Platform = lazy(() => import("@/pages/Platform"));
const Campaigns = lazy(() => import("@/pages/Campaigns"));
const Ads = lazy(() => import("@/pages/Ads"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const SourceCode = lazy(() => import("@/pages/SourceCode"));
const Industries = lazy(() => import("@/pages/Industries"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Legal").then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import("@/pages/Legal").then((m) => ({ default: m.Terms })));
const VaneFooterSection = lazy(() => import("@/components/originkit/footer-05"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

/**
 * Originkit hero/footer use plain <a href="/route"> (copy-only rebrand).
 * Intercept internal links so they navigate as SPA routes, not reloads.
 */
function InternalLinkInterceptor() {
  const navigate = useNavigate();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || anchor.target === "_blank") return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);
  return null;
}

function NotFound() {
  return (
    <div className="noise relative overflow-hidden">
      <Seo title="Page not found — EliteFlowGlobal" description="This page doesn't exist. Head back to the EliteFlowGlobal home page." />
      <div className="absolute left-1/2 top-0 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet/25 blur-[120px]" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-5 pb-28 pt-44 text-center sm:px-8">
        <p className="eyebrow">404</p>
        <h1 className="font-display mt-5 text-5xl font-semibold tracking-tight text-cream sm:text-7xl">
          This chat went <span className="marker">quiet</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          The page you're looking for doesn't exist — but the platform, campaigns and
          pricing pages very much do.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Btn to="/">Back to home</Btn>
          <Btn to="/contact" variant="ghost">Book a live demo</Btn>
        </div>
        <p className="mt-10 text-sm text-dim">
          Or jump to <Link className="text-acid underline underline-offset-4" to="/platform">Platform</Link>,{" "}
          <Link className="text-acid underline underline-offset-4" to="/pricing">Pricing</Link> or{" "}
          <Link className="text-acid underline underline-offset-4" to="/source-code">Source Code</Link>.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <InternalLinkInterceptor />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-acid focus:px-5 focus:py-2.5 focus:font-semibold focus:text-ink-2"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-dvh bg-ink" aria-hidden />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/platform" element={<Platform />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/ads" element={<Ads />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/source-code" element={<SourceCode />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {/* Originkit footer-05 (rebranded copy/brand only), mounted near viewport */}
      <LazyMount minHeight={640}>
        <Suspense fallback={<div className="min-h-[640px] bg-[#05060a]" aria-hidden />}>
          <VaneFooterSection />
        </Suspense>
      </LazyMount>
    </BrowserRouter>
  );
}
