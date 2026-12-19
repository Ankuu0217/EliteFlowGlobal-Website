import { PageHero, Reveal, Section, Seo } from "@/components/ui";
import { site } from "@/content/site";

/**
 * Honest placeholder legal pages. Ankit: have these reviewed by a lawyer
 * and replaced with final policy text before relying on them.
 */
function LegalShell({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: [string, string][];
}) {
  return (
    <>
      <Seo title={`${title} — EliteFlowGlobal`} description={intro} />
      <PageHero eyebrow="Legal" title={title} body={intro} />
      <Section className="pb-24">
        <Reveal>
          <div className="glass mx-auto max-w-3xl rounded-[2rem] p-8 sm:p-12">
            <p className="rounded-2xl border border-lime-600/30 bg-lime-100/70 px-5 py-4 text-sm leading-relaxed text-cream">
              This is a plain-language placeholder while our final policy is being
              reviewed. Questions in the meantime:{" "}
              <a className="font-semibold text-lime-800 underline underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
            {sections.map(([heading, body]) => (
              <div key={heading} className="mt-10">
                <h2 className="font-display text-xl font-semibold text-cream">{heading}</h2>
                <p className="mt-3 leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>
    </>
  );
}

export function Privacy() {
  return (
    <LegalShell
      title="Privacy Policy"
      intro="How EliteFlowGlobal handles the information you share with us through this website."
      sections={[
        ["What we collect", "When you contact us we receive the details you provide — name, email, phone/WhatsApp number, company and your message. Our contact form opens your own mail app, so the message travels through your email provider to our inbox."],
        ["How we use it", "Only to reply to your enquiry, arrange demos or audits, and provide services you ask for. We do not sell personal information."],
        ["WhatsApp messaging", "Campaigns we run for clients go to contacts who have opted in, using approved templates on the WhatsApp Business Platform. Recipients can opt out at any time and we honour opt-outs."],
        ["Your choices", `Ask us what we hold about you, or ask us to delete it, any time at ${site.email}.`],
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalShell
      title="Terms of Service"
      intro="The basic terms that apply to using this website and engaging EliteFlowGlobal."
      sections={[
        ["This website", "Content here describes our platform and services in general terms. Specific scope, pricing and timelines are confirmed in writing for each engagement before work begins."],
        ["WhatsApp platform rules", "Use of the WhatsApp Business Platform is also subject to Meta's terms and messaging policies, including opt-in requirements, template approval and per-message charges."],
        ["Licensing", "Subscription, white-label and source-code arrangements are governed by the licence agreement signed for that engagement. Nothing on this site transfers ownership of our platform or code by itself."],
        ["Contact", `Questions about these terms: ${site.email} · ${site.phoneDisplay} · ${site.footerLocation}.`],
      ]}
    />
  );
}
