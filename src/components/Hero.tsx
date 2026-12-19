import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCheck,
  Code2,
  Inbox,
  Megaphone,
  MousePointerClick,
  Send,
  Users,
} from "lucide-react";
import { site } from "@/content/site";

/**
 * Light premium hero (replaces Originkit hero-90, whose dark cube stage
 * could not be themed to the owner's chosen light style).
 * Layout inspired by the Refero reference: calm centred promise on a bright
 * canvas, radial collage of floating saturated product cards cropped by the
 * viewport, soft-focus peripheral cards, clear central safe area.
 * All cards/copy are original EliteFlowGlobal WhatsApp UI fragments.
 * Decorative cards are aria-hidden; the promise + CTAs carry the meaning.
 */

type CardDef = {
  label: string;
  icon: typeof Megaphone;
  field: string; // saturated colour-field gradient
  pos: string; // absolute position (desktop)
  width: string;
  tilt: string;
  drift: string;
  delay: string;
  depth: number; // parallax factor
  blur?: boolean;
  children: ReactNode;
};

function Row({ name, meta, value }: { name: string; meta: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/25 text-[10px] font-bold text-white">
        {name[0]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11px] font-semibold leading-tight text-white">{name}</span>
        <span className="block truncate text-[10px] leading-tight text-white/70">{meta}</span>
      </span>
      <span className="text-[10px] font-semibold text-white/90">{value}</span>
    </div>
  );
}

function Bubble({ children, mine = false }: { children: ReactNode; mine?: boolean }) {
  return (
    <div
      className={`max-w-[92%] rounded-xl px-2.5 py-2 text-[11px] leading-snug ${
        mine ? "ml-auto rounded-tr-sm bg-white text-[#101014]" : "rounded-tl-sm bg-white/20 text-white"
      }`}
    >
      {children}
    </div>
  );
}

