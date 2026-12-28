import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import CTABand from "@/components/CTABand";
import { brand, services, stages } from "@/data/practice";

/** Services: three things to hire ORIONS for, then the order the work runs in. */
const Services = () => (
  <div>
    <SEO
      title="Services — Documentary, Brand Film, Production · ORIONS"
      description="ORIONS รับทำสารคดี ภาพยนตร์แบรนด์ และงานโปรดักชันสำหรับทีมที่มีบทอยู่แล้ว ดูแลตั้งแต่บท การถ่ายทำ จนถึงไฟนอลคัต"
      path="/services"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-14 md:pb-20">
        <SectionLabel label="Services" />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg max-w-[14ch]">From script to final cut.</h1>
        </Reveal>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20 grid grid-cols-1 md:grid-cols-3 border-t border-foreground/15 md:border-t-0">
        {services.map((s) => (
          <div key={s.slug} id={s.slug} className="py-10 md:py-0 md:pr-10 md:pl-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r border-foreground/15 last:border-0 scroll-mt-24">
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">{s.n}</span>
            <h2 className="mt-5 font-display text-[26px] md:text-[22px] lg:text-[30px] leading-[1.1]">{s.name}</h2>
            <p className="mt-3 font-body text-[18px] md:text-[20px]">{s.line}</p>
            <p lang="th" className="mt-3 font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.75] text-foreground/75">{s.th}</p>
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

    <section id="how-we-work" className="section-paper px-6 md:px-10 border-t border-foreground/15 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="How we work" />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-foreground/15">
          {stages.map((stage, i) => (
            <div key={stage.name} className="py-8 pr-6 border-b md:border-b-0 md:border-r border-foreground/15 last:border-r-0 md:pl-6 first:md:pl-0">
              <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
              <h3 className="mt-4 font-display text-[24px] md:text-[28px]">{stage.name}</h3>
              <p lang="th" className="mt-3 max-w-[36ch] font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.75] text-muted-foreground">{stage.th}</p>
            </div>
          ))}
        </div>
        <p lang="th" className="mt-12 font-thai thai-wrap text-[19px] md:text-[24px] leading-[1.6]">{brand.range}</p>
      </div>
    </section>

    <CTABand
      eyebrow="Start a conversation"
      title={<>Tell us what you want to film.</>}
      subtitle="มีบทแล้วหรือยังเป็นแค่เรื่องที่อยากเล่า ส่งมาคุยกันได้"
      primary={{ label: "Talk to ORIONS", to: "/contact" }}
      secondary={{ label: "See the work", to: "/work" }}
      tone="ink"
    />
  </div>
);

export default Services;
