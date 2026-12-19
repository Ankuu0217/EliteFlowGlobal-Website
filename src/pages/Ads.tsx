import {
  Bot,
  Database,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Palette,
  Repeat,
  Target,
} from "lucide-react";
import { Btn, CtaBand, FaqList, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";

const funnel = [
  { icon: Megaphone, title: "Ad", body: "Facebook / Instagram creative built to start a chat, not a bounce." },
  { icon: MousePointerClick, title: "Click", body: "One tap opens WhatsApp with a pre-filled message. No forms, no friction." },
  { icon: MessageCircle, title: "Chat", body: "AI agent greets, answers and qualifies in seconds — while intent is hot." },
  { icon: Database, title: "CRM", body: "Lead, conversation and outcome synced to your CRM automatically." },
];

const features = [
  { icon: Target, title: "Lead generation that talks back", body: "Click-to-WhatsApp ads turn scrollers into conversations. Every lead arrives with a name, a number and a question already asked — not a form row to chase." },
  { icon: Repeat, title: "Retargeting with a memory", body: "Re-engage people who chatted but didn't buy, visited but didn't enquire, or bought once and went quiet — with broadcast follow-ups they'll actually see." },
  { icon: Palette, title: "Creative & content, handled", body: "Our creative AI and content desk produce ad variations, hooks and visuals, then iterate on what the conversations tell us — not just click-through rates." },
  { icon: Bot, title: "AI ad optimisation", body: "We optimise toward qualified chats and booked outcomes, feeding conversation quality back into targeting and budget decisions." },
];

export default function Ads() {
  return (
    <>
      <Seo
        title="Click-to-WhatsApp Ads — EliteFlowGlobal"
        description="Meta click-to-WhatsApp ads, lead generation and retargeting that open a conversation — with AI follow-up and CRM sync built in."
      />
      <PageHero
        eyebrow="Click-to-WhatsApp ads"
        title={<>Ads that open a <span className="marker">conversation</span>, not a landing page</>}
        body="Every click lands in WhatsApp with your team — and your AI agent — already there. It's the shortest distance between seeing an ad and becoming a customer."
      >
        <Btn to="/contact">Book a live demo</Btn>
        <Btn to="/campaigns" variant="ghost">See broadcasting</Btn>
      </PageHero>

      {/* Funnel diagram */}
      <Section className="pb-20 sm:pb-28">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Ad to CRM funnel">
          {funnel.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.09}>
              <li className="relative h-full overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-violet-200/50 to-white p-7">
                <p className="font-mono text-xs text-dim">0{i + 1}</p>
                <Icon size={28} className="mt-4 text-lime-800" aria-hidden />
                <h2 className="font-display mt-3 text-2xl font-semibold text-cream">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                {i < funnel.length - 1 && (
                  <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-lg text-emerald-700 lg:block" aria-hidden>→</span>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <SectionHead
          eyebrow="Why it works"
          title={<>Intent is highest in the <span className="marker">first minute</span></>}
          body="A lead form asks people to wait. A WhatsApp chat answers now, qualifies gently and books the next step before a competitor's callback. That's the whole strategy — executed properly."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.08}>
              <article className="glass card-hover h-full rounded-3xl p-7 sm:p-8">
                <Icon size={26} className="text-emerald-700" aria-hidden />
                <h3 className="font-display mt-5 text-xl font-semibold text-cream">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead
            eyebrow="Ad questions"
            title={<>Before you spend a <span className="marker">rupee</span></>}
          />
          <Reveal delay={0.1}>
            <FaqList
              faqs={[
                { q: "Which ad platforms does this work with?", a: "Click-to-WhatsApp ads run across Meta placements — Facebook and Instagram feeds, stories and reels. We set up the ad account connection to your WhatsApp number with you." },
                { q: "Who replies to the chats the ads generate?", a: "Your team, an AI follow-up agent, or both. Most clients let the agent greet, qualify and book, with humans stepping in for the close — all inside the shared inbox." },
                { q: "Can you make the ad creative too?", a: "Yes. Creative AI, copy and content systems are core services here. We produce variations, test hooks and let conversation quality decide the winners." },
                { q: "How is success measured?", a: "Chats started, leads qualified, calls and orders booked — tracked from ad click through conversation to CRM outcome, not just impressions and clicks." },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title={<>Turn your next ad click into a <span className="marker">customer chat</span></>}
        body="Show us your current funnel. We'll map the click-to-WhatsApp version — creative, chat flow, follow-up and CRM sync included."
      />
    </>
  );
}
