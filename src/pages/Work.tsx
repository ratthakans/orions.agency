import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { X, Play, ChevronLeft, ChevronRight, Layers, ArrowUpRight } from "lucide-react";
import { approaches, getApproach, originals, type ApproachSlug } from "@/data/practice";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import { portfolio, type GalleryImage, type VideoItem } from "@/data/portfolio";
import type { SiteItem } from "@/data/portfolio";
import Picture, { type PictureData } from "@/components/Picture";
import { SITE_URL } from "@/lib/site";

/** Company flagship showreel — featured on /work. */
const SHOWREEL_ID = "308_jYAVkwI";

/** Justified tile — flex-grows by the image's real aspect (read on load), uncropped. */
const JustifiedTile = ({ data, alt, rowH, onClick }: { data: PictureData; alt: string; rowH: number; onClick: () => void }) => {
  const [ar, setAr] = useState(data.img.w / data.img.h || 1.4);
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ flexGrow: ar, flexBasis: `${ar * rowH}px` }}
      className="group relative block overflow-hidden rounded-none border border-foreground/12 hover:border-foreground/40 transition-colors cursor-pointer"
    >
      <Picture
        data={data}
        alt={alt}
        loading="lazy"
        onLoad={(e) => { const t = e.currentTarget; if (t.naturalHeight) setAr(t.naturalWidth / t.naturalHeight); }}
        className="block w-full h-auto group-hover:opacity-90 transition-opacity"
      />
    </button>
  );
};

