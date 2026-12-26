import { useState } from "react";
import { SITE_URL } from "@/lib/site";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import CTABand from "@/components/CTABand";
import SectionLabel from "@/components/SectionLabel";
import Sentences from "@/components/Sentences";
import Picture from "@/components/Picture";
import HeroReel from "@/components/HeroReel";
import CaseCards from "@/components/CaseCards";
import Lightbox from "@/components/Lightbox";
import heroStill from "@/assets/field/hero-buakaw.jpg?as=picture";
import { about, brand, capabilities, services, specialists, standards, terrains } from "@/data/practice";
import { frameRows, type Frame } from "@/data/field";
import { SHOWREEL_ID } from "@/data/portfolio";
import { director, founder } from "@/data/team";

const frames = frameRows.flat();

/** STAGING — names already shown in the portfolio. Confirm each may be listed. */
const names = ["Audi Thailand", "Royal Thai Air Force", "Netflix", "ZOLZA", "IKEA", "Johnnie Walker", "ELLE MEN", "Tatler"];

/** Home: the idea, the work as proof, then what we can do, how, and who. */
const Index = () => {
  const [open, setOpen] = useState<Frame | "reel" | null>(null);

  return (
    <div>
      <SEO
        title="ORIONS — Stories, Unfiltered. · Creative Agency & Field Production"
        description="ORIONS — Creative Agency & Field Production คิดเรื่องจากโลกความจริง เปิดทางเข้าพื้นที่ยาก และถ่ายทำทั้งทางอากาศ ทะเล ภูเขา และชายแดน ทั่วไทยและเอเชียตะวันออกเฉียงใต้"
        path="/"
        schema={{ "@context": "https://schema.org", "@type": "Organization", name: "ORIONS", url: SITE_URL, slogan: brand.master, description: `ORIONS is a creative agency and field production company. ${brand.belief.en}` }}
      />

      <section className="cinematic-hero-section section-ink min-h-[92svh] px-6 md:px-10 flex items-start md:items-center relative isolate overflow-hidden">
        {/* A still from the TAT Soft Power film, until there is field footage. */}
        <HeroReel still={heroStill} />
        <div className="max-w-[1400px] mx-auto w-full hero-copy md:pt-32 pb-14 md:pb-16 relative z-10">
          <div className="flex items-start justify-between gap-8">
            <div className="hero-label"><Reveal><SectionLabel label={`ORIONS · ${brand.descriptor}`} /></Reveal></div>
            <span className="hidden md:block font-mono text-[11px] tracking-[0.12em] uppercase text-foreground/75">{brand.telemetry}</span>
          </div>
          <h1 className="mt-5 md:mt-16 hero-title">
            <span className="hero-line-mask"><span className="hero-line-rise whitespace-nowrap">Stories,</span></span>
            <span className="hero-line-mask"><span className="hero-line-rise hero-line-rise-2 whitespace-nowrap">Unfiltered.</span></span>
          </h1>
          <div className="mt-7 md:mt-16 pt-6 md:pt-7 border-t border-foreground/30 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-9 lg:gap-16">
            <Reveal delay={0.18}>
              <p className="max-w-[560px] font-body text-[19px] md:text-[23px] leading-[1.45] text-foreground/95">{brand.belief.en}</p>
              {/* The Thai reader's first sentence is in Thai, not a section later. */}
              <p lang="th" className="mt-4 max-w-[560px] font-thai thai-wrap text-[15px] md:text-[17px] leading-[1.75] text-foreground/80">
                {brand.belief.th}
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="flex flex-wrap lg:justify-end items-start gap-x-9 gap-y-5">
                <Link to="/work" className="cta-link cta-link-lg">
                  <span>Explore work</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" />
                </Link>
                <Link to="/contact" className="cta-link cta-link-lg cta-link-muted">
                  <span>Talk to ORIONS</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" />
                </Link>
                <button type="button" onClick={() => setOpen("reel")} className="cta-link cta-link-lg cta-link-muted">
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play reel</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Selected names" className="px-6 md:px-10 border-t border-foreground/15">
        <ul className="max-w-[1400px] mx-auto py-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[11px] tracking-[0.12em] uppercase text-foreground/75">
          {names.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </section>

      <section className="px-6 md:px-10 border-t border-foreground/15">
        <div className="max-w-[1400px] mx-auto py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <SectionLabel label="Selected work" />
              <Reveal emphasis="lead">
                <h2 className="mt-8 h-display-lg">{brand.workLine}</h2>
              </Reveal>
            </div>
            <Link to="/work" className="cta-link">
              <span>View all work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-14">
            <CaseCards />
          </div>
        </div>
      </section>

      {/* Six frames, one row height per row — a contact sheet. */}
      <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
        <div className="max-w-[1400px] mx-auto py-14 md:py-20">
          <SectionLabel label="Selected frames" />
          <div aria-hidden className="sprocket-edge mt-10" />
          {frameRows.map((row, r) => (
            <div key={r} className="mt-2.5 md:mt-3 grid grid-cols-2 gap-2.5 md:flex md:gap-3">
              {row.map((frame, i) => {
                const ar = frame.image.img.w / frame.image.img.h;
                return (
                  <button
                    key={frame.title + frame.kind}
                    type="button"
                    onClick={() => setOpen(frame)}
                    style={{ "--ar": ar } as React.CSSProperties}
                    className={`group block text-left md:[flex:var(--ar)_1_0%] ${i === 0 ? "col-span-2" : ""}`}
                  >
                    <span className={`relative block overflow-hidden bg-surface-2 md:aspect-[var(--ar)] ${i === 0 ? "aspect-video" : "aspect-[4/3]"}`}>
                      <Picture data={frame.image} alt={`${frame.title} — ${frame.kind}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    </span>
                    <span className="mt-2 mb-2 flex items-baseline gap-3 font-mono text-[10px] leading-[1.6] tracking-[0.12em] uppercase">
                      <span aria-hidden className="text-foreground/60 tabular-nums">{String(frames.indexOf(frame) + 1).padStart(3, "0")}</span>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{frame.title} / {frame.kind}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
          <div aria-hidden className="sprocket-edge mt-2.5 md:mt-3" />
        </div>
      </section>

      {/* The one paper band on the page: six things to ask for, four places. */}
      <section className="section-paper px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto py-16 md:py-24">
          <SectionLabel label="Core capabilities" />
          <Reveal emphasis="lead">
            <h2 className="mt-8 h-display-lg max-w-[9ch]">{brand.fieldLine}</h2>
          </Reveal>
          <ol className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-foreground/20">
            {capabilities.map((c, i) => (
              <li key={c.name} className="py-7 md:py-8 border-b border-foreground/20">
                <span className="font-mono text-[11px] text-muted-foreground">{i + 1}</span>
                <h3 className="mt-3 font-display text-[19px] md:text-[21px] leading-[1.2] lg:min-h-[2.4em]">{c.name}</h3>
                <p lang="th" className="mt-3 font-thai thai-wrap text-[15px] leading-[1.7] text-foreground/80">{c.th}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] tracking-[0.12em] uppercase">
              {terrains.map((t) => <li key={t.name}>{t.name}</li>)}
            </ul>
            <Link to="/contact" search={{ pkg: "Private Location Deck" }} className="cta-link shrink-0">
              <span>Request the Location Deck</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services in the order the work happens. */}
      <section className="px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionLabel label={services.map((s) => s.stage).join(" → ")} />
            <Link to="/services" className="cta-link">
              <span>All services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-12 border-t border-foreground/15">
            {services.map((s) => (
              <div key={s.slug} className="py-10 md:py-12 border-b border-foreground/15 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-16">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">{s.n} · {s.stage}</p>
                  <h3 className="mt-4 h-display-md">
                    <Link to="/services" hash={s.slug} className="hover:text-foreground/75 transition-colors">{s.name}</Link>
                  </h3>
                  <p className="mt-4 font-serif text-[21px] md:text-[25px] leading-[1.2]">{s.line}</p>
                </div>
                <ul className="divide-y divide-foreground/15">
                  {s.items.map((item) => (
                    <li key={item.name} className="py-4 first:pt-0 last:pb-0">
                      <p className="font-body text-[17px] md:text-[18px]">{item.name}</p>
                      <p lang="th" className="mt-1.5 max-w-[60ch] font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.7] text-muted-foreground">{item.th}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who does it, beside the standards they work to. */}
      <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
        <div className="max-w-[1400px] mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel label="About" />
            <h2 className="mt-8 h-display-md"><Sentences text={about.headline} /></h2>
            <p lang="th" className="mt-6 max-w-[52ch] font-thai thai-wrap text-[16px] md:text-[17px] leading-[1.8] text-foreground/80">{about.bridgeTh}</p>
            <ul className="mt-9 border-t border-foreground/15">
              {[founder, director].map((person) => (
                <li key={person.name} className="py-5 border-b border-foreground/15 flex items-center gap-5">
                  <div className="w-20 h-24 shrink-0">
                    <Picture data={person.portrait} alt={person.name} loading="lazy" className="w-full h-full object-cover object-top grayscale-[0.3]" />
                  </div>
                  <div>
                    <p className="font-body text-[19px] md:text-[21px]">{person.name}</p>
                    <p lang="th" className="mt-0.5 font-thai text-[14px] text-foreground/75">{person.nameTh}</p>
                    <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-muted-foreground">{person.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-body text-[15px] leading-[1.75] text-foreground/75">{specialists.join(" · ")}</p>
            <Link to="/about" className="cta-link mt-8">
              <span>About ORIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div>
            <SectionLabel label="Operational standards" />
            <h2 className="mt-8 h-display-md"><Sentences text={standards.headline} /></h2>
            <ol className="mt-9 border-t border-foreground/15">
              {standards.items.map((item) => (
                <li key={item.name} className="py-6 border-b border-foreground/15">
                  <h3 className="font-display text-[18px] md:text-[20px] leading-[1.2]">{item.name}</h3>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground">{item.meta}</p>
                  <p lang="th" className="mt-3 font-thai thai-wrap text-[15px] leading-[1.75] text-foreground/80">{item.th}</p>
                </li>
              ))}
            </ol>
            <Link to="/services" hash="standards" className="cta-link mt-8">
              <span>How we work on location</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={brand.inquiries}
        title={<Sentences text={brand.promise} />}
        subtitle={brand.invitation}
        primary={{ label: "Talk to ORIONS", to: "/contact" }}
        secondary={{ label: "Explore work", to: "/work" }}
        showContact
      />

      {open && (
        <Lightbox label={open === "reel" ? "ORIONS showreel" : `${open.title} — ${open.kind}`} onClose={() => setOpen(null)}>
          {open === "reel" ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${SHOWREEL_ID}?autoplay=1&rel=0`}
              title="ORIONS showreel"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="w-full max-w-[1120px] aspect-video bg-black"
            />
          ) : (
            <>
              <img src={open.image.img.src} alt={`${open.title} — ${open.kind}`} className="max-w-full max-h-[82vh] object-contain" />
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-foreground/80">{open.title} / {open.kind}</p>
            </>
          )}
        </Lightbox>
      )}
    </div>
  );
};

export default Index;
