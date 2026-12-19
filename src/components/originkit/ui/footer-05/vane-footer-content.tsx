/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

// REBRAND NOTE (EliteFlowGlobal): Originkit footer-05 structure, hourglass
// light and animated wordmark kept as delivered; only copy, brand strings
// and links were changed from the demo brand to EliteFlowGlobal real routes.
import FooterBg from "@/components/originkit/ui/footer-05/footer-bg";
import Wordmark from "@/components/originkit/ui/footer-05/wordmark";

const cols: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "Platform",
    links: [
      { text: "WhatsApp API & portal", href: "/platform" },
      { text: "Campaigns & broadcasting", href: "/campaigns" },
      { text: "Click-to-WhatsApp ads", href: "/ads" },
      { text: "Pricing", href: "/pricing" },
      { text: "Source code & white-label", href: "/source-code" },
    ],
  },
  {
    label: "Company",
    links: [
      { text: "Industries", href: "/industries" },
      { text: "About us", href: "/about" },
      { text: "Book a live demo", href: "/contact" },
      { text: "Free AI audit", href: "/contact#audit" },
      { text: "Privacy", href: "/privacy" },
      { text: "Terms", href: "/terms" },
    ],
  },
  {
    label: "Contact",
    links: [
      { text: "info@eliteflowglobal.com", href: "mailto:info@eliteflowglobal.com" },
      { text: "+91 90680 39239", href: "tel:+919068039239" },
      { text: "Gurugram · Mumbai · Bengaluru", href: "/about#locations" },
    ],
  },
];

export default function VaneFooter() {
  return (
    <footer className="vfoot" aria-label="Site footer">
      <FooterBg />
      <div className="vfoot-wrap">
        <div className="vfoot-top">
          <div>
            <a className="vfoot-brand" href="/" aria-label="EliteFlowGlobal home">EliteFlowGlobal</a>
            <p className="vfoot-pitch">
              WhatsApp messaging that sells — API campaigns, broadcasting and
              click-to-WhatsApp ads from our own portal, with AI automation
              underneath. Less busywork. More business.
            </p>
            <ul className="vfoot-social">
              <li><a href="mailto:info@eliteflowglobal.com">Email us</a></li>
              <li><a href="tel:+919068039239">Call us</a></li>
              <li><a href="/contact">Book a demo</a></li>
            </ul>
          </div>
          <nav className="vfoot-cols" aria-label="Footer">
            {cols.map((col) => (
              <ul key={col.label} aria-label={col.label}>
                {col.links.map((l) => (
                  <li key={l.text}><a href={l.href}>{l.text}</a></li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="vfoot-stage" aria-hidden="true">
          <Wordmark />
          <div className="vfoot-guides">
            <div className="h" />
            <span className="tick" style={{ left: 0, top: "6%" }} />
            <span className="tick" style={{ left: "100%", top: "6%" }} />
            <span className="lbl" style={{ left: 4, top: "calc(6% - 18px)" }}>EST. FLOW</span>
          </div>
        </div>
        <div className="vfoot-bottom">
          <span>© 2026 EliteFlowGlobal · Gurugram, Haryana. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
