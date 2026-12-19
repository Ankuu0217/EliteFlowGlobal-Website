import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaqList, PageHero, Reveal, Section, SectionHead, Seo } from "@/components/ui";
import { site } from "@/content/site";

const interests = [
  "Book a live demo",
  "Free AI automation audit",
  "WhatsApp campaigns & broadcasting",
  "Click-to-WhatsApp ads",
  "Pricing quote",
  "Source code / white-label",
  "Something else",
];

type Fields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
};

const empty: Fields = { name: "", email: "", phone: "", company: "", interest: interests[0], message: "" };

export default function Contact() {
  const { hash } = useLocation();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (hash === "#audit") {
      setFields((f) => ({ ...f, interest: "Free AI automation audit" }));
      document.getElementById("audit")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (fields.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = "Please enter a valid email address.";
    if (fields.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a valid phone / WhatsApp number.";
    if (fields.message.trim().length < 10) next.message = "Tell us a little about what you need (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Placeholder endpoint: opens the visitor's mail client with a prefilled
    // message to the real inbox. Replace with a form backend (see README).
    const subject = encodeURIComponent(`[${fields.interest}] ${fields.name}${fields.company ? ` — ${fields.company}` : ""}`);
    const body = encodeURIComponent(
      [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Phone / WhatsApp: ${fields.phone}`,
        `Company: ${fields.company || "—"}`,
        `Interested in: ${fields.interest}`,
        "",
        fields.message,
      ].join("\n"),
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls =
    "mt-1.5 w-full rounded-2xl border border-line bg-white px-4 py-3 text-cream placeholder:text-dim transition-colors focus:border-emerald-600/60 focus:outline-none";
  const errCls = "mt-1.5 text-sm text-red-700";

  return (
    <>
      <Seo
        title="Contact & Book a Demo — EliteFlowGlobal"
        description="Book a live WhatsApp portal demo or claim a free 30-minute AI automation audit. Email info@eliteflowglobal.com or call +91 90680 39239."
      />
      <PageHero
        eyebrow="Contact"
        title={<>Book a demo, or claim your <span className="marker">free AI audit</span></>}
        body="Tell us what you're trying to grow. We'll reply with next steps — a live portal walkthrough, an exact quote, or your free 30-minute audit slot with a roadmap in 72 hours."
      />

      <Section id="audit" className="scroll-mt-28 pb-20 sm:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <div className="space-y-4">
              <a href={`mailto:${site.email}`} className="glass card-hover flex items-center gap-4 rounded-3xl p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-200/70 to-violet-200/70">
                  <Mail size={21} className="text-lime-800" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-dim">Email</span>
                  <span className="font-display text-lg font-semibold text-cream">{site.email}</span>
                </span>
              </a>
              <a href={site.phoneHref} className="glass card-hover flex items-center gap-4 rounded-3xl p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-200/70 to-violet-200/70">
                  <Phone size={21} className="text-lime-800" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-dim">Call / WhatsApp</span>
                  <span className="font-display text-lg font-semibold text-cream">{site.phoneDisplay}</span>
                </span>
              </a>
              <div className="glass flex items-center gap-4 rounded-3xl p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-200/70 to-violet-200/70">
                  <MapPin size={21} className="text-lime-800" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-dim">Locations</span>
                  <span className="font-display text-lg font-semibold text-cream">
                    {site.locations.join(" · ")}
                  </span>
                </span>
              </div>
              <div className="rounded-3xl border border-lime-600/25 bg-gradient-to-br from-lime-200/60 via-panel to-ink-2 p-6">
                <p className="flex items-center gap-2 font-display text-lg font-semibold text-cream">
                  <Clock3 size={19} className="text-lime-800" aria-hidden /> What happens next
                </p>
                <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                  <li>1. We read your message and reply personally — no auto-responder maze.</li>
                  <li>2. A short call to understand your funnel, volume and goals.</li>
                  <li>3. Demo, quote or audit roadmap — whichever you asked for.</li>
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <div className="glass grid h-full place-items-center rounded-[2rem] p-10 text-center" role="status">
                <div>
                  <CheckCircle2 size={44} className="mx-auto text-emerald-700" aria-hidden />
                  <h2 className="font-display mt-5 text-3xl font-semibold text-cream">Your email is ready to send</h2>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
                    We've opened your mail app with everything prefilled to {site.email} —
                    just press send there. Prefer talking? Call us on {site.phoneDisplay}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setFields(empty);
                    }}
                    className="mt-7 rounded-full border border-line px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-[#101014]/30"
                  >
                    Write another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="glass rounded-[2rem] p-6 sm:p-9" aria-label="Contact form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-cream">
                    Your name *
                    <input className={inputCls} value={fields.name} onChange={set("name")} autoComplete="name" placeholder="Priya Sharma" aria-invalid={!!errors.name} />
                    {errors.name && <span className={errCls} role="alert">{errors.name}</span>}
                  </label>
                  <label className="block text-sm font-medium text-cream">
                    Work email *
                    <input type="email" className={inputCls} value={fields.email} onChange={set("email")} autoComplete="email" placeholder="priya@company.com" aria-invalid={!!errors.email} />
                    {errors.email && <span className={errCls} role="alert">{errors.email}</span>}
                  </label>
                  <label className="block text-sm font-medium text-cream">
                    Phone / WhatsApp *
                    <input type="tel" className={inputCls} value={fields.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91 98XXX XXXXX" aria-invalid={!!errors.phone} />
                    {errors.phone && <span className={errCls} role="alert">{errors.phone}</span>}
                  </label>
                  <label className="block text-sm font-medium text-cream">
                    Company
                    <input className={inputCls} value={fields.company} onChange={set("company")} autoComplete="organization" placeholder="Company Pvt. Ltd." />
                  </label>
                  <label className="block text-sm font-medium text-cream sm:col-span-2">
                    I'm interested in
                    <select className={`${inputCls} appearance-none [&>option]:bg-panel`} value={fields.interest} onChange={set("interest")}>
                      {interests.map((i) => (
                        <option key={i} value={i}>{i}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-cream sm:col-span-2">
                    What are you trying to grow? *
                    <textarea
                      className={`${inputCls} min-h-32 resize-y`}
                      value={fields.message}
                      onChange={set("message")}
                      placeholder="We get ~200 enquiries a month and follow-up is manual. We want WhatsApp broadcasts + faster replies…"
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <span className={errCls} role="alert">{errors.message}</span>}
                  </label>
                </div>
                <button
                  type="submit"
                  className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#101014] px-6 py-3.5 font-display text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#23232b] sm:w-auto"
                >
                  Send message
                  <Send size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                </button>
                <p className="mt-4 text-xs leading-relaxed text-dim">
                  Submitting opens your mail app with the message prefilled to {site.email}.
                  We only use your details to reply to this enquiry.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </Section>

      <Section className="pb-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Before you write" title={<>Quick <span className="marker">answers</span></>} />
          <Reveal delay={0.1}>
            <FaqList
              faqs={[
                { q: "How fast will you reply?", a: "Personally, and promptly during business hours. If it's urgent, call or WhatsApp us on +91 90680 39239." },
                { q: "What should I prepare for the demo?", a: "Just your current funnel: how enquiries arrive, roughly how many, and what a good outcome looks like. We'll show the portal against that, not a generic script." },
                { q: "Is the AI audit really free?", a: "Yes — 30 minutes, a practical automation roadmap within 72 hours, and no obligation. If we're not the right fit, the roadmap is still yours." },
              ]}
            />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
