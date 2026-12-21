import type { CaseStudy } from "@/data/caseStudies";

/** The three lines every case is told in. A line the team has not supplied yet
 *  is shown as pending rather than filled with a guess. */
const CaseRows = ({ item, large = false }: { item: CaseStudy; large?: boolean }) => (
  <dl className="border-t border-foreground/15">
    {[
      { k: "Challenge / Angle", v: item.challenge },
      { k: "Access & Execution", v: item.access },
      { k: "Narrative / Impact", v: item.narrative },
    ].map((row) => (
      <div
        key={row.k}
        className={`grid grid-cols-1 border-b border-foreground/15 ${large ? "md:grid-cols-12 gap-3 md:gap-10 py-9 md:py-12" : "sm:grid-cols-[150px_1fr] gap-1.5 sm:gap-5 py-4"}`}
      >
        <dt className={`font-mono text-[11px] leading-[1.7] tracking-[0.12em] uppercase text-muted-foreground ${large ? "md:col-span-4 md:pt-1.5" : "sm:pt-0.5"}`}>{row.k}</dt>
        {row.v ? (
          <dd lang="th" className={`font-thai thai-wrap text-foreground/85 ${large ? "md:col-span-8 max-w-[640px] text-[16px] md:text-[19px] leading-[1.8]" : "text-[14px] leading-[1.75]"}`}>{row.v}</dd>
        ) : (
          <dd className={`font-mono text-[11px] leading-[1.7] tracking-[0.12em] uppercase text-foreground/60 ${large ? "md:col-span-8 md:pt-1.5" : "sm:pt-0.5"}`}>Field notes pending</dd>
        )}
      </div>
    ))}
  </dl>
);

export default CaseRows;
