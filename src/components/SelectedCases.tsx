import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import CaseRows from "@/components/CaseRows";
import Picture from "@/components/Picture";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/data/caseStudies";

/** Client cases, three lines each. The first and last take the full width. */
const SelectedCases = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-14 md:gap-y-20">
    {caseStudies.map((item, i) => (
      <Reveal key={item.slug} emphasis="quiet" className={i % 3 === 0 ? "lg:col-span-2" : ""}>
        <article className={i % 3 === 0 ? "grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-12 lg:items-end" : ""}>
          <Link to="/work/$slug" params={{ slug: item.slug }} aria-label={item.title} className="group block aspect-video overflow-hidden border border-foreground/12 hover:border-foreground/40 transition-colors">
            <Picture data={item.cover} alt={item.title} loading="lazy" className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-[filter] duration-700" />
          </Link>
          <div className={i % 3 === 0 ? "" : "mt-6"}>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">{[item.niche, item.year].filter(Boolean).join(" · ")}</p>
            <h3 className="mt-2 mb-5 font-display text-[22px] md:text-[27px] leading-[1.15]">
              <Link to="/work/$slug" params={{ slug: item.slug }} className="inline-flex items-start gap-2 hover:text-foreground/75 transition-colors">
                {item.title}
                <ArrowUpRight className="mt-1.5 w-4 h-4 shrink-0 opacity-60" />
              </Link>
            </h3>
            <CaseRows item={item} />
          </div>
        </article>
      </Reveal>
    ))}
  </div>
);

export default SelectedCases;