const cards: CardDef[] = [
  {
    label: "Broadcast campaign",
    icon: Megaphone,
    field: "from-[#0e9f5a] via-[#12b76a] to-[#067647]",
    pos: "left-[4%] top-[13%]",
    width: "w-56",
    tilt: "-2deg",
    drift: "7.5s",
    delay: "0s",
    depth: 14,
    children: (
      <div className="space-y-2">
        <Row name="Festive offer" meta="Repeat buyers" value="Live" />
        <Row name="Cart recovery" meta="Last 7 days" value="Read" />
        <Row name="Lead welcome" meta="Always on" value="Replied" />
      </div>
    ),
  },
  {
    label: "Template message",
    icon: Send,
    field: "from-[#0ea5b7] via-[#13a8d6] to-[#0277a8]",
    pos: "left-[39%] top-[8.5%]",
    width: "w-48",
    tilt: "1.5deg",
    drift: "8.5s",
    delay: ".6s",
    depth: 8,
    children: (
      <div className="space-y-2">
        <Bubble mine>
          Hi Priya, your order is on its way. Track it here →
          <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-[#62636b]">
            10:42 <CheckCheck size={11} className="text-sky-600" aria-hidden />
          </span>
        </Bubble>
        <p className="font-mono text-[9px] uppercase tracking-widest text-white/80">order_update_v1 · Approved</p>
      </div>
    ),
  },
  {
    label: "Click-to-WhatsApp ad",
    icon: MousePointerClick,
    field: "from-[#e04a7a] via-[#c94e72] to-[#9d2c54]",
    pos: "right-[5%] top-[11%]",
    width: "w-56",
    tilt: "2deg",
    drift: "7s",
    delay: ".3s",
    depth: 16,
    children: (
      <div className="space-y-2">
        <p className="font-display text-sm font-semibold leading-tight text-white">Ad click → chat opened</p>
        <Bubble>Hi! I saw your ad. Is the annual plan available?</Bubble>
        <p className="font-mono text-[9px] uppercase tracking-widest text-white/80">Meta ads · Instant reply</p>
      </div>
    ),
  },
  {
    label: "Shared inbox",
    icon: Inbox,
    field: "from-[#34b8a7] via-[#0e9384] to-[#06756b]",
    pos: "left-[1.5%] top-[46%]",
    width: "w-60",
    tilt: "-1.5deg",
    drift: "9s",
    delay: "1s",
    depth: 10,
    children: (
      <div className="space-y-2">
        <Row name="Aarav M." meta="Is the blue one in stock?" value="AI" />
        <Row name="Sana K." meta="Can I book for Sunday?" value="Priya" />
        <Row name="Rohan D." meta="Payment done ✓" value="Done" />
      </div>
    ),
  },
  {
    label: "AI agent reply",
    icon: Bot,
    field: "from-[#8a5cf6] via-[#6c3cf5] to-[#4c1d95]",
    pos: "right-[2%] top-[44%]",
    width: "w-60",
    tilt: "1.5deg",
    drift: "8s",
    delay: ".9s",
    depth: 12,
    children: (
      <div className="space-y-2">
        <Bubble>Do you deliver to Gurugram?</Bubble>
        <Bubble mine>Yes — and I can book your demo for tomorrow 11 AM. Shall I?</Bubble>
        <p className="font-mono text-[9px] uppercase tracking-widest text-white/80">Qualified · CRM updated</p>
      </div>
    ),
  },
  {
    label: "Delivery analytics",
    icon: BarChart3,
    field: "from-[#f08c3a] via-[#e06a1b] to-[#b34a0e]",
    pos: "bottom-[7%] left-[9%]",
    width: "w-56",
    tilt: "2deg",
    drift: "7.8s",
    delay: ".5s",
    depth: 15,
    children: (
      <div>
        <div className="flex h-16 items-end gap-1.5" aria-hidden>
          {[38, 52, 44, 63, 58, 74, 86, 97].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-white/85" />
          ))}
        </div>
        <p className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-widest text-white/85">
          <span>Delivered</span><span>Read</span><span>Replied</span>
        </p>
      </div>
    ),
  },
  {
    label: "Audience segment",
    icon: Users,
    field: "from-[#2f7fd0] via-[#1d6fb8] to-[#144e85]",
    pos: "bottom-[4%] left-[37%]",
    width: "w-52",
    tilt: "-2deg",
    drift: "8.8s",
    delay: "1.2s",
    depth: 7,
    children: (
      <div className="space-y-2">
        <Row name="Opted-in list" meta="Repeat buyers" value="Segment" />
        <div className="flex flex-wrap gap-1.5">
          {["{{name}}", "{{offer}}", "{{link}}"].map((v) => (
            <span key={v} className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono text-[10px] text-white">{v}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    label: "White-label portal",
    icon: Code2,
    field: "from-[#5b8c5a] via-[#3f7a52] to-[#275c3a]",
    pos: "bottom-[8%] right-[8%]",
    width: "w-56",
    tilt: "-1.5deg",
    drift: "7.2s",
    delay: ".2s",
    depth: 14,
    children: (
      <div className="space-y-1.5 font-mono text-[10.5px] leading-relaxed text-white/90">
        <p><span className="text-[#e4ff3a]">POST</span> /v1/messages</p>
        <p className="text-white/70">template: "order_update_v1"</p>
        <p className="text-white/70">status: "queued" → delivered</p>
        <p className="pt-1 font-sans text-[10px] font-semibold uppercase tracking-widest text-white/80">
          Your brand · Your product
        </p>
      </div>
    ),
  },
  // Peripheral soft-focus cards, cropped by the viewport edges
  {
    label: "Campaigns",
    icon: Megaphone,
    field: "from-[#75865b] to-[#4c5a3a]",
    pos: "-left-24 top-[24%]",
    width: "w-52",
    tilt: "-4deg",
    drift: "10s",
    delay: ".4s",
    depth: 22,
    blur: true,
    children: <Row name="Reminder flow" meta="Appointments" value="Sent" />,
  },
  {
    label: "Inbox",
    icon: Inbox,
    field: "from-[#754a9b] to-[#4a2c66]",
    pos: "-right-24 top-[26%]",
    width: "w-52",
    tilt: "4deg",
    drift: "10.5s",
    delay: ".8s",
    depth: 22,
    blur: true,
    children: <Row name="New enquiry" meta="Just now" value="Reply" />,
  },
];

function FloatingCard({ card, px, py }: { card: CardDef; px: number; py: number }) {
  const Icon = card.icon;
  return (
    <div
      aria-hidden
      className={`absolute z-0 hidden lg:block ${card.pos} ${card.width}`}
      style={{ transform: `translate3d(${px * card.depth}px, ${py * card.depth}px, 0)` }}
    >
      <div
        className="hero-card"
        style={
          {
            "--tilt": card.tilt,
            "--drift": card.drift,
            "--delay": card.delay,
          } as CSSProperties
        }
      >
        <div
          className={`hero-card-inner overflow-hidden rounded-[1.4rem] bg-gradient-to-br p-4 ${card.field} ${
            card.blur ? "opacity-80 blur-[2.5px]" : ""
          }`}
        >
          <p className="mb-3 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-white/85">
            <Icon size={12} aria-hidden /> {card.label}
          </p>
          <div className="rounded-2xl bg-white/12 p-3 backdrop-blur-[2px]">{card.children}</div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [par, setPar] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPar({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    });
  };

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] as const },
        };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden"
      aria-label="EliteFlowGlobal — WhatsApp API platform"
    >
      {/* soft colour washes behind the collage */}
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-emerald-300/25 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-300/25 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-lime-200/30 blur-[110px]" aria-hidden />

      {cards.map((c) => (
        <FloatingCard key={c.label + c.pos} card={c} px={par.x} py={par.y} />
      ))}

      {/* Centred promise — clear safe area, never overlapped by cards */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-5 pb-24 pt-36 text-center sm:px-8 lg:pb-28">
        <motion.p {...rise(0)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-1.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.18em] text-muted shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-wa animate-pulse-dot" aria-hidden />
            WhatsApp API · Campaigns · AI automation
          </span>
        </motion.p>

        <motion.h1
          {...rise(0.08)}
          className="font-display mt-7 text-[3.4rem] font-semibold leading-[0.98] tracking-[-0.035em] text-cream sm:text-7xl lg:text-[5.6rem]"
        >
          The API for
          <br />
          <span className="text-emerald-700">WhatsApp</span>
          <span className="text-lime-600">.</span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Launch broadcast campaigns, click-to-WhatsApp ads and AI follow-up
          from one portal — on your own verified number, under your brand.
          {` ${site.tagline}`}
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#101014] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_36px_-14px_rgba(16,16,20,.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#23232b]"
          >
            Book a demo
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <Link
            to="/platform"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/85 px-7 py-3.5 text-sm font-semibold text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#101014]/30"
          >
            Get API access
          </Link>
        </motion.div>

        <motion.p {...rise(0.32)} className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
          Free 30-min AI audit · Roadmap in 72 hours
        </motion.p>

        {/* Mobile / tablet: mini colour-card strip below the promise */}
        <div className="mt-14 grid w-full max-w-lg grid-cols-3 gap-3 lg:hidden" aria-hidden>
          {[
            { icon: Megaphone, label: "Broadcast", field: "from-[#0e9f5a] to-[#067647]" },
            { icon: Inbox, label: "Shared inbox", field: "from-[#8a5cf6] to-[#4c1d95]" },
            { icon: MousePointerClick, label: "Ads → chat", field: "from-[#e04a7a] to-[#9d2c54]" },
          ].map(({ icon: Icon, label, field }, i) => (
            <div
              key={label}
              className="hero-card"
              style={{ "--tilt": `${(i - 1) * 2}deg`, "--drift": `${7 + i}s`, "--delay": `${i * 0.4}s` } as CSSProperties}
            >
              <div className={`hero-card-inner rounded-2xl bg-gradient-to-br p-3.5 text-left ${field}`}>
                <Icon size={18} className="text-white" aria-hidden />
                <p className="mt-2 text-[11px] font-semibold leading-tight text-white">{label}</p>
                <div className="mt-2 space-y-1" aria-hidden>
                  <span className="block h-1.5 w-4/5 rounded bg-white/50" />
                  <span className="block h-1.5 w-3/5 rounded bg-white/35" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
