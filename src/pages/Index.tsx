import { SITE_URL } from "@/lib/site";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import CTABand from "@/components/CTABand";
import SectionLabel from "@/components/SectionLabel";
import Picture from "@/components/Picture";
import HeroReel from "@/components/HeroReel";
import heroPoster from "@/assets/hero-reel-poster.jpg?as=picture";
import founderPortrait from "@/assets/team/founder-portrait.jpg?as=picture";
import golfHero from "@/assets/golf-hero.jpg?as=picture";
import concertCrowd from "@/assets/concert-crowd.jpg?as=picture";
import audiQ8 from "@/assets/credits/audi-q8.jpg?as=picture";
import zolza from "@/assets/credits/zolza.jpg?as=picture";
import campaignPhoto from "@/assets/work/photography/04.jpg?as=picture";
import keyArtA from "@/assets/work/artdir/artdir-06.jpg?as=picture";
import type { PictureData } from "@/components/Picture";
import { approaches, brand, getApproach, originals, services } from "@/data/practice";
import { caseStudies } from "@/data/caseStudies";

type Plate = { title: string; kind: string; image: PictureData };
const plateRows: Plate[][] = [
  [
    { title: "Khao Yai Country Club", kind: "Field & Landscape", image: golfHero },
    { title: "HEAVY ORGANIZER", kind: "Event Film", image: concertCrowd },
    { title: "Audi Q8 TFSI e", kind: "Brand Film", image: audiQ8 },
  ],
  [
    { title: "ZOLZA", kind: "Brand World", image: zolza },
    { title: "Campaign", kind: "Photography", image: campaignPhoto },
    { title: "Key Art", kind: "Art Direction", image: keyArtA },
  ],
];
const plates = plateRows.flat();

/** Home follows the ORIONS 2027 Website Restructure Map:
 *  1. Hero · 2. Selected Frames (001–006) · 3. About (Founder-led) ·
 *  4. Selected Work & Campaigns (5 verified client cases) ·
 *  5. ORIONS Originals (UNMAPPED & NO SIGNAL) ·
 *  6. Services (01/02/03) + Signature Approaches ·
 *  7. The Promise & Contact. */
