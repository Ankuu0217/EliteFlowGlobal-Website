import { Suspense, lazy } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Btn, CtaBand, LazyMount, PageHero, Reveal, Section, SectionHead, Seo, useMediaQuery } from "@/components/ui";
import { industries } from "@/content/site";

const HoverImageReveal = lazy(() => import("@/components/originkit/ui/hover-image-reveal"));

const hoverItems = {
  itemCount: 6,
  ...Object.fromEntries(
    industries.map((ind, i) => [
      `item${i + 1}`,
      {
        text: ind.name.toUpperCase(),
        image: { src: ind.image, alt: `${ind.name} WhatsApp journey illustration` },
        link: `#${ind.slug}`,
      },
    ]),
  ),
};

export default function Industries() {
  const small = useMediaQuery("(max-width: 640px)");
  return (
    <>
      <Seo
        title="Industries — EliteFlowGlobal"
        description="WhatsApp journeys for e-commerce, education, healthcare, real estate, finance and local business — campaigns, reminders, bookings and AI follow-up."
      />
      <PageHero
        eyebrow="Industries"
        title={<>Your customers' journey, <span className="marker">in one chat</span></>}
        body="Different industries, same physics: the business that replies first, guides gently and follows up automatically wins the booking, the order and the repeat visit."
      >
        <Btn to="/contact">Book a live demo</Btn>
      </PageHero>

      <Section className="pb-8">
        <LazyMount minHeight={420}>
          <Suspense fallback={null}>
            <HoverImageReveal
              items={hoverItems}
              font={{ fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: 600, fontSize: small ? 21 : 44, lineHeight: "1.05em", letterSpacing: "-0.03em" }}
              textColor="#101014"
              dimColor="rgba(16,16,20,.32)"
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
      </Section>

      <Section className="py-16 sm:py-24">
        <SectionHead
          eyebrow="Playbooks"
          title={<>Concrete journeys, <span className="marker">not</span> vague promises</>}
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 0.08}>
              <article id={ind.slug} className="glass card-hover group h-full scroll-mt-32 overflow-hidden rounded-3xl">
                <img
                  src={ind.image}
                  alt={`${ind.name} WhatsApp journey illustration`}
                  className="h-44 w-full object-cover object-top"
                  loading="lazy"
                  width={720}
                  height={600}
                />
                <div className="p-7">
                  <h2 className="font-display text-xl font-semibold text-cream">{ind.name}</h2>
                  <p className="mt-3 rounded-xl border border-line bg-cream/[.03] px-3.5 py-2.5 font-mono text-[11px] leading-relaxed tracking-wide text-lime-800">
                    {ind.journey}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{ind.body}</p>
                  <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lime-800">
                    Build this journey
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="rounded-3xl border border-line bg-panel/60 px-6 py-5 text-sm leading-relaxed text-muted">
            <strong className="text-cream">Don't see your industry?</strong> If your
            customers enquire, book, pay or need reminders, there's a WhatsApp journey for
            it. Tell us your funnel on a demo call and we'll sketch it live.
          </p>
        </Reveal>
      </Section>

      <CtaBand
        title={<>Let's map <span className="marker">your</span> journey</>}
        body="One call, your funnel on screen, and a clear picture of what WhatsApp campaigns plus AI follow-up would do for it."
      />
    </>
  );
}
