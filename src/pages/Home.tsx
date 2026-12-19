import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Code2,
  Megaphone,
  MessageCircle,
  MousePointerClick,
} from "lucide-react";
import { Btn, CtaBand, FaqList, LazyMount, Reveal, Section, SectionHead, Seo, useMediaQuery } from "@/components/ui";
import PortalMock from "@/components/PortalMock";
import GalleryRibbon from "@/components/GalleryRibbon";
import CapabilityCarousel from "@/components/CapabilityCarousel";
import { capabilities, homeFaqs, howItWorks, industries, services } from "@/content/site";

const VantaHeroSection = lazy(() => import("@/components/originkit/hero-90"));
const HoverImageReveal = lazy(() => import("@/components/originkit/ui/hover-image-reveal"));
const StippleFocusType = lazy(() => import("@/components/originkit/ui/stipple-flow"));

const serviceIcons: Record<string, typeof MessageCircle> = {
  MessageCircle,
  Megaphone,
  MousePointerClick,
  Bot,
  Code2,
  BarChart3,
};

const hoverItems = {
  itemCount: 6,
  ...Object.fromEntries(
    industries.map((ind, i) => [
      `item${i + 1}`,
      {
        text: ind.name.toUpperCase(),
        image: { src: ind.image, alt: `${ind.name} WhatsApp journey illustration` },
        link: "/industries",
      },
    ]),
  ),
};

