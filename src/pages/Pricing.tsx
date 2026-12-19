import { Check, Minus, Sparkles } from "lucide-react";
import { Btn, CtaBand, FaqList, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";
import { pricingTiers } from "@/content/site";

const comparison: { feature: string; tiers: (boolean | string)[] }[] = [
  { feature: "WhatsApp API number & portal", tiers: [true, true, true, true] },
  { feature: "Broadcast campaigns & templates", tiers: [true, true, true, true] },
  { feature: "Shared team inbox", tiers: ["Small team", true, true, true] },
  { feature: "Click-to-WhatsApp ad setup", tiers: [false, true, true, true] },
  { feature: "Chatbot flows & automation", tiers: [false, true, true, true] },
  { feature: "CRM / e-commerce integrations", tiers: [false, true, true, true] },
  { feature: "AI follow-up & support agents", tiers: [false, false, true, true] },
  { feature: "API & webhook access", tiers: [false, false, true, true] },
  { feature: "Multiple numbers / locations", tiers: [false, false, true, true] },
  { feature: "White-label & client workspaces", tiers: [false, false, false, true] },
  { feature: "Source-code licensing", tiers: [false, false, false, "Available"] },
  { feature: "Support", tiers: ["Email & chat", "Priority", "Success manager", "Custom SLA"] },
];

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing — EliteFlowGlobal"
        description="Launch, Growth, Scale and Enterprise plans for the EliteFlowGlobal WhatsApp portal. Custom pricing by volume, Meta per-message charges passed through transparently."
      />
      <PageHero
        eyebrow="Pricing"
        title={<>Priced around your <span className="marker">volume</span>, not a rate card</>}
        body="WhatsApp costs depend on how much you send, which modules you switch on and how much of the work you want us to run. So we quote properly — after a short call, not before one."
      >
        <Btn to="/contact">Talk to sales</Btn>
        <Btn to="/contact#audit" variant="ghost">Claim free AI audit</Btn>
      </PageHero>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.07}>
              <article
                className={`relative flex h-full flex-col rounded-[1.75rem] p-7 ${
                  tier.featured
                    ? "border border-lime-600/50 bg-gradient-to-b from-lime-200/70 to-panel shadow-[0_24px_60px_-24px_rgba(101,163,13,.45)]"
                    : "glass"
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-acid px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#101014]">
                    <Sparkles size={12} aria-hidden /> Most chosen
                  </span>
                )}
                <h2 className="font-display text-2xl font-semibold text-cream">{tier.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tier.blurb}</p>
                <p className="mt-6 font-display text-lg font-semibold text-lime-800">{tier.priceNote}</p>
                <p className="mt-1 text-xs text-dim">Plus Meta per-message charges, passed through at cost.</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-cream/90">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                <Btn to="/contact" variant={tier.featured ? "acid" : "ghost"} className="mt-8 justify-center">
                  Talk to sales
                </Btn>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <p className="rounded-3xl border border-line bg-white/70 px-6 py-5 text-sm leading-relaxed text-muted">
            <strong className="text-cream">How WhatsApp pricing works:</strong> Meta charges
            per conversation/message depending on category (marketing, utility,
            authentication, service) and country. Those charges are passed through
            transparently — you see them as their own line, never buried in a markup you
            can't audit. Our fee covers the portal, setup, automation and the team running
            it with you.
          </p>
        </Reveal>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <SectionHead
          eyebrow="Compare"
          title={<>What's in <span className="marker">each plan</span></>}
        />
        <Reveal className="mt-10">
          <div className="overflow-x-auto rounded-[1.75rem] glass">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Feature comparison across Launch, Growth, Scale and Enterprise plans</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-6 py-5 font-medium text-muted">Feature</th>
                  {pricingTiers.map((t) => (
                    <th key={t.name} scope="col" className={`px-4 py-5 font-display text-base font-semibold ${t.featured ? "text-lime-800" : "text-cream"}`}>
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparison.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-cream/[.03]">
                    <th scope="row" className="px-6 py-4 font-medium text-cream/90">{row.feature}</th>
                    {row.tiers.map((v, i) => (
                      <td key={i} className="px-4 py-4 text-muted">
                        {v === true ? (
                          <Check size={17} className="text-emerald-700" aria-label="Included" />
                        ) : v === false ? (
                          <Minus size={17} className="text-dim" aria-label="Not included" />
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-[2rem] p-8 sm:p-10">
              <p className="eyebrow">Every plan includes</p>
              <ul className="mt-6 space-y-3.5">
                {[
                  "Business verification & number setup guidance",
                  "Template drafting and approval support",
                  "Opt-in and compliance setup done properly",
                  "Team onboarding on the portal and inbox",
                  "Quality monitoring so your number stays healthy",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-cream/90">
                    <Check size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] border border-lime-600/25 bg-gradient-to-br from-lime-200/60 via-panel to-ink-2 p-8 sm:p-10">
              <p className="eyebrow">Own it instead</p>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-cream">
                Source-code & white-label licensing
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Agencies and product teams can skip the subscription entirely: white-label
                the portal for clients, or license the source code and run the platform as
                your own product.
              </p>
              <Btn to="/source-code" variant="wa" className="mt-7">Get the source code</Btn>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Pricing questions" title={<>No fine print, <span className="marker">promise</span></>} />
          <Reveal delay={0.1}>
            <FaqList
              faqs={[
                { q: "Why isn't there a price on this page?", a: "Because an honest quote needs your sending volume, message categories and how much automation you want. A rate card would either overcharge small senders or under-deliver for large ones. One short call gets you an exact number." },
                { q: "How do Meta's per-message charges work?", a: "Meta charges for WhatsApp Business Platform conversations by category and country. We pass those charges through transparently as their own line item, so you always know what's Meta and what's us." },
                { q: "Is there a setup fee?", a: "Setup covers verification, number configuration, templates and onboarding. Whether it's bundled or separate depends on the plan — we'll spell it out in your quote before you commit to anything." },
                { q: "Can I start small and upgrade?", a: "Yes — most clients start on Launch or Growth and move up as volume and automation needs grow. Your number, templates and history move with you." },
                { q: "What's the free AI audit?", a: "A free 30-minute session mapping where leads leak and busywork piles up, with a practical automation roadmap within 72 hours. It often pays for itself in ideas alone." },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title={<>Get an exact quote for <span className="marker">your</span> volume</>}
        body="Tell us roughly how many customers you message and what outcome you want. We'll come back with a plan, a price and a launch timeline."
        primary="Talk to sales"
      />
    </>
  );
}
