import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { brand } from "@/data/practice";
import { contact } from "@/lib/site";

const navLinks = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/archive", label: "Archive" },
  { to: "/contact", label: "Contact" },
] as const;

const socials = [
  { href: "https://www.instagram.com/orions.agency", label: "IG" },
  { href: "https://www.facebook.com/orions.agency", label: "FB" },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const [bkkTime, setBkkTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Bangkok" }));
      setBkkTime(`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`);
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  return (
    <footer className="bg-surface text-foreground border-t border-foreground/10 overflow-hidden">
      {/* Status strip — quiet ribbon */}
      <div className="px-6 md:px-10 h-8 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-foreground/55 border-b border-foreground/10">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 bg-signal" aria-hidden />
          Bangkok · {bkkTime} ICT
        </span>
        <span className="hidden md:inline tracking-[0.12em]">{brand.telemetry}</span>
      </div>
      <div className="px-6 md:px-10 pt-12 md:pt-14 pb-20 md:pb-6 max-w-[1280px] mx-auto">
        {/* No headline row: every page that needs one already ends on a call to
            action, and the address is in the Contact column below. */}
        <p className="mb-12 font-serif text-[24px] md:text-[34px] leading-[1.15]">{brand.promise}</p>
        {/* 3 columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-foreground mb-5">— Contact</div>
            <p className="mb-3 font-mono text-[11px] leading-[1.6] tracking-[0.08em] uppercase text-foreground/60">{brand.inquiries}</p>
            <ul className="lg:space-y-2 font-thai text-[13px] leading-[1.8] text-foreground/85">
              <li><a href="mailto:hello@orions.agency" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">hello@orions.agency</a></li>
              <li><a href={contact.tel} className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">{contact.phone}</a></li>
              <li><a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">WhatsApp</a></li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-foreground mb-5">— Studio</div>
            <p className="font-thai text-[13px] leading-[1.8] text-foreground/85">
              ORIONS Creative Co., Ltd.<br />
              246/8 Soi Yothin Phatthana<br />
              Khlong Chan, Bang Kapi<br />
              Bangkok 10240, TH
            </p>
            <p className="mt-3 font-mono text-[11px] tracking-[0.18em] uppercase text-foreground/60">
              Tax ID 0105568063442
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-foreground mb-5">— Index</div>
            <ul className="lg:space-y-2 btn-label">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-11 items-center lg:min-h-0 text-foreground/85 hover:text-foreground transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-foreground mb-5">— Elsewhere</div>
            <ul className="lg:space-y-2 btn-label">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center lg:min-h-0 text-foreground/85 hover:text-foreground transition-colors">
                    {s.label === "IG" ? "Instagram" : "Facebook"}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-10 pt-5 border-t border-foreground/15 flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.18em] uppercase opacity-50">
          <p>© {year} ORIONS — All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="inline-flex min-h-11 items-center lg:min-h-0 hover:opacity-100 hover:text-foreground transition-colors">Privacy</Link>
            <p className="hidden md:block">{brand.master} · {brand.descriptor}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
