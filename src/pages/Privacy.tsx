import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";

const sections = [
  {
    n: "01",
    h: "What we collect",
    body: "Only what you enter yourself in the contact form: name, phone number, email, company, the service you are interested in, and your message. Site statistics are collected anonymously through Plausible, with no cookies and no tracking across sites.",
  },
  {
    n: "02",
    h: "What we use it for",
    body: "To reply to your enquiry, and to improve our content and services. We do not sell, exchange or pass your data to third parties for marketing.",
  },
  {
    n: "03",
    h: "How long we keep it",
    body: "As long as we need it to stay in touch and work together. When it is no longer needed, or when you ask, we delete it.",
  },
  {
    n: "04",
    h: "Your rights (PDPA)",
    body: "You can ask to see, correct, copy or delete your data at any time, and withdraw your consent. Email hello@orions.agency and we will take care of it.",
  },
];

const Privacy = () => (
  <div>
    <SEO
      title="Privacy policy — ORIONS"
      description="We keep only what we need, use it only to reply, and never sell it. You can ask us to delete it at any time under the PDPA."
      path="/privacy"
      noindex
    />

    <section className="section-ink px-6 md:px-10 pt-28 md:pt-32 pb-16 md:pb-20 border-b border-foreground/15">
      <div className="max-w-[1280px] mx-auto">
        <SectionLabel label="Privacy" />
        <Reveal delay={0.1}>
          <h1 className="mt-8 h-display-lg max-w-[16ch]">
            Only what we need.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-[640px] font-body text-[15px] md:text-[17px] leading-[1.6] text-foreground/80">
            We keep what is necessary, use it as we say here, and delete it when you ask.
          </p>
        </Reveal>
      </div>
    </section>

    <section className="px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <div className="border-t border-foreground/20">
          {sections.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05} emphasis="quiet">
              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 md:gap-12 items-baseline py-10 md:py-12 border-b border-foreground/20">
                <div className="font-body text-foreground text-[28px] md:text-[40px] leading-none tabular-nums">{s.n}</div>
                <div>
                  <h2 className="h-display-sm">{s.h}</h2>
                  <p className="mt-4 font-body text-[15px] md:text-[16px] leading-[1.6] text-foreground/85 max-w-[64ch]">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 font-body text-[11px] tracking-[0.02em] text-muted-foreground">
            Questions about your data: <a href="mailto:hello@orions.agency" className="text-foreground hover:text-foreground transition-colors">hello@orions.agency</a> · Last updated 2026
          </p>
        </Reveal>
      </div>
    </section>
  </div>
);

export default Privacy;
