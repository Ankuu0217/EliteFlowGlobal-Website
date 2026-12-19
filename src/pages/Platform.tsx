import { Suspense, lazy } from "react";
import {
  Bot,
  Braces,
  Check,
  Inbox,
  LayoutTemplate,
  PlugZap,
  ShieldCheck,
  Webhook,
  Workflow,
} from "lucide-react";
import { Btn, CtaBand, FaqList, LazyMount, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";
import GalleryRibbon from "@/components/GalleryRibbon";
import PortalMock from "@/components/PortalMock";
import { aiServices } from "@/content/site";

const WarpField = lazy(() => import("@/components/WarpField"));

const capabilities = [
  { icon: LayoutTemplate, title: "Template management", body: "Marketing, utility and authentication templates with variables, buttons and media headers. We draft, submit and track approval so sends never stall." },
  { icon: Inbox, title: "Shared team inbox", body: "Every conversation on one number, assignable to teammates with labels, notes and canned replies. Customers see one brand; your team sees full context." },
  { icon: Workflow, title: "Chatbot flows", body: "Menus, keyword triggers and guided journeys for FAQs, bookings, order status and lead qualification — with clean handoff to a human whenever it matters." },
  { icon: Webhook, title: "Webhooks & events", body: "Delivery, read, reply and opt-out events pushed to your systems in real time, so your CRM always knows what happened in the chat." },
  { icon: PlugZap, title: "Integrations", body: "Connect your CRM, e-commerce store, payment links and automation tools (Zapier-style workflows included). If it has an API, we can wire it in." },
  { icon: ShieldCheck, title: "Reliability & quality", body: "Sending quality monitoring, opt-out handling and number health checks built into daily operations — protecting the asset your campaigns depend on." },
];

const codeSample = `// Illustrative example — send an approved template message
const res = await fetch("https://api.eliteflowglobal.com/v1/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_API_KEY",
  },
  body: JSON.stringify({
    to: "+91XXXXXXXXXX",
    template: "order_update_v1",
    variables: { name: "Priya", order_id: "EF-1042" },
  }),
});

const { message_id, status } = await res.json();
// status: "queued" → delivered / read events arrive via webhook`;

export default function Platform() {
  return (
    <>
      <Seo
        title="WhatsApp API & Portal — EliteFlowGlobal"
        description="Official WhatsApp Business Platform access with campaigns, shared inbox, templates, automation, AI agents, API and webhooks — from the EliteFlowGlobal portal."
      />

      <div className="relative overflow-hidden">
        <LazyMount className="absolute inset-0 opacity-70" minHeight={520}>
          <Suspense fallback={null}>
            <WarpField className="absolute inset-0" />
          </Suspense>
        </LazyMount>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" aria-hidden />
        <div className="relative">
          <PageHero
            eyebrow="Platform"
            title={<>The WhatsApp API, with a portal your team will <span className="marker">love</span></>}
            body="Official WhatsApp Business Platform access on your own verified number — plus the campaign engine, inbox, automation and analytics to turn it into a revenue channel."
          >
            <Btn to="/contact">Book a live demo</Btn>
            <Btn to="/pricing" variant="ghost">See plans</Btn>
          </PageHero>
        </div>
      </div>

      <Section className="pb-8">
        <Reveal>
          <PortalMock />
        </Reveal>
      </Section>

      <Section className="py-20 sm:py-28">
        <SectionHead
          eyebrow="Capabilities"
          title={<>Everything between <span className="marker">“send”</span> and “sold”</>}
          body="Most tools give you an API key and wish you luck. The portal gives your marketing, sales and support teams the full operating system around it."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="glass card-hover h-full rounded-3xl p-7">
                <Icon size={24} className="text-lime-800" aria-hidden />
                <h3 className="font-display mt-5 text-lg font-semibold text-cream">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-16">
          <GalleryRibbon />
        </div>
      </Section>

      {/* Automation / AI agents */}
      <div id="automation" className="relative scroll-mt-28 border-y border-line bg-ink-2">
        <div className="absolute left-[-6rem] top-10 h-72 w-72 rounded-full bg-violet-300/40 blur-[110px]" aria-hidden />
        <Section className="relative py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow">Automation & AI agents</p>
              <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.04] tracking-tight text-cream sm:text-5xl">
                The intelligence layer that <span className="marker">never sleeps</span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                A broadcast that gets replies at 11 pm is only useful if someone answers.
                Our AI follow-up agents respond in seconds, qualify the lead, book the call
                or hand over to your team with a summary — on WhatsApp, email and voice.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "WhatsApp & email lead follow-up agents",
                  "Support chat and voice agents trained on your business",
                  "Dashboards and CRM updates written automatically",
                  "Ad optimisation informed by real conversation outcomes",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-cream/90">
                    <Check size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {aiServices.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="glass rounded-[1.75rem] p-6 sm:p-8" aria-label="Illustrative AI agent conversation">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-dim">
                  <Bot size={15} className="text-lime-800" aria-hidden /> AI agent · illustrative chat
                </p>
                <div className="mt-5 space-y-3 text-sm leading-relaxed">
                  <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#101014]/[.05] p-3.5 text-cream">
                    Hi, do you deliver to Gurugram? And what's the price for the annual plan?
                  </p>
                  <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-emerald-100 p-3.5 text-cream">
                    Yes, we deliver across Gurugram. The annual plan details are on the way —
                    would you like a 10-minute call tomorrow to walk through it?
                  </p>
                  <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#101014]/[.05] p-3.5 text-cream">
                    Tomorrow 11 works.
                  </p>
                  <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-emerald-100 p-3.5 text-cream">
                    Booked for 11:00 AM. I've sent a calendar invite and noted your questions
                    for the team. ✓
                  </p>
                </div>
                <p className="mt-5 border-t border-line pt-4 text-xs text-dim">
                  Lead qualified, call booked, CRM updated — before your team starts work.
                </p>
              </div>
            </Reveal>
          </div>
        </Section>
      </div>

      {/* Developer snippet */}
      <Section className="py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">For developers</p>
            <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.04] tracking-tight text-cream sm:text-5xl">
              A clean API when you <span className="marker">want</span> one
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Trigger template messages from your product, sync conversation events back via
              webhooks, and keep the portal for the humans. Documentation and sandbox access
              come with onboarding.
            </p>
            <Btn to="/contact" variant="ghost" className="mt-8">Talk to us about API access</Btn>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-[#f4f4f0] shadow-[0_24px_56px_-32px_rgba(16,16,20,.35)]">
              <p className="flex items-center gap-2 border-b border-line px-5 py-3.5 font-mono text-xs text-muted">
                <Braces size={15} className="text-lime-800" aria-hidden /> send-template-message.js
                <span className="ml-auto text-dim">illustrative</span>
              </p>
              <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-cream/85">
                <code>{codeSample}</code>
              </pre>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Compliance */}
      <Section id="compliance" className="scroll-mt-28 pb-20 sm:pb-28">
        <SectionHead
          eyebrow="Compliance, done properly"
          title={<>Built on the rules of the <span className="marker">WhatsApp Business Platform</span></>}
          body="WhatsApp rewards businesses that message responsibly. We set you up inside the guardrails from day one — that's what keeps your number healthy and your customers happy."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            ["Opt-in first", "Campaigns go to customers who agreed to hear from you. We help you collect and record opt-ins across ads, forms and checkout."],
            ["Approved templates", "Business-initiated messages use pre-approved templates in the right category — marketing, utility or authentication — with clear, honest copy."],
            ["The 24-hour window", "When a customer messages you, a 24-hour service window opens for free-form replies. Outside it, approved templates re-open the conversation compliantly."],
          ].map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <article className="glass card-hover h-full rounded-3xl p-7">
                <ShieldCheck size={24} className="text-emerald-700" aria-hidden />
                <h3 className="font-display mt-5 text-lg font-semibold text-cream">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <FaqList
            faqs={[
              { q: "Can I keep my existing business number?", a: "In most cases, yes — numbers can be migrated to the WhatsApp Business Platform. We'll check eligibility during onboarding and plan the switch so you don't lose conversations." },
              { q: "What happens when a customer replies to a broadcast?", a: "The reply opens the 24-hour service window and lands in your shared inbox. Your team — or an AI agent — can then chat freely, with full campaign context attached." },
              { q: "Do you integrate with our CRM or store?", a: "Yes. We commonly connect CRMs, e-commerce platforms, payment links and automation tools, and the API + webhooks cover custom backends. Tell us your stack on the demo call." },
            ]}
          />
        </Reveal>
      </Section>

      <CtaBand
        title={<>See your number, your templates, <span className="marker">your</span> pipeline</>}
        body="A live demo on your use case beats any feature list. Bring your current funnel — we'll show you exactly where WhatsApp plugs in."
      />
    </>
  );
}
