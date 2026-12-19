import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

interface Action {
  label: string;
  to: string;
  variant?: "accent" | "ghost";
  external?: boolean;
}

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  primary: Action;
  secondary?: Action;
  /** Optional inquiry label + direct contact line shown under the CTAs. */
  inquiryLabel?: string;
  showContactLine?: boolean;
  /** Kept for API compatibility; "ink" tints the outer band slightly. */
  tone?: "ink" | "snow";
  className?: string;
}

/** Closing CTA — an open, cinematic statement (no boxed panel, text-link CTAs). */
const CTABand = ({
  eyebrow,
  title,
  subtitle,
  primary,
  secondary,
  inquiryLabel,
  showContactLine = false,
  tone = "snow",
  className = "",
}: Props) => {
  const bandBg = tone === "ink" ? "bg-surface" : "";
  return (
    <section className={`${bandBg} px-6 md:px-10 border-t border-foreground/15 ${className}`}>
      <div className="max-w-[1280px] mx-auto py-20 md:py-32">
        {eyebrow && (
          <Reveal>
            <SectionLabel label={eyebrow} reveal={false} />
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <h2 className="mt-8 h-display-lg max-w-[15ch]">{title}</h2>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p lang="th" className="mt-7 max-w-[580px] font-thai thai-wrap text-[16px] md:text-[19px] leading-[1.75] text-muted-foreground">
              {subtitle}
            </p>
          </Reveal>
        )}
        <Reveal delay={0.2}>
          <div className="mt-12 md:mt-14 flex flex-col sm:flex-row gap-7 sm:gap-12">
            <Link to={primary.to} viewTransition className="cta-link cta-link-lg">
              <span>{primary.label}</span>
              <ArrowUpRight className="w-[18px] h-[18px]" />
            </Link>
            {secondary && (
              <Link to={secondary.to} viewTransition className="cta-link cta-link-lg cta-link-muted">
                <span>{secondary.label}</span>
                <ArrowUpRight className="w-[18px] h-[18px]" />
              </Link>
            )}
          </div>
        </Reveal>
        {showContactLine && (
          <Reveal delay={0.25}>
            <div className="mt-14 pt-8 border-t border-foreground/15">
              {inquiryLabel && (
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-foreground/60">
                  {inquiryLabel}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                <a href="mailto:hello@orions.agency" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">
                  hello@orions.agency
                </a>
                <span aria-hidden className="text-foreground/30">·</span>
                <a href="tel:+66893542628" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">
                  +66 89 354 2628 · คุณพลอย
                </a>
                <span aria-hidden className="text-foreground/30">·</span>
                <a href="https://line.me/ti/p/~orions" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">
                  LINE @orions
                </a>
                <span aria-hidden className="text-foreground/30">·</span>
                <span className="text-foreground/55">Bangkok</span>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default CTABand;
