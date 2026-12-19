import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import CTABand from "@/components/CTABand";
import FieldUnits from "@/components/FieldUnits";
import { approaches, discipline, services } from "@/data/practice";

/** Services: the three services, Field Production opened up by unit, the two
 *  approaches, then the discipline every project starts from. */
const Services = () => (
  <div>
    <SEO
      title="Services — Creative Direction, Access & Operations, Field Production · ORIONS"
      description="ORIONS ดูแลตั้งแต่คิดเรื่อง ขออนุญาตและประสานพื้นที่ ไปจนถึงถ่ายทำภาคสนาม ทั้ง aerial ใต้น้ำ ภูเขา และพื้นที่ชายแดน"
      path="/services"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-14 md:pb-20">
        <SectionLabel label="Services" />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg max-w-[18ch]">Shape the story. Clear the access. Shoot.</h1>
        </Reveal>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20 grid grid-cols-1 md:grid-cols-3 border-t border-foreground/15 md:border-t-0">
        {services.map((s) => (
          <div key={s.slug} id={s.slug} className="py-10 md:py-0 md:pr-10 md:pl-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r border-foreground/15 last:border-0 scroll-mt-24">
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">{s.n}</span>
            <h2 className="mt-5 font-display text-[26px] md:text-[30px] leading-[1.1] md:min-h-[2.2em]">{s.name}</h2>
            <p className="mt-3 font-body text-[18px] md:text-[20px]">{s.line}</p>
            <p lang="th" className="mt-4 font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.75] text-foreground/75">{s.th}</p>
            <ul className="mt-8 flex flex-col gap-2.5">
              {s.items.map((item) => (
                <li key={item} className="font-mono text-[12px] tracking-[0.12em] uppercase text-foreground/70">{item}</li>
              ))}
            </ul>
            <Link to="/contact" search={{ pkg: s.name }} className="cta-link mt-9">
              <span>Talk about {s.name}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </section>

    <section id="field-units" className="px-6 md:px-10 border-t border-foreground/15 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Field units" />
        <div className="mt-12">
          <FieldUnits />
        </div>
      </div>
    </section>

    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Signature approaches" />
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {approaches.map((a) => (
            <article key={a.slug} id={a.slug} className="pt-8 border-t border-foreground/25 scroll-mt-24">
              <h2 className="h-display-md">{a.name}</h2>
              <p className="mt-4 font-serif text-[24px] md:text-[30px] leading-[1.15]">{a.line}</p>
              <p lang="th" className="mt-6 max-w-[520px] font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.8] text-foreground/80">{a.th}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="how-we-work" className="section-paper px-6 md:px-10 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Operational discipline" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-end">
          <h2 className="h-display-md">{discipline.line}</h2>
          <p lang="th" className="max-w-[520px] font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.8] text-foreground/80">{discipline.th}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 border-t border-foreground/15">
          {discipline.steps.map((step, i) => (
            <div key={step.name} className="py-8 pr-6 border-b md:border-b-0 md:border-r border-foreground/15 last:border-r-0 md:pl-6 first:md:pl-0">
              <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
              <h3 className="mt-4 font-display text-[19px] md:text-[25px]">{step.name}</h3>
              <p className="mt-2 font-body text-[15px] md:text-[16px] text-muted-foreground">{step.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTABand
      eyebrow="Production & Fixer Inquiries"
      title={<>Tell us where it happens.</>}
      subtitle="บอกพื้นที่ ช่วงเวลา และสิ่งที่อยากได้กลับมา เราจะช่วยดูว่าต้องเตรียมอะไรบ้าง"
      primary={{ label: "Talk to ORIONS", to: "/contact" }}
      secondary={{ label: "See the work", to: "/work" }}
      tone="ink"
    />
  </div>
);

export default Services;
