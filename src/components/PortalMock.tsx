import { useState } from "react";
import {
  BarChart3,
  CheckCheck,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Send,
  Sparkles,
  Users,
} from "lucide-react";

const tabs = [
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "broadcast", label: "Broadcast composer", icon: Send },
  { id: "inbox", label: "Shared inbox", icon: Inbox },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
] as const;

type TabId = (typeof tabs)[number]["id"];

const bars = [38, 52, 44, 63, 58, 74, 69, 86, 78, 92, 84, 97];

function Campaigns() {
  const rows = [
    ["Festive offer — repeat buyers", "Delivered", "Read", "Replied"],
    ["Cart recovery — last 7 days", "Delivered", "Read", "Replied"],
    ["Appointment reminders", "Scheduled", "—", "—"],
    ["New lead welcome flow", "Always on", "Read", "Replied"],
  ];
  return (
    <div className="space-y-3">
      {rows.map(([name, a, b, c], i) => (
        <div key={name} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-cream/[.03] px-4 py-3.5">
          <span className={`h-2 w-2 rounded-full ${i === 2 ? "bg-acid" : "bg-wa"} animate-pulse-dot`} aria-hidden />
          <p className="min-w-44 flex-1 text-sm font-medium text-cream">{name}</p>
          {[a, b, c].map((s, j) => (
            <span key={j} className={`rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted ${j === 2 ? "hidden sm:block" : ""}`}>
              {s}
            </span>
          ))}
        </div>
      ))}
      <p className="pt-1 text-xs text-dim">Segment, schedule and personalise — then watch replies land in the shared inbox.</p>
    </div>
  );
}

function Broadcast() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_240px]">
      <div className="space-y-3">
        <label className="block text-xs font-medium text-muted">
          Audience segment
          <span className="mt-1.5 flex items-center gap-2 rounded-xl border border-line bg-cream/[.03] px-3.5 py-2.5 text-sm text-cream">
            <Users size={15} className="text-lime-800" aria-hidden /> Opted-in customers · Repeat buyers
          </span>
        </label>
        <label className="block text-xs font-medium text-muted">
          Approved template
          <span className="mt-1.5 block rounded-xl border border-line bg-cream/[.03] px-3.5 py-2.5 text-sm text-cream">
            festive_offer_v2 · Marketing
          </span>
        </label>
        <div className="flex flex-wrap gap-2 pt-1">
          {["{{name}}", "{{offer}}", "{{link}}"].map((v) => (
            <span key={v} className="rounded-lg bg-violet-100 px-2.5 py-1 font-mono text-xs text-violet-900">{v}</span>
          ))}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-wa px-4 py-1.5 text-xs font-semibold text-[#101014]">
            <Send size={13} aria-hidden /> Send broadcast
          </span>
        </div>
      </div>
      <div className="rounded-3xl border border-line bg-[#e9f5ee] p-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-700">Preview</p>
        <div className="mt-3 rounded-2xl rounded-tl-md bg-white p-3.5 text-sm leading-relaxed text-cream shadow-sm">
          Hi Priya, your festive offer is live — 20% off until Sunday. Tap below to shop.
          <span className="mt-2 flex items-center justify-end gap-1 text-[10px] text-dim">
            10:42 <CheckCheck size={13} className="text-sky-600" aria-hidden />
          </span>
        </div>
        <div className="mt-2 rounded-xl border border-emerald-600/30 bg-white/70 py-2 text-center text-xs font-medium text-emerald-700">Shop the offer</div>
      </div>
    </div>
  );
}

function InboxPanel() {
  const chats = [
    ["Aarav M.", "Is the blue one in stock?", "AI agent replied · qualified"],
    ["Sana K.", "Can I book for Sunday?", "Assigned to Priya"],
    ["Rohan D.", "Payment done, screenshot attached", "Order confirmed"],
  ];
  return (
    <div className="space-y-3">
      {chats.map(([name, msg, status]) => (
        <div key={name} className="flex items-center gap-3.5 rounded-2xl border border-line bg-cream/[.03] px-4 py-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-emerald-500 font-display text-sm font-bold text-white">
            {name[0]}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-cream">{name}</p>
            <p className="truncate text-sm text-muted">{msg}</p>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted sm:inline-flex">
            <Sparkles size={12} className="text-lime-800" aria-hidden /> {status}
          </span>
        </div>
      ))}
      <p className="pt-1 text-xs text-dim">One number, whole team: assignments, labels and AI drafts keep replies fast and consistent.</p>
    </div>
  );
}

function Analytics() {
  return (
    <div>
      <div className="flex h-40 items-end gap-2 sm:gap-3" role="img" aria-label="Illustrative bar chart of campaign replies trending upward">
        {bars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-lg ${i > 8 ? "bg-gradient-to-t from-emerald-500/70 to-lime-500" : "bg-gradient-to-t from-violet-300 to-violet-500"}`}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        {["Delivered", "Read", "Replied"].map((label) => (
          <div key={label} className="rounded-2xl border border-line bg-cream/[.03] px-3 py-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-dim">{label}</p>
            <p className="mt-1 font-display text-sm font-semibold text-cream">Tracked live</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PortalMock() {
  const [tab, setTab] = useState<TabId>("campaigns");
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-emerald-300/30 via-transparent to-violet-300/40 blur-2xl" aria-hidden />
      <div className="glass relative overflow-hidden rounded-[1.75rem] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cream/20" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-cream/20" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-acid/70" aria-hidden />
          <span className="ml-3 inline-flex items-center gap-2 font-mono text-xs text-muted">
            <LayoutDashboard size={14} className="text-lime-800" aria-hidden />
            portal.eliteflowglobal.com
          </span>
          <span className="ml-auto hidden rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-dim sm:block">
            Illustrative interface
          </span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto px-4 pt-4 no-scrollbar" role="tablist" aria-label="Portal modules">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                tab === id ? "bg-[#101014] text-white" : "border border-line text-muted hover:text-cream"
              }`}
            >
              <Icon size={15} aria-hidden /> {label}
            </button>
          ))}
        </div>
        <div className="p-5 sm:p-6" role="tabpanel">
          {tab === "campaigns" && <Campaigns />}
          {tab === "broadcast" && <Broadcast />}
          {tab === "inbox" && <InboxPanel />}
          {tab === "analytics" && <Analytics />}
        </div>
      </div>
    </div>
  );
}
