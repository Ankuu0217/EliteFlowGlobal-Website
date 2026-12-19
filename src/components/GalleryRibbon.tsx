import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Bot,
  Code2,
  Inbox,
  LayoutTemplate,
  Megaphone,
} from "lucide-react";

/**
 * Gallery equivalent (in-house, CSS 3D): editorial panels orbiting a
 * vertical axis. Pauses on hover/focus, static under reduced motion,
 * drag or use the buttons to rotate. Panels stay readable links-free
 * summaries; full detail lives on /platform.
 */
const modules = [
  { icon: Megaphone, title: "Campaigns", body: "Segmented broadcasts with scheduling, personalisation variables and quality monitoring.", tone: "from-emerald-200/70" },
  { icon: Inbox, title: "Shared Inbox", body: "One business number for the whole team — assignments, labels, canned replies, AI drafts.", tone: "from-violet-200/70" },
  { icon: LayoutTemplate, title: "Templates", body: "A managed library of marketing, utility and authentication templates, approval handled.", tone: "from-lime-200/80" },
  { icon: BarChart3, title: "Analytics", body: "Delivered, read and replied on every send — plus funnel views from ad click to order.", tone: "from-teal-200/70" },
  { icon: Bot, title: "Automation", body: "Chatbot flows and AI agents that qualify leads, book calls and follow up around the clock.", tone: "from-violet-200/60" },
  { icon: Code2, title: "API & Webhooks", body: "Send messages and receive events from your CRM, store or backend with a clean REST API.", tone: "from-lime-200/60" },
];

export default function GalleryRibbon() {
  const [angle, setAngle] = useState(28);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setAngle((a) => a + 0.12), 30);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  const radius = typeof window !== "undefined" && window.innerWidth < 640 ? 235 : 330;
  return (
    <div
      className="relative mx-auto h-[380px] max-w-5xl select-none overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] sm:h-[420px]"
      style={{ perspective: "1400px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, angle };
        setPaused(true);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        setAngle(drag.current.angle + (e.clientX - drag.current.x) * 0.25);
      }}
      onPointerUp={() => (drag.current = null)}
      role="group"
      aria-label="Portal modules carousel. Drag to rotate."
    >
      <div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ transformStyle: "preserve-3d", transform: `rotateY(${angle}deg)` }}
      >
        {modules.map(({ icon: Icon, title, body, tone }, i) => {
          const a = (360 / modules.length) * i;
          const facing = Math.cos(((angle + a) * Math.PI) / 180);
          return (
            <article
              key={title}
              className="glass absolute w-[235px] rounded-3xl p-6 sm:w-[290px]"
              style={{
                transform: `translate(-50%,-50%) rotateY(${a}deg) translateZ(${radius}px)`,
                opacity: 0.3 + Math.max(0, facing) * 0.7,
                backfaceVisibility: "hidden",
                background: undefined,
              }}
              aria-hidden={facing < -0.2}
            >
              <div className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${tone} to-transparent`} aria-hidden />
              <Icon size={26} className="relative text-lime-800" aria-hidden />
              <h3 className="font-display relative mt-4 text-xl font-semibold text-cream">{title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          );
        })}
      </div>
      <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          type="button"
          aria-label="Rotate modules left"
          onClick={() => setAngle((a) => a - 60)}
          className="glass rounded-full px-4 py-2 text-xs font-medium text-cream"
        >
          ← Prev
        </button>
        <button
          type="button"
          aria-label="Rotate modules right"
          onClick={() => setAngle((a) => a + 60)}
          className="glass rounded-full px-4 py-2 text-xs font-medium text-cream"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
