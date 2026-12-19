import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Inbox,
  Megaphone,
  MousePointerClick,
  ShieldCheck,
} from "lucide-react";

/**
 * In-house capability carousel (built because the Originkit dust-carousel
 * fetch hit the daily limit): draggable, auto-advancing cards over a
 * drifting particle ("dust") canvas. Pauses offscreen / on hover /
 * under prefers-reduced-motion.
 */
const cards = [
  { icon: Megaphone, title: "Broadcast at scale", body: "Offers, launches and reminders to opted-in lists — segmented, personalised, scheduled.", href: "/campaigns" },
  { icon: MousePointerClick, title: "Ads that open chats", body: "Click-to-WhatsApp campaigns where the landing page is a conversation.", href: "/ads" },
  { icon: Bot, title: "AI agents on duty", body: "Follow-up, qualification and support agents that reply in seconds, 24×7.", href: "/platform#automation" },
  { icon: Inbox, title: "One inbox, whole team", body: "Assignments, labels and AI drafts so no customer waits on one person's phone.", href: "/platform" },
  { icon: ShieldCheck, title: "Compliant by design", body: "Opt-ins, approved templates and the 24-hour window handled the right way.", href: "/platform#compliance" },
  { icon: Code2, title: "Own the platform", body: "White-label it for clients or license the source code and build your product.", href: "/source-code" },
];

export default function CapabilityCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);

  // Dust particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = true;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const parts = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.0006,
      vy: -Math.random() * 0.0009 - 0.0002,
      acid: Math.random() > 0.6,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of parts) {
        if (!reduce) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.acid ? "rgba(101,163,13,.45)" : "rgba(14,159,90,.4)";
        ctx.fill();
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) draw();
    });
    io.observe(canvas);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // Gentle auto-advance
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      const el = trackRef.current;
      if (!el || paused.current) return;
      const max = el.scrollWidth - el.clientWidth;
      const next = el.scrollLeft + 340;
      el.scrollTo({ left: next > max - 10 ? 0 : next, behavior: "smooth" });
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white/60 py-4">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <div
        ref={trackRef}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-4 sm:px-8"
        aria-label="Platform capabilities"
      >
        {cards.map(({ icon: Icon, title, body, href }) => (
          <Link
            key={title}
            to={href}
            className="glass card-hover group w-[280px] shrink-0 snap-start rounded-3xl p-6 sm:w-[320px]"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-200/70 to-violet-200/70">
                <Icon size={22} className="text-lime-800" aria-hidden />
              </span>
              <ArrowUpRight size={18} className="text-dim transition-all group-hover:translate-x-0.5 group-hover:text-lime-800" aria-hidden />
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold text-cream">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </Link>
        ))}
      </div>
      <p className="relative px-5 pb-2 font-mono text-[11px] uppercase tracking-widest text-dim sm:px-8">
        Drag / scroll — tap a card to go deeper
      </p>
    </div>
  );
}
