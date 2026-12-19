import { Suspense, lazy } from "react";
import {
  BarChart3,
  Bot,
  Check,
  Cloud,
  Code2,
  Inbox,
  LayoutTemplate,
  LifeBuoy,
  Megaphone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Btn, FaqList, LazyMount, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";

const WarpField = lazy(() => import("@/components/WarpField"));

const included = [
  { icon: Megaphone, title: "Campaign & broadcast engine", body: "Segmentation, scheduling, personalisation variables and sending-quality safeguards." },
  { icon: Inbox, title: "Shared inbox", body: "Multi-agent conversations with assignments, labels, notes and canned replies." },
  { icon: LayoutTemplate, title: "Template manager", body: "Create, submit and track marketing, utility and authentication templates." },
  { icon: Bot, title: "Automation & AI hooks", body: "Chatbot flows and integration points for AI follow-up and support agents." },
  { icon: Users, title: "Admin & workspaces", body: "Client workspaces, roles and permissions for agencies and resellers." },
  { icon: BarChart3, title: "Analytics & reporting", body: "Delivered, read and replied tracking with exports your clients can understand." },
];

const models = [
  {
    name: "Subscribe",
    tag: "Fastest start",
    body: "Use the hosted portal under our roof. We run infrastructure, updates and quality monitoring; you run campaigns.",
    points: ["Hosted & maintained by EliteFlowGlobal", "Onboarding and template setup included", "Upgrade or white-label later"],
  },
  {
    name: "White-Label",
    tag: "For agencies & resellers",
    body: "The portal under your brand, with your clients in their own workspaces. You sell WhatsApp services; we power them.",
    points: ["Your logo, colours and domain", "Client workspaces & admin controls", "Reseller-friendly support model"],
  },
  {
    name: "Source-Code Licence",
    tag: "Own the product",
    body: "License the codebase and run it as your own platform — deploy on your cloud, extend features, build your roadmap.",
    points: ["Portal, engine, inbox, templates, admin", "Deployment support & documentation", "Updates and support options available"],
  },
];

export default function SourceCode() {
  return (
    <>
      <Seo
        title="Source Code & White-Label WhatsApp Platform — EliteFlowGlobal"
        description="Subscribe, white-label or license the source code of the EliteFlowGlobal WhatsApp messaging portal — campaign engine, inbox, templates, admin and docs."
      />
      <PageHero
        eyebrow="Source code & white-label"
        title={<>Don't rent the channel. <span className="marker">Own the platform.</span></>}
        body="The same portal we run campaigns on, available three ways: hosted subscription, white-label for agencies, or a full source-code licence for teams building their own product."
      >
        <Btn to="/contact" variant="wa">Get the source code</Btn>
        <Btn to="/platform" variant="ghost">See what it does</Btn>
      </PageHero>

      <Section className="pb-20 sm:pb-28">
        <SectionHead
          eyebrow="What's included"
          title={<>A complete messaging <span className="marker">product</span>, not a starter kit</>}
          body="Everything needed to sell and run WhatsApp campaigns for yourself or your clients — battle-tested in our own operations first."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {included.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="glass card-hover h-full rounded-3xl p-7">
                <Icon size={24} className="text-lime-800" aria-hidden />
                <h3 className="font-display mt-5 text-lg font-semibold text-cream">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <SectionHead
          eyebrow="Licensing models"
          title={<>Three ways in, <span className="marker">one</span> platform</>}
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <article className={`flex h-full flex-col rounded-[1.75rem] p-8 ${i === 2 ? "border border-lime-600/50 bg-gradient-to-b from-lime-200/70 to-panel" : "glass"}`}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-800">{m.tag}</p>
                <h3 className="font-display mt-3 text-2xl font-semibold text-cream">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{m.body}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm text-cream/90">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
                <Btn to="/contact" variant={i === 2 ? "acid" : "ghost"} className="mt-8 justify-center">
                  Discuss {m.name.toLowerCase()}
                </Btn>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <div className="relative border-y border-line bg-ink-2">
        <Section className="py-20 sm:py-28">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: Cloud, title: "Deployment, your call", body: "Run it on our cloud for zero-ops, or deploy on your own infrastructure with our guidance. Your data, your rules." },
              { icon: LifeBuoy, title: "Support & updates", body: "Documentation, onboarding and update options so the platform keeps pace with WhatsApp's evolving rules and features." },
              { icon: ShieldCheck, title: "Compliance built in", body: "Opt-in handling, template categories and the 24-hour window are modelled correctly from the start — for you and your clients." },
            ].map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <article className="glass card-hover h-full rounded-3xl p-7">
                  <Icon size={26} className="text-emerald-700" aria-hidden />
                  <h3 className="font-display mt-5 text-lg font-semibold text-cream">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <SectionHead eyebrow="Process" title={<>From first call to <span className="marker">your</span> platform</>} />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Fit call", "Your model, volume and clients — and which licence actually fits."],
                ["02", "Live walkthrough", "The real portal, your branding questions answered on screen."],
                ["03", "Terms & setup", "Licence terms, deployment plan and onboarding schedule agreed."],
                ["04", "Launch & support", "Go live with training, docs and a team that knows the codebase."],
              ].map(([n, title, body], i) => (
                <Reveal key={n} delay={i * 0.08}>
                  <li className="glass h-full rounded-3xl p-7">
                    <p className="font-mono text-sm font-semibold text-lime-800">{n}</p>
                    <h3 className="font-display mt-4 text-lg font-semibold text-cream">{title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Section>
      </div>

      <Section className="py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Licensing questions" title={<>Asked by every <span className="marker">agency</span></>} />
          <Reveal delay={0.1}>
            <FaqList
              faqs={[
                { q: "Can I resell the white-label portal to my clients?", a: "Yes — that's exactly what it's for. Your clients get workspaces under your brand while you manage plans, margins and relationships." },
                { q: "What exactly does the source-code licence include?", a: "The portal application — campaign engine, shared inbox, template manager, automation hooks, admin and analytics — plus deployment documentation. Exact scope and terms are agreed on the fit call." },
                { q: "Do I still need WhatsApp API access?", a: "Yes. Each business number runs on the official WhatsApp Business Platform, with Meta's per-message charges applying as usual. We guide you and your clients through setup." },
                { q: "Can I customise and extend the code?", a: "With a source-code licence, yes — build your features on top. With white-label, customisation covers branding and configuration, and we discuss roadmap requests with partners." },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      {/* WarpField CTA */}
      <Section className="pb-20 sm:pb-28">
        <div className="noise relative overflow-hidden rounded-[2rem] border border-line bg-ink-2">
          <LazyMount className="absolute inset-0" minHeight={420}>
            <Suspense fallback={null}>
              <WarpField className="absolute inset-0" />
            </Suspense>
          </LazyMount>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" aria-hidden />
          <div className="relative px-6 py-16 text-center sm:px-12 sm:py-24">
            <Code2 size={30} className="mx-auto text-lime-800" aria-hidden />
            <h2 className="font-display mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-6xl">
              Build your WhatsApp business on <span className="marker">our engine</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted">
              Book a walkthrough and see the portal, the admin and the code structure —
              then decide which model fits your ambitions.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Btn to="/contact" variant="wa">Get the source code</Btn>
              <Btn to="/pricing" variant="ghost">Compare subscription plans</Btn>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
