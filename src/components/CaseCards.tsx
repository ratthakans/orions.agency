import { useState } from "react";
import { Link } from "@tanstack/react-router";
import Picture from "@/components/Picture";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/data/caseStudies";

/** The cases as pictures first, for the home page: one across, two side by
 *  side, one across. The three-line telling lives on /work. */
const CaseCards = () => {
  const [playing, setPlaying] = useState<string | null>(null);

  const preview = (slug: string) => {
    // A real pointer only: on touch, "hover" is the tap that opens the case.
    if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) setPlaying(slug);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 lg:gap-x-8 gap-y-14">
      {caseStudies.map((item, i) => {
        const wide = i % 3 === 0;
        return (
          <Reveal key={item.slug} emphasis="quiet" className={wide ? "md:col-span-2" : ""}>
            <Link
              to="/work/$slug"
              params={{ slug: item.slug }}
              onMouseEnter={() => item.preview && preview(item.slug)}
              onMouseLeave={() => setPlaying(null)}
              className="group block"
            >
              <div className={`relative overflow-hidden bg-surface-2 ${wide ? "aspect-video md:aspect-[21/9]" : "aspect-video"}`}>
                <Picture data={item.cover} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                {playing === item.slug && (
                  <video src={item.preview} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
                )}
              </div>
              <p className="mt-4 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">{[item.niche, item.year].filter(Boolean).join(" · ")}</p>
              <h3 className="mt-2 font-display text-[22px] md:text-[26px] leading-[1.15]">{item.title}</h3>
              <p lang="th" className="mt-2 max-w-[56ch] font-thai text-[15px] leading-[1.7] text-foreground/75">{item.summary}</p>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
};

export default CaseCards;