export default function Home() {
  const small = useMediaQuery("(max-width: 640px)");
  return (
    <>
      <Seo
        title="Eliteflow Global — AI automation for growing businesses"
        description="WhatsApp API campaigns, broadcasting and click-to-WhatsApp ads from the EliteFlowGlobal portal, with AI automation underneath. Less busywork. More business."
      />
      <h1 className="sr-only">EliteFlowGlobal — WhatsApp messaging that sells</h1>

      {/* Originkit hero-90 (rebranded copy/brand only) */}
      <Suspense fallback={<div className="h-dvh w-full bg-[#f1efe6]" aria-hidden />}>
        <VantaHeroSection />
      </Suspense>

      {/* Qualitative proof strip — capabilities, not logos or invented stats */}
      <div className="relative border-y border-line bg-ink-2 py-5" aria-label="Platform capabilities">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...capabilities, ...capabilities].map((c, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {c}
                <span className="h-1.5 w-1.5 rounded-full bg-acid" aria-hidden />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Services overview */}
      <Section className="py-20 sm:py-28">
        <SectionHead
          eyebrow="What we do"
          title={<>One portal for every <span className="marker">WhatsApp</span> conversation that matters</>}
          body="Your customers already live on WhatsApp. We give your business the API access, campaign engine and AI follow-up to sell there properly — without duct-taping five tools together."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <Link to={s.href} className="glass card-hover group block h-full rounded-3xl p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-wa/30 to-violet/30">
                    <Icon size={22} className="text-acid" aria-hidden />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-semibold text-cream">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-acid">
                    Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Platform showcase */}
      <Section className="pb-20 sm:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
          <Reveal>
            <p className="eyebrow">The portal</p>
            <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.04] tracking-tight text-cream sm:text-5xl">
              Built like a product, <span className="marker">run</span> like a growth team
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Campaigns, broadcast composer, shared inbox and analytics in one workspace —
              designed by people who run WhatsApp marketing every day, not a generic
              dashboard with a chat tab bolted on.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Approved templates with personalisation variables",
                "AI agents that qualify and follow up while you sleep",
                "Delivered / read / replied on every single send",
                "White-label and source-code options when you're ready to own it",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-cream/90">
                  <Check size={18} className="mt-0.5 shrink-0 text-wa" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn to="/contact">Book a live demo</Btn>
              <Btn to="/platform" variant="ghost">See the platform</Btn>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <PortalMock />
          </Reveal>
        </div>

        <div className="mt-24">
          <SectionHead
            align="center"
            eyebrow="Inside the portal"
            title={<>Six modules, <span className="marker">zero</span> busywork</>}
            body="Drag the ribbon — every module is part of the same workspace your team logs into each morning."
          />
          <div className="mt-6">
            <GalleryRibbon />
          </div>
        </div>
      </Section>

      {/* How it works */}
      <div className="relative border-y border-line bg-ink-2">
        <div className="dotted absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" aria-hidden />
        <Section className="relative py-20 sm:py-28">
          <SectionHead
            eyebrow="How it works"
            title={<>Live in four steps, <span className="marker">selling</span> in the fifth conversation</>}
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.08}>
                <li className="glass card-hover h-full rounded-3xl p-7">
                  <p className="font-mono text-sm font-semibold text-acid">{s.step}</p>
                  <h3 className="font-display mt-4 text-lg font-semibold text-cream">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      </div>

      {/* Capability carousel (in-house dust-carousel equivalent) */}
      <Section className="py-20 sm:py-28">
        <SectionHead
          eyebrow="Capabilities"
          title={<>Everything a WhatsApp <span className="marker">revenue channel</span> needs</>}
          body="Not a feature list for its own sake — each capability exists because a campaign, a lead or a support queue demanded it."
        />
        <Reveal className="mt-12">
          <CapabilityCarousel />
        </Reveal>
      </Section>

      {/* Industries teaser — Originkit hover-image-reveal */}
      <Section className="pb-20 sm:pb-28">
        <SectionHead
          eyebrow="Industries"
          title={<>Hover your industry. <span className="marker">See the journey.</span></>}
          body="E-commerce carts, admission enquiries, appointment reminders, site visits — the journeys differ, the pattern is the same: instant reply, guided chat, booked outcome."
        />
        <LazyMount className="mt-10" minHeight={420}>
          <Suspense fallback={null}>
            <HoverImageReveal
              items={hoverItems}
              font={{ fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: 600, fontSize: small ? 21 : 44, lineHeight: "1.05em", letterSpacing: "-0.03em" }}
              textColor="#f8f6f0"
              dimColor="rgba(248,246,240,.28)"
              align="left"
              rowGap={14}
              imageWidth={small ? 240 : 340}
              imageHeight={small ? 200 : 284}
              rounded={20}
              backgroundColor="transparent"
              style={{ width: "100%" }}
            />
          </Suspense>
        </LazyMount>
        <Reveal className="mt-8">
          <Btn to="/industries" variant="ghost">See industry playbooks</Btn>
        </Reveal>
      </Section>

      {/* Pricing + source-code teasers */}
      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="noise relative h-full overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-violet/25 via-panel to-ink-2 p-8 sm:p-10">
              <p className="eyebrow">Pricing</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                Plans that scale with your <span className="marker">sending</span>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Launch, Growth, Scale and Enterprise — priced around your volume and the
                modules you switch on, with Meta's per-message charges passed through
                transparently. No surprise line items.
              </p>
              <Btn to="/pricing" className="mt-8">Compare plans</Btn>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="noise relative h-full overflow-hidden rounded-[2rem] border border-acid/25 bg-gradient-to-br from-acid/12 via-panel to-ink-2 p-8 sm:p-10">
              <p className="eyebrow">Source code & white-label</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                Don't rent the channel. <span className="marker">Own it.</span>
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Agencies white-label the portal under their own brand. Product teams license
                the source code — campaign engine, inbox, templates, admin — and build on top.
              </p>
              <Btn to="/source-code" variant="wa" className="mt-8">Get the source code</Btn>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Originkit stipple-flow statement band */}
      <div className="relative overflow-hidden border-y border-line" aria-label="Less busywork. More business.">
        <LazyMount minHeight={600}>
          <Suspense fallback={<div className="grid h-[600px] place-items-center bg-ink-2 font-display text-4xl font-bold tracking-tight text-cream">LESS BUSYWORK. MORE BUSINESS.</div>}>
            <StippleFocusType
              text="BROADCAST"
              ink="#e4ff3a"
              background="#07080d"
              speed={42}
              scale={82}
              focus={62}
              stipple={88}
              font={{ fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: 800, fontSize: "16px", lineHeight: "1.5em", letterSpacing: "0.02em" }}
              style={{ minWidth: 0, minHeight: 0, width: "100%", height: 600 }}
            />
          </Suspense>
        </LazyMount>
        <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          Less busywork · More business
        </p>
      </div>

      {/* FAQ */}
      <Section className="py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead
            eyebrow="Questions"
            title={<>Asked on every <span className="marker">first call</span></>}
            body="Straight answers before you talk to us. Anything else — book a demo and ask us live."
          />
          <Reveal delay={0.1}>
            <FaqList faqs={homeFaqs} />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title={<>Your next customer is already <span className="marker">on WhatsApp</span></>}
        body="See the portal working with your own use case — campaigns, inbox, automation and all. Or start with a free 30-minute AI audit and a roadmap in 72 hours."
        primary="Start broadcasting"
      />
    </>
  );
}
