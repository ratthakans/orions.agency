import { SITE_URL } from "@/lib/site";
import { Link, useParams, Navigate } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import { getCaseStudy, getNext, caseStudies } from "@/data/caseStudies";
import CaseRows from "@/components/CaseRows";
import Picture from "@/components/Picture";

const CaseStudy = () => {
  const { slug = "" } = useParams({ strict: false });
  const cs = getCaseStudy(slug);

  if (!cs) return <Navigate to="/work" replace />;

  const next = getNext(slug);
  const total = String(caseStudies.length).padStart(2, "0");
  const url = `${SITE_URL}/work/${cs.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: cs.title,
      headline: cs.title,
      abstract: cs.summary,
      about: cs.niche,
      ...(cs.year ? { dateCreated: cs.year } : {}),
      url,
      creator: { "@type": "Organization", name: "ORIONS", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Work", item: `${SITE_URL}/work` },
        { "@type": "ListItem", position: 2, name: cs.title, item: url },
      ],
    },
  ];

  return (
    <div>
      <SEO
        title={`${cs.title} — Work · ORIONS`}
        description={cs.challenge ?? cs.summary}
        path={`/work/${cs.slug}`}
        image={cs.cover.img.src}
        schema={schema}
      />

      {/* 01 — HERO */}
      <section className="px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto pt-28 md:pt-32 pb-12 md:pb-16">
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Work
            </Link>
          </Reveal>

          <div className="mt-10">
            <SectionLabel index="Work" label={`Case ${cs.n} / ${total}`} />
          </div>

          <Reveal delay={0.1} emphasis="lead">
            <h1 className="mt-8 h-display-lg max-w-[18ch]">
              {cs.title}
              <em className="text-foreground">.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p lang="th" className="mt-6 font-body text-[18px] md:text-[24px] text-muted-foreground max-w-[640px] leading-[1.45]">
              {cs.summary}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 pt-5 border-t border-foreground/15 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
              <span>{[cs.niche, cs.year].filter(Boolean).join(" · ")}</span>
              <span>{cs.scope.join(" · ")}</span>
              {cs.link && (
                <a href={cs.link.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 lg:min-h-0 text-foreground hover:text-foreground/70 transition-colors">
                  {cs.link.label} <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 — COVER */}
      <section className="px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto pb-16 md:pb-20">
          <Reveal>
            <div className="group film-frame w-full bg-muted" style={{ aspectRatio: "16 / 9" }}>
              <Picture
                data={cs.cover}
                alt={`${cs.title} — cover`}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <span className="absolute left-4 bottom-4 md:left-6 md:bottom-6 z-[3] font-mono text-[11px] tracking-[0.18em] uppercase text-white bg-black/60 px-2 py-1">Frame {cs.n} / {total}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {cs.films && (
        <section className="px-6 md:px-10 border-t border-foreground/15">
          <div className="max-w-[1280px] mx-auto py-14 md:py-20">
            <SectionLabel label={cs.films.length > 1 ? "The films" : "The film"} />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {cs.films.map((film, i) => (
                <figure key={film.title} className={i === 0 ? "md:col-span-2" : ""}>
                  {film.youtube ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${film.youtube}?rel=0`}
                      title={film.title}
                      loading="lazy"
                      allow="encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="w-full aspect-video bg-black"
                    />
                  ) : (
                    <video src={film.file} poster={film.poster} controls playsInline preload="none" aria-label={film.title} className="w-full aspect-video object-cover bg-black" />
                  )}
                  <figcaption className="mt-3 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">{film.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-6 md:px-10 border-t border-foreground/15">
        <div className="max-w-[1280px] mx-auto py-14 md:py-20">
          <CaseRows item={cs} large />
        </div>
      </section>

      {/* NEXT */}
      {next && (
        <section className="px-6 md:px-10 border-t border-foreground/15">
          <Link
            to="/work/$slug" params={{ slug: next.slug }}
            className="group block max-w-[1280px] mx-auto py-16 md:py-24"
          >
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">
              Next —
            </div>
            <div className="mt-6 flex items-center justify-between gap-8">
              <h3 className="h-display-md group-hover:text-foreground transition-all duration-500">
                {next.title}
              </h3>
              <ArrowUpRight className="w-10 h-10 md:w-14 md:h-14 text-foreground shrink-0 transition-transform duration-500" />
            </div>
            <div className="mt-4 font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
              {[next.niche, next.year].filter(Boolean).join(" · ")}
            </div>
          </Link>
        </section>
      )}
    </div>
  );
};

export default CaseStudy;
