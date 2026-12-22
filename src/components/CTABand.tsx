import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { contact } from "@/lib/site";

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
  /** Address and number under the links, for the page that ends the visit. */
  showContact?: boolean;
  /** Kept for API compatibility; "ink" tints the outer band slightly. */
  tone?: "ink" | "snow";
  className?: string;
}

/** Closing CTA — an open, cinematic statement (no boxed panel, text-link CTAs). */
const CTABand = ({ eyebrow, title, subtitle, primary, secondary, showContact = false, tone = "snow", className = "" }: Props) => {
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
            <p className="mt-7 max-w-[560px] font-body text-[17px] md:text-[21px] leading-[1.5] text-muted-foreground">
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
        {showContact && (
          <div className="mt-14 pt-6 border-t border-foreground/15 flex flex-wrap items-center gap-x-8 gap-y-1 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center text-foreground hover:opacity-80 transition-opacity">{contact.email}</a>
            <a href={contact.tel} className="inline-flex min-h-11 items-center text-foreground hover:opacity-80 transition-opacity">{contact.phone}</a>
            <span>Bangkok · Thailand &amp; SEA (GMT+7)</span>
          </div>
        )}
      </div>
    </section>
  );
};

export default CTABand;
