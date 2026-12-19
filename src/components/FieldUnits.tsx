import FieldPlate from "@/components/FieldPlate";
import { fieldUnits } from "@/data/practice";

const [aerial, ...ground] = fieldUnits;

/** Field Production by environment. Aerial takes the wide frame; the three
 *  units on the ground and in the water sit under it. */
const FieldUnits = () => (
  <div>
    <article id={aerial.slug} className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] border border-foreground/15 scroll-mt-24">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden">
        <FieldPlate terrain={aerial.terrain} className="absolute inset-0 w-full h-full" />
      </div>
      <div className="p-7 md:p-10 border-t lg:border-t-0 lg:border-l border-foreground/15 flex flex-col justify-between gap-10">
        <div>
          <h3 className="h-display-md">{aerial.name}</h3>
          <p className="mt-3 font-body text-[19px] md:text-[22px]">{aerial.line}</p>
          <p lang="th" className="mt-6 font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.8] text-foreground/80">{aerial.th}</p>
        </div>
        <ul className="border-t border-foreground/15">
          {aerial.items.map((item) => (
            <li key={item} className="py-3 border-b border-foreground/15 font-mono text-[12px] tracking-[0.1em] uppercase text-foreground/75">{item}</li>
          ))}
        </ul>
      </div>
    </article>
    <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
      {ground.map((unit) => (
        <article key={unit.slug} id={unit.slug} className="border border-foreground/15 scroll-mt-24">
          <div className="relative aspect-[16/9] overflow-hidden border-b border-foreground/15">
            <FieldPlate terrain={unit.terrain} className="absolute inset-0 w-full h-full" />
          </div>
          <div className="p-6 md:p-7">
            <h3 className="font-display text-[20px] lg:text-[23px] leading-[1.15]">{unit.name}</h3>
            <p className="mt-2 font-body text-[17px]">{unit.line}</p>
            <p lang="th" className="mt-4 font-thai thai-wrap text-[14px] leading-[1.75] text-foreground/80">{unit.th}</p>
            <p className="mt-5 font-mono text-[11px] leading-[1.8] tracking-[0.08em] uppercase text-muted-foreground">{unit.items.join(" · ")}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default FieldUnits;