const Index = () => (
  <div>
    <SEO
      title="ORIONS — Stories, Grounded. · Creative Studio & Field Production"
      description="ORIONS — Creative Studio & Field Production ในกรุงเทพฯ เราคิดภาษาภาพที่ลึกจริง ผลิตสื่อสร้างสรรค์ที่มีชั้นเชิง และลงมือถ่ายทำในโลกความจริง ตั้งแต่สตูดิโอไปจนถึงพื้นที่ Outdoor, Survival และ Extreme"
      path="/"
      schema={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "ORIONS",
        url: SITE_URL,
        slogan: brand.master,
        description: `ORIONS is a ${brand.descriptor.toLowerCase()} in Bangkok. ${brand.belief.en}`,
      }}
    />

    {/* 01 · Hero Section */}
    <section className="section-ink min-h-[90svh] px-6 md:px-10 flex items-center relative isolate overflow-hidden">
      <HeroReel still={heroPoster} />
      <div className="max-w-[1400px] mx-auto w-full pt-36 pb-16 md:pb-20 relative z-10">
        <div className="flex items-start justify-between gap-8">
          <Reveal><SectionLabel label={`ORIONS · ${brand.descriptor}`} /></Reveal>
          <span className="hidden md:block font-mono text-[11px] tracking-[0.22em] uppercase text-foreground/75">
            {brand.location}
          </span>
        </div>
        <Reveal delay={0.08} emphasis="lead">
          <h1 className="mt-12 md:mt-16 hero-title">
            <span className="block whitespace-nowrap">Stories,</span>
            <span className="block whitespace-nowrap">Grounded.</span>
          </h1>
        </Reveal>
        <div className="mt-12 md:mt-16 pt-7 border-t border-foreground/30 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-20">
          <Reveal delay={0.18}>
            <p className="max-w-[560px] font-body text-[19px] md:text-[23px] leading-[1.45] text-foreground/90">
              {brand.belief.en}
            </p>
            <p lang="th" className="mt-4 max-w-[580px] font-thai thai-wrap text-[15px] md:text-[17px] leading-[1.75] text-foreground/75">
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

    {/* 02 · Selected Frames (001–006) */}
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
        {plateRows.map((row, r) => (
          <div key={r} className="mt-2.5 md:mt-3 grid grid-cols-2 gap-2.5 md:flex md:gap-3">
            {row.map((plate) => {
              const ar = plate.image.img.w / plate.image.img.h;
              const n = plates.indexOf(plate) + 1;
              return (
                <Link
                  key={plate.title + n}
                  to="/work"
                  style={{ "--ar": ar } as React.CSSProperties}
                  className={`group block md:[flex:var(--ar)_1_0%] ${ar > 1.3 ? "col-span-2" : ""}`}
                >
                  <span
                    className={`relative block overflow-hidden border border-foreground/12 group-hover:border-foreground/40 transition-colors md:aspect-[var(--ar)] ${
                      ar > 1.3 ? "aspect-video" : "aspect-[4/5]"
                    }`}
                  >
                    <Picture
                      data={plate.image}
                      alt={`${plate.title} — ${plate.kind}`}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-2 mb-2 flex items-baseline justify-between gap-3 font-mono text-[10px] tracking-[0.16em] uppercase">
                    <span aria-hidden className="text-foreground/45 tabular-nums">{String(n).padStart(3, "0")}</span>
                    <span className="text-right text-muted-foreground group-hover:text-foreground transition-colors">
                      {plate.title} · {plate.kind}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        ))}
        <div aria-hidden className="sprocket-edge mt-2.5 md:mt-3" />
      </div>
    </section>

    {/* 03 · About (Founder-led) */}
    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-24">
        <div>
          <SectionLabel label="About" />
          <Reveal emphasis="lead">
            <h2 className="mt-8 h-display-md max-w-[16ch]">{brand.about.headline}</h2>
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
            <p lang="th" className="max-w-[540px] font-thai thai-wrap text-[16px] md:text-[18px] leading-[1.8] text-foreground/80">
              {brand.about.subcopy}
            </p>
            <p lang="th" className="mt-6 font-thai text-[15px]">รัฐกันต์ สุวรรณภักดี</p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
              Founder &amp; Creative Director
            </p>
            <Link to="/about" className="cta-link mt-8">
              <span>About ORIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* 04 · Selected Work & Campaigns (only verified visual projects) */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <SectionLabel label="Selected work & campaigns" />
            <Reveal emphasis="lead">
              <h2 className="mt-8 h-display-lg">Work in the real world.</h2>
            </Reveal>
          </div>
          <Link to="/work" className="cta-link">
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-5 lg:gap-x-8 gap-y-12">
          {caseStudies.map((item, i) => {
            const spanClass =
              i === 0 || i === 1
                ? "lg:col-span-6"
                : i === 2
                  ? "lg:col-span-4"
                  : i === 3
                    ? "lg:col-span-8"
                    : "md:col-span-2 lg:col-span-12";
            const frameClass =
              i === 2 ? "aspect-[4/5]" : i === 4 ? "aspect-[21/9]" : "aspect-[16/10]";
            return (
              <Reveal key={item.slug} emphasis="quiet" className={spanClass}>
                <Link to="/work/$slug" params={{ slug: item.slug }} className="group block">
                  <div className={`film-frame bg-surface-2 ${frameClass}`}>
                    <Picture
                      data={item.cover}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 z-[3] font-mono text-[11px] tracking-[0.18em] uppercase text-white bg-black/55 px-2 py-1">
                      {getApproach(item.approach)?.name ?? item.approach}
                    </span>
                  </div>
                  <div className="mt-5 font-mono text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
                    {item.niche} · {item.year}
                  </div>
                  <h3 className="mt-2 font-display text-[23px] md:text-[27px]">{item.title}</h3>
                  <p lang="th" className="mt-3 font-thai thai-wrap text-[14px] leading-[1.75] text-foreground/80">
                    {item.summary}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* 05 · ORIONS Originals (IP & Proof of Capability) */}
    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <SectionLabel label="ORIONS Originals" />
            <Reveal emphasis="lead">
              <h2 className="mt-8 h-display-md max-w-[20ch]">Original slate. Built for the field.</h2>
            </Reveal>
          </div>
          <Link to="/contact" search={{ pkg: "ORIONS Originals" }} className="cta-link">
            <span>Partner on an Original</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <p lang="th" className="mt-6 max-w-[640px] font-thai thai-wrap text-[15px] md:text-[17px] leading-[1.8] text-foreground/75">
          โปรเจกต์สารคดีและรายการสาย Outdoor, Survival และ Extreme ที่สตูดิโอพัฒนาและผลิตเอง — เปิดรับพาร์ทเนอร์และสปอนเซอร์ที่เชื่อในการเล่าเรื่องจากพื้นที่จริง
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {originals.map((orig) => (
            <article
              key={orig.slug}
              className="border border-foreground/20 bg-background p-8 md:p-10 flex flex-col justify-between gap-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] uppercase">
                  <span className="text-muted-foreground tabular-nums">Original {orig.n}</span>
                  <span className="border border-foreground/25 px-2.5 py-1 text-foreground/85">
                    {orig.status}
                  </span>
                </div>
                <h3 className="mt-8 h-display-md">{orig.title}</h3>
                <p className="mt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                  {orig.genre}
                </p>
                {orig.tagline && (
                  <p lang="th" className="mt-7 font-serif text-[22px] md:text-[26px] leading-[1.35] text-foreground">
                    “{orig.tagline}”
                  </p>
                )}
                <p lang="th" className="mt-5 font-thai thai-wrap text-[15px] md:text-[16px] leading-[1.8] text-foreground/85">
                  {orig.summaryTh}
                </p>
                <p lang="th" className="mt-3 font-thai thai-wrap text-[14px] leading-[1.8] text-muted-foreground">
                  {orig.descriptionTh}
                </p>
              </div>
              <div className="pt-6 border-t border-foreground/15 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-foreground/55">
                  IP &amp; Co-Production
                </span>
                <Link
                  to="/contact"
                  search={{ pkg: `ORIONS Originals — ${orig.title}` }}
                  className="cta-link"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* 06 · Services (01 / 02 / 03) + Signature Approaches */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1400px] mx-auto py-16 md:py-24">
        <div className="flex items-end justify-between gap-8">
          <SectionLabel label="Services · คิด → ถ่าย → จบงาน" />
          <Link to="/services" className="cta-link">
            <span>All services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-12 border-t border-foreground/15">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services"
              hash={s.slug}
              className="group grid grid-cols-1 md:grid-cols-[70px_1fr_1.1fr_24px] items-baseline gap-3 md:gap-10 py-8 md:py-10 border-b border-foreground/15"
            >
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">{s.n}</span>
              <div>
                <h3 className="h-display-md">{s.name}</h3>
              </div>
              <div>
                <p className="font-body text-[17px] md:text-[20px] text-foreground">{s.line}</p>
                <p lang="th" className="mt-2 font-thai thai-wrap text-[14px] leading-[1.75] text-muted-foreground">
                  {s.descriptionTh}
                </p>
              </div>
              <ArrowUpRight className="hidden md:block w-5 h-5 text-foreground/40 group-hover:text-foreground transition-colors" />
            </Link>
          ))}
        </div>

        {/* Signature Approaches & Trust Anchor — kept distinct from services */}
        <div className="mt-12 pt-10 border-t border-foreground/15">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
            Signature approaches
          </span>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {approaches.map((a) => (
              <Link
                key={a.slug}
                to="/services"
                hash={a.slug}
                className="group block pt-5 border-t border-foreground/20 hover:border-foreground/50 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[20px] md:text-[22px]">{a.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-foreground/45 group-hover:text-foreground transition-colors" />
                </div>
                <p className="mt-1.5 font-serif text-[18px] md:text-[20px] text-foreground/85">{a.line}</p>
                <p lang="th" className="mt-2.5 font-thai thai-wrap text-[14px] leading-[1.75] text-muted-foreground">
                  {a.descriptionTh}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* 07 · The Promise & Contact */}
    <CTABand
      eyebrow="The promise"
      title={<>{brand.promise.headline}</>}
      subtitle={brand.promise.subcopy}
      primary={{ label: "Talk to ORIONS", to: "/contact" }}
      secondary={{ label: "Explore our work", to: "/work" }}
      inquiryLabel={brand.inquiryLabel}
      showContactLine
      tone="ink"
    />
  </div>
);

export default Index;
