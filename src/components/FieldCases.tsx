import FieldImage from "@/components/FieldImage";
import Reveal from "@/components/Reveal";
import { fieldCases } from "@/data/field";

/** The field record, three lines a case: where, how we got in, what we found. */
const FieldCases = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-5 lg:gap-x-8 gap-y-14">
    {fieldCases.map((item, i) => (
      <Reveal key={item.title} emphasis="quiet" className={i === 0 ? "md:col-span-2 lg:col-span-12" : "lg:col-span-6"}>
        <article className={i === 0 ? "grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 lg:gap-12 lg:items-end" : ""}>
          <div className={`relative overflow-hidden border border-foreground/12 ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
            <FieldImage image={item.image} terrain={item.terrain} alt={item.title} pending="Case pending" />
          </div>
          <div className={i === 0 ? "" : "mt-6"}>
            <h3 className="font-display text-[23px] md:text-[27px]">{item.title}</h3>
            <dl className="mt-5 border-t border-foreground/15">
              {[
                { k: "Environment", v: item.environment },
                { k: "Access", v: item.access },
                { k: "Narrative", v: item.narrative },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-[112px_1fr] gap-4 py-3.5 border-b border-foreground/15">
                  <dt className="pt-1 font-mono text-[11px] tracking-[0.12em] uppercase text-muted-foreground">{row.k}</dt>
                  <dd lang="th" className="font-thai thai-wrap text-[14px] leading-[1.7] text-foreground/85">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </Reveal>
    ))}
  </div>
);

export default FieldCases;
