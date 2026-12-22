import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import Sentences from "@/components/Sentences";
import CTABand from "@/components/CTABand";
import FieldPlate from "@/components/FieldPlate";
import { brand, capabilities, services, standards, terrains } from "@/data/practice";

/** Services, 6 / 3 / 1: what a client can ask for, how the work is done, where
 *  it happens, the standards under it, then the one promise. */
const Services = () => (
  <div>
    <SEO
      title="Services — Field Production, Aerial, Permits & Fixer Ops in Thailand · ORIONS"
      description="ORIONS ดูแลตั้งแต่โครงเรื่อง สำรวจโลเคชัน ขออนุญาตพื้นที่ จนถึงถ่ายทำภาคสนาม ทั้งทางอากาศ ทะเล ป่า ภูเขา และแนวชายแดน"
      path="/services"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-14 md:pb-20">
        <SectionLabel label="Services" />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg max-w-[18ch]">Develop the story. Secure the access. Film.</h1>
        </Reveal>
      </div>
    </section>

    <section id="capabilities" className="px-6 md:px-10 border-t border-foreground/15 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Core capabilities" />
        <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 md:gap-x-16 border-t border-foreground/15">
          {capabilities.map((c, i) => (
            <li key={c.name} className="grid grid-cols-[40px_1fr] md:grid-cols-[56px_1fr] items-baseline py-6 md:py-7 border-b border-foreground/15">
              <span className="font-mono text-[11px] text-muted-foreground">{i + 1}</span>
              <div>
                <h2 className="font-display text-[19px] md:text-[23px] leading-[1.2]">{c.name}</h2>
                <p lang="th" className="mt-2 font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.7] text-foreground/75">{c.th}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {services.map((s) => (
      <section key={s.slug} id={s.slug} className="px-6 md:px-10 border-t border-foreground/15 scroll-mt-16">
        <div className="max-w-[1280px] mx-auto py-14 md:py-20 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-20">
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">{s.n} · {s.stage}</span>
            <h2 className="mt-5 h-display-md max-w-[14ch]">{s.name}</h2>
            <p className="mt-5 font-serif text-[24px] md:text-[30px] leading-[1.15]">{s.line}</p>
            <Link to="/contact" search={{ pkg: s.name }} className="cta-link mt-9">
              <span>Talk about this</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="border-t border-foreground/15">
            {s.items.map((item) => (
              <li key={item.name} className="py-6 md:py-7 border-b border-foreground/15">
                <h3 className="font-body text-[19px] md:text-[22px] leading-[1.25]">{item.name}</h3>
                <p lang="th" className="mt-2.5 max-w-[60ch] font-thai thai-wrap text-[14px] md:text-[16px] leading-[1.75] text-foreground/75">{item.th}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ))}

    <section id="terrains" className="bg-surface px-6 md:px-10 border-t border-foreground/15 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Terrains & operational footprint" />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {terrains.map((t) => (
            <article key={t.name} className="border border-foreground/15">
              <div className="relative aspect-[16/9] lg:aspect-[4/5] overflow-hidden border-b border-foreground/15">
                <FieldPlate terrain={t.terrain} className="absolute inset-0 w-full h-full" />
              </div>
              <div className="p-6">
                <h2 className="font-display text-[18px] md:text-[20px] leading-[1.2] lg:min-h-[2.4em]">{t.name}</h2>
                <p lang="th" className="mt-3 font-thai thai-wrap text-[14px] leading-[1.75] text-foreground/80">{t.th}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 font-body text-[15px] text-muted-foreground">
          Private Location Deck available <Link to="/contact" className="underline underline-offset-4 hover:text-foreground transition-colors">upon request</Link>.
        </p>
      </div>
    </section>

    <section id="standards" className="section-paper px-6 md:px-10 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Operational standards" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 md:items-end">
          <h2 className="h-display-md "><Sentences text={standards.headline} /></h2>
          <p className="max-w-[520px] font-body text-[16px] md:text-[18px] leading-[1.6] text-foreground/80">{standards.en}</p>
        </div>
        <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 md:gap-x-10 border-t border-foreground/25">
          {standards.items.map((item, i) => (
            <li key={item.name} className="py-8 border-b md:border-b-0 border-foreground/15">
              <span className="font-mono text-[11px] text-muted-foreground">{i + 1}</span>
              <h3 className="mt-4 font-display text-[19px] md:text-[21px] leading-[1.2] md:min-h-[2.4em]">{item.name}</h3>
              <p className="mt-3 font-mono text-[11px] leading-[1.6] tracking-[0.08em] uppercase text-muted-foreground">{item.meta}</p>
              <p lang="th" className="mt-4 font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.75] text-foreground/80">{item.th}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 pt-6 border-t border-foreground/25 font-mono text-[11px] leading-[2] tracking-[0.1em] uppercase text-foreground/70">{standards.specs.join(" · ")}</p>
      </div>
    </section>

    <CTABand
      eyebrow={brand.inquiries}
      title={<>Tell us where it happens.</>}
      subtitle="บอกพื้นที่ ช่วงเวลา และสิ่งที่อยากได้กลับมา เราจะช่วยดูว่าต้องเตรียมอะไรบ้าง"
      primary={{ label: "Talk to ORIONS", to: "/contact" }}
      secondary={{ label: "See the work", to: "/work" }}
      tone="ink"
    />
  </div>
);

export default Services;
