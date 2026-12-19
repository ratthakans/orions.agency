import { SITE_URL } from "@/lib/site";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import CTABand from "@/components/CTABand";
import SectionLabel from "@/components/SectionLabel";
import Picture from "@/components/Picture";
import FieldPlate from "@/components/FieldPlate";
import FieldImage from "@/components/FieldImage";
import FieldCases from "@/components/FieldCases";
import FieldUnits from "@/components/FieldUnits";
import founderPortrait from "@/assets/team/founder-portrait.jpg?as=picture";
import { approaches, brand, discipline, services } from "@/data/practice";
import { frameRows } from "@/data/field";

const frames = frameRows.flat();

/** Home in the blueprint's order: hero, frames, about, work, services with the
 *  field units, approaches and the trust anchor, then the promise. */
const Index = () => (
  <div>
    <SEO
      title="ORIONS — Stories, Grounded. · Creative Studio & Field Production"
      description="ORIONS — Creative Studio & Field Production ในกรุงเทพฯ คิดเรื่องที่ลึกจริง เปิดทางเข้าพื้นที่ยาก และถ่ายทำในโลกความจริง ทั้งมุมสูง ใต้น้ำ ภูเขา และชายแดน"
      path="/"
      schema={{ "@context": "https://schema.org", "@type": "Organization", name: "ORIONS", url: SITE_URL, slogan: brand.master, description: `ORIONS is a creative studio and field production company. ${brand.belief.en}` }}
    />

    {/* Concept, part one: the master idea and the belief under it. */}
    <section className="section-ink min-h-[90svh] px-6 md:px-10 flex items-center relative isolate overflow-hidden">
      {/* Holds the hero until field footage arrives; HeroReel goes back here. */}
      <div aria-hidden className="absolute inset-0">
        <FieldPlate terrain="aerial" className="absolute inset-0 w-full h-full opacity-60 [&_.survey-legs]:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/20" />
        <span className="absolute right-6 md:right-10 bottom-5 font-mono text-[10px] tracking-[0.16em] uppercase text-foreground/70">Field footage pending</span>
      </div>
      <div className="max-w-[1400px] mx-auto w-full pt-36 pb-16 md:pb-20 relative z-10">
        <div className="flex items-start justify-between gap-8">
          <Reveal><SectionLabel label={`ORIONS · ${brand.descriptor}`} /></Reveal>
          <span className="hidden md:block font-mono text-[11px] tracking-[0.22em] uppercase text-foreground/75">Founder-led · Bangkok</span>
        </div>
        <Reveal delay={0.08} emphasis="lead">
          <h1 className="mt-12 md:mt-16 hero-title">
            <span className="block whitespace-nowrap">Stories,</span>
            <span className="block whitespace-nowrap">Grounded.</span>
          </h1>
        </Reveal>
        <div className="mt-12 md:mt-16 pt-7 border-t border-foreground/30 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-20">
          <Reveal delay={0.18}>
            <p className="max-w-[560px] font-body text-[19px] md:text-[23px] leading-[1.45] text-foreground/90">{brand.belief.en}</p>
            {/* The Thai reader's first sentence is in Thai, not a section later. */}
            <p lang="th" className="mt-4 max-w-[560px] font-thai thai-wrap text-[15px] md:text-[17px] leading-[1.75] text-foreground/75">
              {brand.belief.th}
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="flex flex-wrap lg:justify-end items-start gap-x-10 gap-y-6">
              <Link to="/work" className="cta-link cta-link-lg">
                <span>Explore our work</span>
                <ArrowUpRight className="w-[18px] h-[18px]" />
              </Link>
              <Link to="/contact" className="cta-link cta-link-lg cta-link-muted">
                <span>Talk to ORIONS</span>
                <ArrowUpRight className="w-[18px] h-[18px]" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* Six frames from the field, one row height per row — a contact sheet. */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-14 md:py-20">
        <div className="flex items-end justify-between gap-8">
          <SectionLabel label="Selected frames" />
          <Link to="/work" className="cta-link">
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div aria-hidden className="sprocket-edge mt-10" />
        {frameRows.map((row, r) => (
          <div key={r} className="mt-2.5 md:mt-3 grid grid-cols-2 gap-2.5 md:flex md:gap-3">
            {row.map((frame) => (
              <figure
                key={frame.title}
                style={{ "--ar": frame.ar } as React.CSSProperties}
                className={`md:[flex:var(--ar)_1_0%] ${frame.ar > 1.5 ? "col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden border border-foreground/12 md:aspect-[var(--ar)] ${frame.ar > 1.5 ? "aspect-video" : "aspect-[4/5]"}`}>
                  <FieldImage image={frame.image} terrain={frame.terrain} alt={`${frame.title} — ${frame.place}`} />
                </div>
                <figcaption className="mt-2 mb-2 flex items-baseline justify-between gap-3 font-mono text-[10px] tracking-[0.16em] uppercase">
                  <span aria-hidden className="text-foreground/45 tabular-nums">{String(frames.indexOf(frame) + 1).padStart(3, "0")}</span>
                  <span className="text-right text-muted-foreground">{frame.title} · {frame.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
        <div aria-hidden className="sprocket-edge mt-2.5 md:mt-3" />
      </div>
    </section>

    {/* About, as a face: on a founder-led studio the person is the claim. The
        heading holds the left column; the portrait and the line sit right. */}
    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-24">
        <div>
          <SectionLabel label="About" />
          <Reveal emphasis="lead">
            <h2 className="mt-8 h-display-md max-w-[16ch]">Small by choice. Built for the field.</h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start">
          <Picture
            data={founderPortrait}
            alt="Ratthakans — Founder & Creative Director, ORIONS"
            loading="lazy"
            className="w-36 h-44 md:w-44 md:h-56 object-cover object-top grayscale-[0.3] saturate-[0.85]"
          />
          <div>
            <p lang="th" className="max-w-[520px] font-thai thai-wrap text-[16px] md:text-[18px] leading-[1.8] text-foreground/80">
              งานสารคดีและภาพยนตร์ที่ดีเกิดจากทีมที่คิดลึก เข้าถึงจริง และคุมทุกเฟรมได้ในทุกสถานการณ์
            </p>
            <p lang="th" className="mt-6 font-thai text-[15px]">รัฐกันต์ สุวรรณภักดี</p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">Founder &amp; Creative Director</p>
            <Link to="/about" className="cta-link mt-8">
              <span>About ORIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <SectionLabel label="Selected work" />
            <Reveal emphasis="lead">
              <h2 className="mt-8 h-display-lg">Frames from the field.</h2>
            </Reveal>
          </div>
          <Link to="/work" className="cta-link">
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-14">
          <FieldCases />
        </div>
      </div>
    </section>

    {/* Services in the order the work happens: shape, clear, shoot. */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <div className="flex items-end justify-between gap-8">
          <SectionLabel label="Services" />
          <Link to="/services" className="cta-link">
            <span>All services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-12 border-t border-foreground/15">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services" hash={s.slug}
              className="group grid grid-cols-1 md:grid-cols-[70px_1fr_1fr_24px] items-baseline gap-3 md:gap-10 py-8 md:py-10 border-b border-foreground/15"
            >
              <span className="font-mono text-[11px] text-muted-foreground">{s.n}</span>
              <h3 className="h-display-md">{s.name}</h3>
              <div>
                <p className="font-body text-[17px] md:text-[20px]">{s.line}</p>
                <p lang="th" className="mt-3 font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.75] text-foreground/75">{s.th}</p>
              </div>
              <ArrowUpRight className="hidden md:block w-5 h-5 text-foreground/40 group-hover:text-foreground transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <SectionLabel label="Field units" />
        <Reveal emphasis="lead">
          <h2 className="mt-8 h-display-lg max-w-[18ch]">Above, below, and on the ground.</h2>
        </Reveal>
        <div className="mt-12 md:mt-14">
          <FieldUnits />
        </div>
      </div>
    </section>

    {/* How the three services are worked, and the discipline under them. */}
    <section className="section-paper px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <SectionLabel label="Signature approaches" />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {approaches.map((a) => (
            <Link key={a.slug} to="/services" hash={a.slug} className="group block pt-7 border-t border-foreground/30">
              <h3 className="h-display-md">{a.name}</h3>
              <p className="mt-4 font-serif text-[24px] md:text-[30px] leading-[1.15]">{a.line}</p>
              <p lang="th" className="mt-5 max-w-[520px] font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.8] text-foreground/80">{a.th}</p>
            </Link>
          ))}
        </div>
        <div className="mt-16 md:mt-20 pt-7 border-t border-foreground/30 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-20">
          <p className="font-display text-[18px] md:text-[22px] leading-[1.3]">{discipline.line}</p>
          <p lang="th" className="max-w-[520px] font-thai thai-wrap text-[15px] leading-[1.8] text-foreground/80">{discipline.th}</p>
        </div>
      </div>
    </section>

    <CTABand
      eyebrow="The promise"
      title={brand.promise}
      subtitle="เล่าโจทย์ พื้นที่ หรือภารกิจของคุณให้เราฟัง เราจะช่วยวางโครงเรื่องและพามันลงสู่ภาคสนามจริง"
      primary={{ label: "Talk to ORIONS", to: "/contact" }}
      secondary={{ label: "Explore our work", to: "/work" }}
      tone="ink"
    />
  </div>
);

export default Index;
