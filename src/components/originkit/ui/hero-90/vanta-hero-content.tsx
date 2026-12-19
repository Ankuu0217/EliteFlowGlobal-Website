/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";

import OnyxRiddle from "@/components/originkit/ui/hero-90/onyx-riddle";
import ScanGridButton from "@/components/originkit/ui/hero-90/scan-grid-button";
import TextColourSweep from "@/components/originkit/ui/hero-90/text-colour-sweep";
import { michroma, switzer } from "@/components/originkit/ui/hero-90/fonts";

const INK = "#111114";
const SOFT = { type: "spring" as const, bounce: 0.1, duration: 0.9 };
const FLUID = { type: "spring" as const, bounce: 0, duration: 0.5 };
const STAT_FONT = {
  fontFamily: "var(--font-michroma), system-ui, sans-serif",
  fontSize: "44px",
  fontWeight: 400,
  letterSpacing: "-0.02em",
  lineHeight: "1em",
};
const SWEEP = {
  type: "tween" as const,
  duration: 0.7,
  ease: "easeOut" as const,
};
const BTN_COLORS = {
  fill: INK,
  hoverFill: INK,
  textColor: "#FFFFFF",
  hoverTextColor: "#0C7A3E",
};
const BTN_BORDER = {
  borderColor: "rgba(12, 122, 62, 0.5)",
  borderStyle: "solid",
  borderWidth: 1,
};
const BTN_SCAN = { color: "#25D366", speed: 50 };
const BTN_ICON = {
  side: "right",
  size: 14,
  type: "symbol",
  symbol: "→",
  color: "#25D366",
  hoverColor: "#FFFFFF",
  padding: 0,
  rounded: 0,
};
const BTN_FONT = {
  fontFamily: "var(--font-michroma), system-ui, sans-serif",
  fontSize: 12,
  fontWeight: 400,
  letterSpacing: "0.03em",
  lineHeight: "1.2em",
};

// The cube's finish; picking one re-dresses it.
const FINISHES = [
  { id: "onyx", label: "Ink", body: "#14141c", panel: "#26262f", glow: "#25D366", swatch: "#14141c" },
  { id: "graphite", label: "Acid", body: "#1c1e10", panel: "#3a3f1c", glow: "#E4FF3A", swatch: "#b9d62e" },
  { id: "signal", label: "Violet", body: "#191126", panel: "#3b2470", glow: "#8A63FF", swatch: "#6C3CF5" },
] as const;
type Finish = (typeof FINISHES)[number]["id"];

// What the portal does, one word to a face of the cube.
const WORDS = ["SEND", "CHAT", "SELL", "GROW"];

