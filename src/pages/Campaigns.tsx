import {
  CalendarClock,
  CheckCheck,
  Eye,
  LayoutTemplate,
  MessageSquareReply,
  Send,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { Btn, CtaBand, FaqList, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";

const features = [
  { icon: Users, title: "Segmentation that means something", body: "Split audiences by purchase history, location, lead stage, tags or last interaction — so a festive offer never lands on someone who bought yesterday." },
  { icon: CalendarClock, title: "Scheduling & drip sequences", body: "Queue broadcasts for the hour your customers actually read, or build multi-day sequences: welcome, value, offer, reminder." },
  { icon: SlidersHorizontal, title: "Personalisation variables", body: "Names, order details, appointment times, unique links — merged into approved templates so every message reads like it was typed for one person." },
  { icon: LayoutTemplate, title: "Template library", body: "Proven starting points for offers, launches, reminders, recoveries and re-engagement, adapted to your brand and submitted for approval by us." },
];

const funnel = [
  { icon: Send, label: "Sent", body: "Broadcast queued to your opted-in segment" },
  { icon: CheckCheck, label: "Delivered", body: "Confirmed on the customer's phone" },
  { icon: Eye, label: "Read", body: "Opened — the moment email marketers dream about" },
  { icon: MessageSquareReply, label: "Replied", body: "Conversation started, inbox + AI agent take over" },
];

export default function Campaigns() {
  return (
    <>
      <Seo
        title="WhatsApp Campaigns & Broadcasting — EliteFlowGlobal"
        description="Segmented WhatsApp broadcast campaigns with scheduling, personalisation, approved templates and delivered/read/replied analytics."
      />
      <PageHero
        eyebrow="Campaigns & broadcasting"
        title={<>Broadcasts people <span className="marker">actually read</span></>}
        body="Email sits unopened. SMS gets ignored. A WhatsApp broadcast lands in the app your customers check all day — sent compliantly, to people who asked to hear from you."
      >
        <Btn to="/contact">Start broadcasting</Btn>
        <Btn to="/pricing" variant="ghost">See plans</Btn>
      </PageHero>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.08}>
              <article className="glass card-hover h-full rounded-3xl p-7 sm:p-8">
                <Icon size={26} className="text-lime-800" aria-hidden />
                <h2 className="font-display mt-5 text-xl font-semibold text-cream">{title}</h2>
                <p className="mt-2.5 leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Funnel */}
      <div className="relative border-y border-line bg-ink-2">
        <div className="dotted absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" aria-hidden />
        <Section id="analytics" className="relative scroll-mt-28 py-20 sm:py-28">
          <SectionHead
            eyebrow="Analytics"
            title={<>From sent to <span className="marker">sold</span>, every step visible</>}
            body="No vanity metrics. You see exactly where a campaign earns attention and where it loses it — then we help you fix the weak step."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {funnel.map(({ icon: Icon, label, body }, i) => (
              <Reveal key={label} delay={i * 0.09}>
                <li className="relative h-full rounded-3xl border border-line bg-gradient-to-b from-white to-transparent p-7">
                  <p className="font-mono text-xs text-dim">STEP {i + 1}</p>
                  <Icon size={26} className="mt-4 text-emerald-700" aria-hidden />
                  <h3 className="font-display mt-3 text-xl font-semibold text-cream">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                  {i < funnel.length - 1 && (
                    <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-lime-800 lg:block" aria-hidden>→</span>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10">
            <div className="glass rounded-3xl p-7 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-cream">What we watch with you</h3>
              <ul className="mt-4 grid gap-3 text-[15px] text-muted sm:grid-cols-3">
                {[
                  "Read and reply rates by segment and template",
                  "Opt-outs and quality signals, before they become problems",
                  "Revenue conversations: chats that became orders, bookings and calls",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-acid" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>
      </div>

      <Section className="py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead
            eyebrow="Campaign questions"
            title={<>Before your first <span className="marker">broadcast</span></>}
          />
          <Reveal delay={0.1}>
            <FaqList
              faqs={[
                { q: "How many people can I broadcast to?", a: "That depends on your number's messaging tier, which grows with quality sending on the WhatsApp Business Platform. We start you at the right tier and scale volume as your quality rating earns it." },
                { q: "Can I send offers and promotions?", a: "Yes — marketing templates exist exactly for offers, launches and re-engagement, sent to opted-in customers. Utility templates cover order updates, reminders and alerts." },
                { q: "What if customers reply with questions?", a: "That's the point. Replies open a 24-hour service window and land in your shared inbox, where your team or an AI agent continues the conversation with full context." },
                { q: "Do you write the campaign copy?", a: "We can. Template drafting, campaign copy and creative support are part of our service — or your team writes and we review for approval and performance." },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title={<>Your list is warmer than you <span className="marker">think</span></>}
        body="Bring your customer list and one offer. We'll show you the broadcast, the replies and the follow-up — live, on your use case."
        primary="Start broadcasting"
      />
    </>
  );
}