const Work = () => {
  // Curated case studies are the default sales surface; "ทั้งหมด" still lets
  // visitors browse every craft board. Order is deterministic (SSG-safe).
  const [active, setActive] = useState<string>("cases");
  /** Filters the Selected work board by signature approach — the one place
   *  the approaches are tested against the record rather than asserted. */
  const [approach, setApproach] = useState<ApproachSlug | "all">("all");
  const [hoverVid, setHoverVid] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<
    | { kind: "img" | "video"; val: string; ar?: number; file?: boolean }
    | { kind: "album"; images: string[]; i: number }
    | null
  >(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const albumStep = (d: number) =>
    setLightbox((lb) =>
      lb && lb.kind === "album" ? { ...lb, i: (lb.i + d + lb.images.length) % lb.images.length } : lb
    );
  const visible = portfolio.filter((c) => active === "all" || c.key === active);
  const lightboxOpen = lightbox !== null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      else if (e.key === "ArrowRight") albumStep(1);
      else if (e.key === "ArrowLeft") albumStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while the lightbox is open.
  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  // Move focus into the modal and restore it to the triggering tile on close.
  useEffect(() => {
    if (lightboxOpen) {
      lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      requestAnimationFrame(() => closeButtonRef.current?.focus());
      return;
    }
    lastFocusRef.current?.focus();
    lastFocusRef.current = null;
  }, [lightboxOpen]);

  return (
    <div>
      <SEO
        title="Work — Selected Work & ORIONS Originals · ORIONS"
        description="Selected Work & Campaigns และ ORIONS Originals — งานลูกค้าที่มี Visual จริงและโปรเจกต์สารคดี/ภาคสนามโดย ORIONS Creative Studio & Field Production"
        path="/work"
        schema={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
          ],
        }}
      />

      {/* 01 · HERO + filter */}
      <section className="section-ink px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto pt-28 md:pt-32 pb-12 md:pb-16">
          <SectionLabel label="Work" />
          <Reveal delay={0.05} emphasis="lead">
            <h1 className="mt-8 h-display-lg">Selected work.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p lang="th" className="mt-8 font-thai thai-wrap text-[15px] md:text-[17px] text-muted-foreground max-w-[660px] leading-[1.8]">
              แยกงานลูกค้าที่มีภาพและวิดีโอจริงออกจากโปรเจกต์ต้นฉบับของสตูดิโอ — แสดงเฉพาะชิ้นงานที่ลงมือผลิตจริงเท่านั้น
            </p>
          </Reveal>
          <div className="mt-9 flex flex-wrap gap-2" aria-label="เลือกประเภทผลงาน">
            {[
              portfolio[0],
              { key: "originals", chip: "ORIONS Originals" },
              ...portfolio.slice(1),
              { key: "all", chip: "ทั้งหมด" },
            ].map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setActive(c.key)}
                aria-pressed={active === c.key}
                className={`min-h-11 lg:min-h-0 font-mono text-[11px] tracking-[0.08em] uppercase px-4 py-2.5 rounded-none border transition-colors ${
                  active === c.key
                    ? "bg-foreground border-foreground text-background"
                    : "border-foreground/20 text-foreground/75 hover:border-foreground/60 hover:text-foreground"
                }`}
              >
                {c.chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · CATEGORY BOARDS */}
      {visible.map((cat) => (
        <section key={cat.key} className="px-6 md:px-10 border-t border-foreground/15">
          <div className="max-w-[1280px] mx-auto py-16 md:py-20">
            <div className="flex items-end gap-4 border-b border-foreground/15 pb-3.5">
              <span className="font-body font-medium text-[52px] md:text-[60px] leading-[0.78] tracking-[-0.03em] text-foreground/25">
                {cat.n}
              </span>
              <div className="flex-1">
                <h2 className="font-display text-[22px] md:text-[25px] font-medium tracking-[-0.01em] leading-[1.05]">
                  {cat.title}
                </h2>
                <div className="mt-1.5 font-mono text-[11px] tracking-[0.1em] uppercase text-muted-foreground">{cat.sub}</div>
              </div>
            </div>

            {cat.videos ? (
              <>
              {/* Contact sheet — the film wall gets a perforated edge and a
                  numbered frame per tile, the way a real sheet is read. */}
              <div aria-hidden className="sprocket-edge mt-8" />
              <div className={cat.cols ? `mt-3 grid ${({ 3: "grid-cols-2 sm:grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4", 5: "grid-cols-2 sm:grid-cols-5", 6: "grid-cols-3 sm:grid-cols-6" } as Record<number, string>)[cat.cols] || "grid-cols-2 sm:grid-cols-4"} gap-2.5 md:gap-3` : "mt-3 flex flex-wrap gap-2.5 md:gap-3"}>
                {cat.videos.map((v: VideoItem, vi) => {
                  const ar = v.ar ?? 16 / 9;
                  const gridAr = (cat.videos?.[0]?.ar ?? 2) < 1 ? "9 / 16" : "16 / 9";
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setLightbox({ kind: "video", val: v.src ?? v.id, ar, file: !!v.src })}
                      onMouseEnter={() => setHoverVid(v.id)}
                      onMouseLeave={() => setHoverVid((h) => (h === v.id ? null : h))}
                      style={cat.cols ? undefined : { flexGrow: ar, flexBasis: `${ar * (cat.base ?? (ar < 1 ? 300 : 150))}px` }}
                      className="group relative overflow-hidden rounded-none border border-foreground/12 hover:border-foreground/40 transition-colors cursor-pointer"
                    >
                      <span className="block relative w-full" style={{ aspectRatio: cat.cols ? gridAr : String(ar) }}>
                        <img
                          src={v.poster ?? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                          alt={v.title}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                        />
                        {hoverVid === v.id && v.src ? (
                          <video
                            src={v.src}
                            autoPlay
                            muted
                            loop
                            playsInline
                            tabIndex={-1}
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                          />
                        ) : hoverVid === v.id && (
                          <iframe
                            src={`https://www.youtube.com/embed/${v.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${v.id}&modestbranding=1&playsinline=1&rel=0`}
                            title={v.title}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full pointer-events-none"
                          />
                        )}
                        <span className="absolute inset-0 grid place-items-center pointer-events-none">
                          <span className={`grid place-items-center w-11 h-11 rounded-none bg-background/55 border border-foreground/25 text-foreground/90 transition-opacity ${hoverVid === v.id ? "opacity-0" : "group-hover:text-foreground group-hover:border-foreground/50"}`}>
                            <Play className="w-4 h-4 ml-0.5" />
                          </span>
                        </span>
                        <span aria-hidden className="frame-index absolute left-0 bottom-0 pointer-events-none">
                          {String(vi + 1).padStart(3, "0")}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {!cat.cols && <i aria-hidden className="grow-[10] basis-0" />}
              </div>
              <div aria-hidden className="sprocket-edge mt-3" />
              </>
            ) : cat.albums ? (
              <div className="mt-8 space-y-10 md:space-y-12">
                {cat.albums.map((album, ai) => {
                  const imgs = album.images;
                  return (
                    <div key={ai}>
                      <div className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                        <Layers className="w-3.5 h-3.5 text-foreground" /> {imgs.length} รูป
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {imgs.map((s, i) => (
                          <JustifiedTile
                            key={i}
                            data={s}
                            alt={`Album ${ai + 1} — ${i + 1}`}
                            rowH={230}
                            onClick={() => setLightbox({ kind: "album", images: imgs.map((p) => p.img.src), i })}
                          />
                        ))}
                        <i aria-hidden className="grow-[10] basis-0" />
                      </div>
                    </div>
                  );
                })}
                {cat.gallery && (
                  <div>
                    <div className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                      <Layers className="w-3.5 h-3.5 text-foreground" /> โพสต์เดี่ยว
                    </div>
                    <div className="columns-2 md:columns-4 gap-2.5 md:gap-3">
                      {cat.gallery.map((g: GalleryImage, i) => (
                        <button
                          key={g.src.img.src}
                          type="button"
                          onClick={() => setLightbox({ kind: "img", val: g.src.img.src })}
                          className="group relative block w-full mb-2.5 md:mb-3 break-inside-avoid overflow-hidden rounded-none border border-foreground/12 hover:border-foreground/40 transition-colors cursor-pointer"
                        >
                          <Picture
                            data={g.src}
                            alt={`${cat.title} — โพสต์ ${i + 1}`}
                            loading="lazy"
                            className="block w-full h-auto group-hover:opacity-90 transition-opacity"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : cat.gallery ? (
              <div className="mt-6 columns-2 md:columns-3 gap-2.5 md:gap-3">
                {(cat.gallery as GalleryImage[]).map((g, i) => (
                  <button
                    key={g.src.img.src}
                    type="button"
                    onClick={() => setLightbox({ kind: "img", val: g.src.img.src })}
                    className="group relative block w-full mb-2.5 md:mb-3 break-inside-avoid overflow-hidden rounded-none border border-foreground/12 hover:border-foreground/40 transition-colors cursor-pointer"
                  >
                    <Picture
                      data={g.src}
                      alt={`${cat.title} — ${i + 1}`}
                      loading="lazy"
                      className="block w-full h-auto group-hover:opacity-90 transition-opacity"
                    />
                  </button>
                ))}
              </div>
            ) : cat.events ? (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-5 gap-y-8">
                {cat.events.map((ev, i) => (
                  <figure key={ev.title} className={i === 0 ? "sm:col-span-2" : undefined}>
                    <button
                      type="button"
                      onClick={() => setLightbox({ kind: "img", val: ev.image.img.src })}
                      className="group block w-full aspect-[3/2] overflow-hidden rounded-none border border-foreground/12 hover:border-foreground/40 transition-colors cursor-pointer"
                    >
                      <Picture
                        data={ev.image}
                        alt={ev.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                      />
                    </button>
                    <figcaption className="mt-3 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                          {cat.n}.{String(i + 1).padStart(2, "0")} · {ev.kind}
                        </p>
                        <p className="mt-1 font-body text-[17px] md:text-[18px] leading-snug">{ev.title}</p>
                      </div>
                      {ev.url ? (
                        <a href={ev.url} target="_blank" rel="noreferrer" aria-label={`${ev.title} — เปิดเว็บไซต์`} className="mt-1 shrink-0 text-foreground/45 hover:text-foreground transition-colors">
                          <ArrowUpRight className="w-5 h-5" />
                        </a>
                      ) : null}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : cat.sites ? (
              <div className="mt-8">
                <p lang="th" className="font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.8] text-muted-foreground max-w-[560px]">
                  เว็บไซต์และแอปพลิเคชันที่เราออกแบบและส่งมอบจริง — กดเพื่อเปิดของจริง.
                </p>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {cat.sites.map((s, i) => (
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`group relative flex flex-col rounded-none border border-foreground/12 bg-foreground/[0.02] transition-colors hover:border-foreground/35 hover:bg-foreground/[0.04] ${
                        i === 0 ? "md:col-span-2" : ""
                      }`}
                    >
                      {s.shot ? (
                        <div className={`overflow-hidden border-b border-foreground/12 ${i === 0 ? "aspect-[16/10] md:aspect-[16/7]" : "aspect-[16/10]"}`}>
                          <Picture
                            data={s.shot}
                            alt={`${s.name} — ${s.domain}`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : null}
                      <div className="flex flex-1 flex-col justify-between gap-8 p-7 md:p-9 min-h-[196px]">
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">
                          {cat.n}.{String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="meta-chip">{s.kind}</span>
                      </div>
                      <div>
                        <div className="flex items-end justify-between gap-6">
                          <h3 className={i === 0 ? "h-display-md" : "h-display-sm"}>
                            {s.name}
                          </h3>
                          <ArrowUpRight className="w-6 h-6 md:w-7 md:h-7 shrink-0 text-foreground/45 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground" />
                        </div>
                        <p lang="th" className="mt-3 font-thai thai-wrap text-[14px] md:text-[15px] leading-[1.75] text-muted-foreground max-w-[52ch]">
                          {s.note}
                        </p>
                        <div className="mt-5 font-mono text-[11px] tracking-[0.14em] uppercase text-foreground/60">
                          {s.domain} <span className="text-muted-foreground">· {s.niche}</span>
                        </div>
                      </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : cat.cases ? (
              <>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 pb-5 border-b border-foreground/15">
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">Approach</span>
                {([{ slug: "all", name: "All" }, ...approaches] as { slug: string; name: string }[]).map((m) => (
                  <button
                    key={m.slug}
                    type="button"
                    onClick={() => setApproach(m.slug as ApproachSlug | "all")}
                    aria-pressed={approach === m.slug}
                    className={`min-h-11 lg:min-h-0 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${approach === m.slug ? "text-foreground" : "text-muted-foreground hover:text-foreground/80"}`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {cat.cases.filter((cs) => approach === "all" || cs.approach === approach).map((cs) => (
                  <Link
                    key={cs.slug}
                    to="/work/$slug" params={{ slug: cs.slug }}
                    className="group film-frame block rounded-none border border-foreground/12 bg-foreground/[0.04] aspect-[4/5] hover:border-foreground/35 transition-colors"
                  >
                    <Picture
                      data={cs.cover}
                      alt={cs.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-[1.04] transition-[transform,filter] duration-700"
                    />
                    <span aria-hidden className="halftone absolute inset-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                    <div className="absolute left-0 right-0 bottom-0 z-[3] p-4 flex flex-col gap-1">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-foreground">{getApproach(cs.approach)?.name ?? cs.approach} · {cs.year}</span>
                      <span className="font-display text-[17px] md:text-[19px] font-medium tracking-[-0.01em] leading-tight">{cs.title}</span>
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-foreground/65">{cs.niche}</span>
                      <span lang="th" className="mt-1 font-thai text-[12px] leading-[1.55] text-foreground/80">{cs.summary}</span>
                    </div>
                  </Link>
                ))}
              </div>
              </>
            ) : null}
          </div>
        </section>
      ))}

      {/* 02B · ORIONS ORIGINALS — IP & Proof of Capability */}
      {(active === "cases" || active === "originals" || active === "all") && (
        <section id="originals" className="bg-surface px-6 md:px-10 border-t border-foreground/15 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto py-16 md:py-20">
            <div className="flex items-end gap-4 border-b border-foreground/15 pb-3.5">
              <span className="font-body font-medium text-[52px] md:text-[60px] leading-[0.78] tracking-[-0.03em] text-foreground/25">
                IP
              </span>
              <div className="flex-1">
                <h2 className="font-display text-[22px] md:text-[25px] font-medium tracking-[-0.01em] leading-[1.05]">
                  ORIONS Originals
                </h2>
                <div className="mt-1.5 font-mono text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                  Studio-owned slate · Outdoor, Survival &amp; Extreme
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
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
                    <h3 className="mt-7 h-display-md">{orig.title}</h3>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                      {orig.genre}
                    </p>
                    {orig.tagline && (
                      <p lang="th" className="mt-6 font-serif text-[21px] md:text-[25px] leading-[1.35] text-foreground">
                        “{orig.tagline}”
                      </p>
                    )}
                    <p lang="th" className="mt-4 font-thai thai-wrap text-[15px] leading-[1.8] text-foreground/85">
                      {orig.summaryTh}
                    </p>
                    <p lang="th" className="mt-2.5 font-thai thai-wrap text-[14px] leading-[1.8] text-muted-foreground">
                      {orig.descriptionTh}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-foreground/15 flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-foreground/55">
                      Partnership &amp; Sponsorship
                    </span>
                    <Link
                      to="/contact"
                      search={{ pkg: `ORIONS Originals — ${orig.title}` }}
                      className="cta-link"
                    >
                      <span>Talk to ORIONS</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 03 · STUDIO SHOWREEL — company flagship reel.
          Full-bleed and matted to scope. The YouTube poster is a 1280×720 frame
          with the 2.39:1 master hard-matted inside it (measured: 89px / 90px of
          black top and bottom). Framing the well at the master's own ratio and
          letting object-cover crop clips exactly those bars — no content lost —
          and the hover player, sized 16:9 and centred in the same well, mattes
          identically. A reel is the one asset that should own the full width;
          a border around it makes it a card. */}
      <section className="border-t border-foreground/15 py-12 md:py-16">
        <div className="px-6 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <SectionLabel label="Showreel" />
          </div>
        </div>
        <Reveal delay={0.05}>
          <button
            type="button"
            aria-label="เล่นโชว์รีล ORIONS"
            onClick={() => setLightbox({ kind: "video", val: SHOWREEL_ID, ar: 16 / 9 })}
            onMouseEnter={() => setHoverVid(SHOWREEL_ID)}
            onMouseLeave={() => setHoverVid((h) => (h === SHOWREEL_ID ? null : h))}
            className="group relative mt-8 md:mt-10 block w-full overflow-hidden cursor-pointer"
          >
            <span className="block relative w-full overflow-hidden" style={{ aspectRatio: "1280 / 541" }}>
              <img
                src={`https://i.ytimg.com/vi/${SHOWREEL_ID}/maxresdefault.jpg`}
                onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${SHOWREEL_ID}/hqdefault.jpg`; }}
                alt="ORIONS — Showreel"
                width={1280}
                height={720}
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.25] group-hover:grayscale-0 transition-[filter] duration-700"
              />
              {hoverVid === SHOWREEL_ID && (
                <iframe
                  src={`https://www.youtube.com/embed/${SHOWREEL_ID}?autoplay=1&mute=1&controls=0&loop=1&playlist=${SHOWREEL_ID}&modestbranding=1&playsinline=1&rel=0`}
                  title="ORIONS — Showreel"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-full aspect-video pointer-events-none"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
              <span className="absolute inset-0 grid place-items-center pointer-events-none">
                <span className={`grid place-items-center w-16 h-16 md:w-20 md:h-20 rounded-none bg-background/45 border border-foreground/25 text-foreground/90 transition-opacity ${hoverVid === SHOWREEL_ID ? "opacity-0" : "group-hover:text-foreground group-hover:border-foreground/50"}`}>
                  <Play className="w-6 h-6 md:w-7 md:h-7 ml-0.5" />
                </span>
              </span>
              <span className="absolute left-6 bottom-4 md:left-10 md:bottom-6 font-mono text-[11px] md:text-[11px] tracking-[0.18em] uppercase text-foreground/85 pointer-events-none">
                ORIONS · Showreel
              </span>
            </span>
          </button>
        </Reveal>
      </section>


      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="ตัวแสดงผลงาน"
        >
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="ปิด"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 grid place-items-center rounded-none border border-foreground/30 text-foreground/80 hover:border-foreground/60 hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          {lightbox.kind === "album" ? (
            <>
              <button
                type="button"
                aria-label="ก่อนหน้า"
                onClick={(e) => { e.stopPropagation(); albumStep(-1); }}
                className="absolute left-3 md:left-6 w-11 h-11 grid place-items-center rounded-none border border-foreground/30 text-foreground/80 hover:border-foreground/60 hover:text-foreground transition-colors bg-background/40"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <img
                src={lightbox.images[lightbox.i]}
                alt=""
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[86vh] w-auto h-auto object-contain rounded-none border border-foreground/15"
              />
              <button
                type="button"
                aria-label="ถัดไป"
                onClick={(e) => { e.stopPropagation(); albumStep(1); }}
                className="absolute right-3 md:right-6 w-11 h-11 grid place-items-center rounded-none border border-foreground/30 text-foreground/80 hover:border-foreground/60 hover:text-foreground transition-colors bg-background/40"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-[0.1em] text-foreground/70 bg-background/50 border border-foreground/15 rounded-none px-3 py-1">
                {lightbox.i + 1} / {lightbox.images.length}
              </span>
            </>
          ) : lightbox.kind === "video" ? (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ aspectRatio: String(lightbox.ar ?? 16 / 9) }}
              className={`rounded-none overflow-hidden border border-foreground/15 bg-black ${
                (lightbox.ar ?? 16 / 9) < 1 ? "h-[86vh] max-w-[92vw]" : "w-full max-w-[1100px]"
              }`}
            >
              {lightbox.file ? (
                <video src={lightbox.val} autoPlay controls playsInline className="w-full h-full bg-black" />
              ) : (
              <iframe
                src={`https://www.youtube.com/embed/${lightbox.val}?autoplay=1&rel=0`}
                title="Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              )}
            </div>
          ) : (
            <img
              src={lightbox.val}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[88vh] w-auto h-auto object-contain rounded-none border border-foreground/15"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Work;