// REBRAND NOTE (EliteFlowGlobal): Originkit hero-90 mechanics/effects kept as delivered;
// only copy, brand colours and links were changed from the demo brand to EliteFlowGlobal.
// Centrepiece is OriginKit's Onyx Riddle cube spelling SEND / CHAT / SELL / GROW; it
// scrambles and solves itself, leans toward the pointer and spins when dragged.
export default function VantaHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [finish, setFinish] = useState<Finish>("onyx");
  const [walk, setWalk] = useState(true);
  const [log, setLog] = useState<string[]>(["Portal · ready"]);
  const [turn, setTurn] = useState(0);
  const [near, setNear] = useState(false);

  const say = (s: string) => setLog((l) => [s, ...l].slice(0, 3));

  // Where the cursor is: drives the live-portal card readouts.
  useEffect(() => {
    const host = rootRef.current;
    if (!host) return;
    let last = 0;
    const move = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 80) return;
      last = now;
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      setTurn(Math.round(x * 70));
      setNear(Math.hypot(x, y) < 0.22);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const f = FINISHES.find((x) => x.id === finish)!;
  const status = near ? "Chat open" : walk ? "Broadcasting" : "Paused";

  return (
    <MotionConfig reducedMotion="user" transition={SOFT}>
      <div
        ref={rootRef}
        className={`vt ${michroma.variable} ${switzer.variable}`}
      >
        {/* EliteFlow wordmark, huge and faint, behind the cube. */}
        <motion.span
          className="vt-word"
          aria-hidden
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          ELITEFLOW
        </motion.span>

        {/* OriginKit Onyx Riddle: the cube that scrambles and solves itself. Drag to spin it. */}
        <div
          className="vt-glass"
          aria-label="A dark puzzle cube spelling SEND, CHAT, SELL and GROW that solves itself. Drag to spin it."
          role="img"
        >
          <OnyxRiddle
            words={WORDS}
            background="transparent"
            grid="2"
            font={{ fontFamily: michroma.style.fontFamily, fontWeight: 400, fontStyle: "normal" }}
            textColor="#F2EEE8"
            colors={{ body: f.body, panel: f.panel, glow: f.glow }}
            scale={80}
            twist={-3}
            speed={walk ? 5 : 0}
            parallax={10}
            drag
            placement={{ x: 0, y: 2, angle: 0, tilt: 0 }}
            style={{ minWidth: 0, minHeight: 0 }}
          />
        </div>

        <motion.header
          className="vt-top"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <a className="vt-logo" href="/" aria-label="EliteFlowGlobal home">
            <VMark />
            <span>
              EliteFlowGlobal
              <em>Less busywork. More business.</em>
            </span>
          </a>
          <nav aria-label="Primary">
            <a href="/platform" data-on>
              Platform
            </a>
            <a href="/campaigns">Campaigns</a>
            <a href="/pricing">Pricing</a>
          </nav>
          {/* OriginKit Scan Grid Button: the primary action. */}
          <ScanGridButton
            label="Book a live demo"
            font={BTN_FONT}
            padding="12px 20px"
            rounded={10}
            gap={10}
            colors={BTN_COLORS}
            border={BTN_BORDER}
            scan={BTN_SCAN}
            glitchIntensity={0.12}
            addIcon
            icon={BTN_ICON}
            link="/contact"
          />
        </motion.header>

        <motion.p
          className="vt-mission"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.5 }}
        >
          <span className="vt-tag">WhatsApp API · Campaigns · AI</span>
          <span className="vt-head">
            WhatsApp messaging
            <br />
            that sells.
          </span>
          Broadcast offers, run click-to-WhatsApp ads and let AI agents follow
          up every lead — from one portal your team will actually enjoy using.
          <a href="/platform" style={{ fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 4 }}>
            Explore the platform →
          </a>
        </motion.p>

        {/* Live portal card, driven by the same pointer. */}
        <motion.aside
          className="vt-tele"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...SOFT, delay: 0.6 }}
        >
          <div className="vt-tele-head">
            <b>Live portal</b>
            <span>
              <i data-on={near || walk ? "" : undefined} />
              {status}
            </span>
          </div>
          <dl>
            <div>
              <dt>Queue</dt>
              <dd>{Math.abs(turn)} msgs</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>{walk ? "Auto" : "Manual"}</dd>
            </div>
            <div>
              <dt>Inbox</dt>
              <dd>Shared</dd>
            </div>
          </dl>
          <ul className="vt-log" aria-label="Recent portal activity">
            {log.map((l, k) => (
              <motion.li
                key={`${l}-${log.length}-${k}`}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1 - k * 0.3, y: 0 }}
                transition={FLUID}
              >
                {l}
              </motion.li>
            ))}
          </ul>
        </motion.aside>

        <motion.div
          className="vt-stat"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.7 }}
        >
          {/* OriginKit Text Colour Sweep: the figure sweeps in emerald. */}
          <TextColourSweep
            text="24×7"
            tag="span"
            color={INK}
            waveColor="#0C7A3E"
            colorSpread={90}
            startY={10}
            stagger={0.05}
            transition={SWEEP}
            font={STAT_FONT}
          />
          <span>AI follow-up on every lead, day and night</span>
        </motion.div>

        {/* The console drives the cube directly. */}
        <motion.div
          className="vt-console"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.8 }}
        >
          <div className="vt-seg" role="radiogroup" aria-label="Cube finish">
            {FINISHES.map((x) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={finish === x.id}
                data-on={finish === x.id || undefined}
                onClick={() => {
                  setFinish(x.id);
                  say(`Theme · ${x.label}`);
                }}
              >
                <i style={{ background: x.swatch }} />
                <em>{x.label}</em>
              </button>
            ))}
          </div>
          <button
            className="vt-walk"
            data-on={walk || undefined}
            aria-pressed={walk}
            onClick={() => {
              setWalk(!walk);
              say(walk ? "Broadcast paused" : "Broadcast resumed");
            }}
          >
            {walk ? "Pause" : "Resume"}
          </button>
        </motion.div>
      </div>
    </MotionConfig>
  );
}

// EliteFlow mark: an E-flow chevron cut from a hexagon.
function VMark() {
  return (
    <svg className="vt-mark" viewBox="0 0 28 28" aria-hidden>
      <path d="M14 2 25 8.5v11L14 26 3 19.5v-11Z" />
      <path d="M9 10l5 9 5-9" />
    </svg>
  );
}
