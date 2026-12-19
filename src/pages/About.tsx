import { Compass, HeartHandshake, MapPin, Sparkles, Target } from "lucide-react";
import { Btn, CtaBand, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";
import { aiServices, processSteps, site } from "@/content/site";

const values = [
  { icon: Target, title: "Outcomes over activity", body: "Broadcasts sent is not a result. Bookings, orders and qualified conversations are. We report on what matters and fix what doesn't." },
  { icon: Sparkles, title: "Automation with a human accent", body: "AI should make your business feel more responsive, not more robotic. Every agent and flow is tuned to sound like your best teammate." },
  { icon: HeartHandshake, title: "Compliance is care", body: "Opt-ins, approved templates and quality sending protect your number and respect your customers. Shortcuts here cost more later." },
  { icon: Compass, title: "Senior people, straight talk", body: "You work with senior strategists who run these systems daily — and who will tell you plainly when an idea won't work." },
];

export default function About() {
  return (
    <>
      <Seo
        title="About — EliteFlowGlobal"
        description="EliteFlowGlobal builds WhatsApp API campaigns and AI automation for growing businesses from Gurugram, Mumbai and Bengaluru. Less busywork. More business."
      />
      <PageHero
        eyebrow="About EliteFlowGlobal"
        title={<>Less busywork. <span className="marker">More business.</span></>}
        body="That's not a slogan we picked for a banner — it's the brief behind everything we build. A WhatsApp messaging platform that sells, with an AI automation desk that removes the manual work around it."
      >
        <Btn to="/contact">Book a live demo</Btn>
        <Btn to="/contact#audit" variant="ghost">Claim free AI audit</Btn>
      </PageHero>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="glass h-full rounded-[2rem] p-8 sm:p-10">
              <p className="eyebrow">The platform</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-cream">
                WhatsApp messaging, owned end to end
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Our flagship is a WhatsApp messaging portal: API access, broadcast
                campaigns, click-to-WhatsApp ads, a shared inbox and analytics — built by
                us, run by us, and available to clients as a subscription, a white-label
                product or a source-code licence. Because we built it, we can adapt it to
                how your business actually sells.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="glass h-full rounded-[2rem] p-8 sm:p-10">
              <p className="eyebrow">The AI automation desk</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-cream">
                The intelligence layer around the chat
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Around the platform sits our AI automation practice: lead follow-up agents
                on WhatsApp and email, support chat and voice agents, dashboards, CRM
                workflows and ad optimisation. It starts with a free 30-minute AI automation
                audit and a practical roadmap within 72 hours.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {aiServices.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <SectionHead eyebrow="How we work" title={<>Five steps, <span className="marker">no</span> theatre</>} />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <li className="glass card-hover h-full rounded-3xl p-6">
                <p className="font-mono text-sm font-semibold text-lime-800">0{i + 1}</p>
                <h3 className="font-display mt-3 text-base font-semibold text-cream">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <div className="relative border-y border-line bg-ink-2">
        <Section className="py-20 sm:py-28">
          <SectionHead eyebrow="Values" title={<>What we <span className="marker">optimise</span> for</>} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={(i % 2) * 0.08}>
                <article className="glass card-hover h-full rounded-3xl p-7 sm:p-8">
                  <Icon size={26} className="text-lime-800" aria-hidden />
                  <h3 className="font-display mt-5 text-xl font-semibold text-cream">{title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      <Section id="locations" className="scroll-mt-28 py-20 sm:py-28">
        <SectionHead
          eyebrow="Where we are"
          title={<>Three cities, <span className="marker">one</span> team</>}
          body="Working with growing businesses across India and beyond — most collaboration happens on calls and in the same WhatsApp threads we build for clients."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {site.locations.map((city, i) => (
            <Reveal key={city} delay={i * 0.08}>
              <div className="glass card-hover rounded-3xl p-8 text-center">
                <MapPin size={26} className="mx-auto text-emerald-700" aria-hidden />
                <p className="font-display mt-4 text-2xl font-semibold text-cream">{city}</p>
                <p className="mt-1.5 text-sm text-dim">
                  {city === "Gurugram" ? "Gurugram, Haryana" : "India"}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        title={<>Work with people who <span className="marker">built</span> the platform</>}
        body="No resold tools, no hand-offs to strangers. Talk to the team behind the portal about your campaigns, your automation, or your own white-label product."
      />
    </>
  );
}
