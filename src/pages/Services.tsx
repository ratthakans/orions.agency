import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import CTABand from "@/components/CTABand";
import { approaches, brand, fieldEnvironments, services } from "@/data/practice";
import { caseStudies } from "@/data/caseStudies";

/** Services: three linear capabilities (คิด → ถ่าย → จบงาน), followed by
 *  field environments and two signature approaches (Deep Narrative ·
 *  Calculated Execution) set apart as how the studio thinks and prepares. */
const Services = () => (
  <div>
    <SEO
      title="Services — Creative & Direction, Film & Field Production, Post-Production & Sound · ORIONS"
      description="ORIONS ทำงานครบเส้นทาง คิด → ถ่าย → จบงาน ผ่าน 3 บริการหลัก: Creative & Direction, Film & Field Production และ Post-Production & Sound"
      path="/services"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-14 md:pb-20">
        <SectionLabel label="Services · คิด → ถ่าย → จบงาน" />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg max-w-[18ch]">Three services. One disciplined line.</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p lang="th" className="mt-8 max-w-[680px] font-thai thai-wrap text-[16px] md:text-[18px] leading-[1.8] text-foreground/80">
            โครงสร้างการทำงานเส้นตรงตั้งแต่คิดภาษาภาพ ลงพื้นที่ถ่ายทำจริง ไปจนถึงจบงานตัดต่อและเสียง — คุมทั้งงาน Creative Campaign ไปจนถึงพื้นที่ภาคสนามสุดขั้ว
          </p>
        </Reveal>
      </div>
    </section>

    {/* 01 / 02 / 03 — Core Services */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20 grid grid-cols-1 md:grid-cols-3 border-t border-foreground/15 md:border-t-0">
        {services.map((s) => (
          <div
            key={s.slug}
            id={s.slug}
            className="py-10 md:py-0 md:pr-10 md:pl-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r border-foreground/15 last:border-0 scroll-mt-24 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                <span>{s.n}</span>
                <span lang="th" className="font-thai text-foreground/60">{s.stage}</span>
              </div>
              <h2 className="mt-5 font-display text-[24px] md:text-[28px] leading-[1.15] md:min-h-[2.3em]">
                {s.name}
              </h2>
              <p className="mt-3 font-body text-[18px] md:text-[20px]">{s.line}</p>
              <p lang="th" className="mt-4 font-thai thai-wrap text-[14px] leading-[1.8] text-foreground/75">
                {s.descriptionTh}
              </p>
              <ul className="mt-8 pt-6 border-t border-foreground/12 flex flex-col gap-2.5">
                {s.items.map((item) => (
                  <li key={item} className="font-mono text-[11px] tracking-[0.12em] uppercase text-foreground/70">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/contact" search={{ pkg: s.name }} className="cta-link mt-9">
              <span>Talk about {s.name}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </section>

    {/* Environments we operate in */}
    <section className="section-paper px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-24">
        <div>
          <SectionLabel label="Field capability" />
          <Reveal emphasis="lead">
            <h2 className="mt-8 h-display-md max-w-[18ch]">Where we shoot.</h2>
          </Reveal>
          <p lang="th" className="mt-6 max-w-[460px] font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.8] text-foreground/80">
            ตั้งแต่สตูดิโอควบคุมแสงไปจนถึงพื้นที่เข้าถึงยาก ภายใต้ทีมที่เข้าใจหน้างานจริง ประเมินความเสี่ยง และคุมมาตรฐานการผลิตทุกเฟรม
          </p>
        </div>
        <div className="grid grid-cols-2 border-t border-foreground/15 lg:self-end">
          {fieldEnvironments.map((env, i) => (
            <div
              key={env}
              className={`py-6 border-b border-foreground/15 ${i % 2 === 0 ? "pr-4 border-r" : "pl-4 md:pl-6"}`}
            >
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground tabular-nums">
                0{i + 1}
              </span>
              <p className="mt-2 font-display text-[14px] min-[360px]:text-[16px] sm:text-[19px] md:text-[22px] leading-[1.2]">
                {env}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Signature Approaches & Trust Anchors */}
    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-14 md:py-20">
        <SectionLabel label="Signature approaches" />
        <p lang="th" className="mt-8 max-w-[640px] font-thai thai-wrap text-[16px] md:text-[18px] leading-[1.8] text-foreground/80">
          วิธีคิดและมาตรฐานการทำงานที่กำกับทุกโปรเจกต์ของ ORIONS — ทั้งก่อนคิดบทและก่อนก้าวเท้าเข้าพื้นที่จริง
        </p>
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {approaches.map((a) => {
            const proof = caseStudies.filter((c) => c.approach === a.slug);
            return (
              <article key={a.slug} id={a.slug} className="pt-8 border-t border-foreground/25 scroll-mt-24">
                <h2 className="h-display-md">{a.name}</h2>
                <p className="mt-3 font-body text-[19px] md:text-[22px]">{a.line}</p>
                <p lang="th" className="mt-6 max-w-[520px] font-thai text-[15px] md:text-[16px] leading-[1.8] text-foreground/80">
                  {a.descriptionTh}
                </p>
                <p className="mt-8 font-serif text-[22px] md:text-[28px] leading-[1.2]">
                  {a.pivot}
                </p>
                {proof.length > 0 && (
                  <div className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-3">
                    <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">Work</span>
                    {proof.map((c) => (
                      <Link key={c.slug} to="/work/$slug" params={{ slug: c.slug }} className="cta-link">
                        <span>{c.title}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <CTABand
      eyebrow="Start a conversation"
      title={<>Tell us where the story lives.</>}
      subtitle={brand.promise.subcopy}
      primary={{ label: "Talk to ORIONS", to: "/contact" }}
      secondary={{ label: "See the work", to: "/work" }}
      inquiryLabel={brand.inquiryLabel}
      tone="ink"
    />
  </div>
);

export default Services;
