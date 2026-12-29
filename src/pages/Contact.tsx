import { useState, useEffect } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionLabel from "@/components/SectionLabel";
import { toast } from "sonner";
import { track } from "@/lib/analytics";
import Picture from "@/components/Picture";
import founder from "@/assets/team/founder-portrait.jpg?as=picture";
import { inquirySchema, type Inquiry } from "@/lib/contact";
import { services } from "@/data/practice";

type FieldErrors = Partial<Record<keyof Inquiry, string>>;
type SubmitStatus = { kind: "success" | "error"; message: string } | null;

const packageOptions = services.map((item) => item.name);

const Contact = () => {
  const { pkg } = useSearch({ from: "/contact" });
  const presetRaw = (pkg || "").trim();
  const presetPkg = (() => {
    if (!presetRaw) return "";
    return packageOptions.find((option) => option.toLowerCase() === presetRaw.toLowerCase()) || "";
  })();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    pkg: presetPkg,
    brief: presetPkg ? "" : presetRaw ? `Interested in ${presetRaw}` : "",
  });

  // Came from a package card → jump straight to the form (just type name + email + send)
  useEffect(() => {
    if (presetRaw) document.getElementById("brief")?.scrollIntoView({ behavior: "smooth", block: "start" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>(null);
  const [hp, setHp] = useState(""); // honeypot — humans never fill this

  const updateField = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (key !== "pkg") setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitStatus(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) { // bot filled the hidden field — pretend success, drop silently
      const message = "Received. The ORIONS team will be in touch.";
      toast.success(message);
      setSubmitStatus({ kind: "success", message });
      setForm({ name: "", email: "", phone: "", company: "", pkg: "", brief: "" });
      return;
    }
    const parsed = inquirySchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      const message = "Please check the required fields before sending.";
      toast.error(message);
      setSubmitStatus({ kind: "error", message });
      const firstInvalid = Object.keys(fieldErrors)[0];
      if (firstInvalid) requestAnimationFrame(() => document.getElementById(`field-${firstInvalid}`)?.focus());
      return;
    }
    setErrors({});
    setSubmitStatus(null);
    // Delivered by Web3Forms to the studio inbox (VITE_WEB3FORMS_KEY, set in
    // Vercel and inlined at build time).
    const w3key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    if (!w3key) {
      const message = "The form is temporarily unavailable. Please email us at hello@orions.agency.";
      toast.error(message);
      setSubmitStatus({ kind: "error", message });
      return;
    }
    setSubmitting(true);
    const { name, company, email, phone, brief } = parsed.data;
    const pkgFull = form.pkg || "";

    let delivered = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: w3key,
          subject: `Website — New enquiry: ${name}${company ? ` · ${company}` : ""}`,
          from_name: "ORIONS Website",
          replyto: email,
          name,
          email,
          phone,
          company: company || "—",
          package: pkgFull || "—",
          message: brief || "(No details given — please get in touch)",
        }),
      });
      if (res.ok) delivered = true;
    } catch { /* network failure — reported below */ }
    setSubmitting(false);
    if (!delivered) {
      const message = "That did not send. Try again, or email us at hello@orions.agency.";
      toast.error(message);
      setSubmitStatus({ kind: "error", message });
      return;
    }
    track("ContactSubmit", { pkg: pkgFull || "none" });
    const message = "Received. The ORIONS team will be in touch.";
    toast.success(message);
    setSubmitStatus({ kind: "success", message });
    setForm({ name: "", email: "", phone: "", company: "", pkg: "", brief: "" });
  };

  const inputCls = "w-full rounded-none bg-background border border-foreground/15 px-4 py-3 text-[15px] text-foreground placeholder:text-foreground/55 focus:outline-none focus:border-signal focus:ring-1 focus:ring-signal/30 transition-colors font-body";
  const labelCls = "font-mono text-[11px] tracking-[0.18em] uppercase text-foreground/70";

  return (
    <div>
      <SEO
        title="Contact — Start a conversation · ORIONS"
        description="Have a story for a documentary or a film? Tell ORIONS about it at hello@orions.agency."
        path="/contact"
      />

      {/* 01 — HERO + inline timeline */}
      <section className="section-ink px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto pt-28 md:pt-32 pb-20 md:pb-24">
          <SectionLabel label="Start a conversation" />
          <Reveal delay={0.05}>
            <h1 className="mt-8 h-display-lg max-w-[16ch]">
              Have a story<br />worth filming?
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[640px] font-body text-[16px] md:text-[18px] leading-[1.6] text-foreground/85">
              Tell us what you want to say, with or without a script. We will help you see where the filming should start.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 font-mono text-[11px] tracking-[0.05em] text-muted-foreground">
              <span className="text-foreground">—</span> It starts with a conversation
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-col sm:flex-row gap-7 sm:gap-12">
              <a href="#brief" className="cta-link cta-link-lg">
                <span>Send a brief</span><ArrowUpRight className="w-[18px] h-[18px]" />
              </a>
              <a href="mailto:hello@orions.agency?subject=Start a conversation — ORIONS" className="cta-link cta-link-lg cta-link-muted">
                <span>Email to arrange a call</span><ArrowUpRight className="w-[18px] h-[18px]" />
              </a>
            </div>
          </Reveal>

          {/* Direct lines — minimal (timeline removed; the meta line above already says what happens next) */}
          <Reveal delay={0.25}>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">
              <a href="mailto:hello@orions.agency" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">hello@orions.agency</a>
              <a href="tel:+66893542628" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">+66 89 354 2628 · Ploy</a>
              <a href="https://line.me/ti/p/~orions" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center lg:min-h-0 hover:text-foreground transition-colors">LINE @orions</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 — BRIEF */}
      <section id="brief" className="px-6 md:px-10 border-t border-foreground/15 scroll-mt-24">
        <div className="max-w-[1280px] mx-auto py-16 md:py-24">
          <SectionHeading
            eyebrow="02 — Send a brief"
            title={<>Tell us your story.</>}
          />

          <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <div className="md:col-span-7 card-soft p-7 md:p-9">
              <p className="font-body text-[14px] leading-[1.6] text-foreground/75 max-w-[44ch]">
                A <span className="text-foreground">name, a phone number and an email</span> are enough. We will get back to you, and the details can wait until we talk.
              </p>
              <form onSubmit={submit} noValidate aria-busy={submitting} className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {[
                  { key: "name",    label: "Name",        type: "text",  ph: "Your name",       ac: "name",         span: "md:col-span-1", opt: false },
                  { key: "phone",   label: "Phone", type: "tel",   ph: "08x-xxx-xxxx",     ac: "tel",          span: "md:col-span-1", opt: false },
                  { key: "email",   label: "Email",       type: "email", ph: "you@company.com",  ac: "email",        span: "md:col-span-1", opt: false },
                  { key: "company", label: "Company",     type: "text",  ph: "If any",            ac: "organization", span: "md:col-span-1", opt: true },
                ].map((f, i) => (
                  <div key={f.key} className={f.span}>
                    <label htmlFor={`field-${f.key}`} className={labelCls}>
                      — 0{i + 1} / {f.label}
                      <span className="text-foreground/60"> {f.opt ? "(optional)" : "(required)"}</span>
                    </label>
                    <input
                      id={`field-${f.key}`}
                      type={f.type}
                      autoComplete={f.ac}
                      maxLength={f.key === "email" ? 255 : f.key === "company" ? 150 : f.key === "phone" ? 20 : 100}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => updateField(f.key as keyof typeof form, e.target.value)}
                      placeholder={f.ph}
                      required={!f.opt}
                      aria-required={!f.opt}
                      aria-invalid={!!errors[f.key as keyof FieldErrors]}
                      aria-describedby={errors[f.key as keyof FieldErrors] ? `field-${f.key}-error` : undefined}
                      className={inputCls}
                    />
                    {errors[f.key as keyof FieldErrors] && (
                      <p id={`field-${f.key}-error`} role="alert" className="mt-2 font-mono text-[11px] tracking-[0.18em] uppercase text-destructive">
                        {errors[f.key as keyof FieldErrors]}
                      </p>
                    )}
                  </div>
                ))}
                <div className="md:col-span-2">
                  <label htmlFor="field-pkg" className={labelCls}>— 05 / What do you need? <span className="text-foreground/60">(optional)</span></label>
                  <select
                    id="field-pkg"
                    value={form.pkg}
                    onChange={(e) => updateField("pkg", e.target.value)}
                    className={`${inputCls} appearance-none cursor-pointer`}
                  >
                    <option value="">— Not sure yet —</option>
                    {packageOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="field-brief" className={labelCls}>— 06 / Brief <span className="text-foreground/60">(optional)</span></label>
                  <textarea
                    id="field-brief"
                    rows={5}
                    maxLength={2000}
                    value={form.brief}
                    onChange={(e) => updateField("brief", e.target.value)}
                    placeholder="What is the story, who is it for, and when do you need it?"
                    aria-invalid={!!errors.brief}
                    aria-describedby={errors.brief ? "field-brief-error" : undefined}
                    className={`${inputCls} resize-none`}
                  />
                  {errors.brief && <p id="field-brief-error" role="alert" className="mt-2 font-mono text-[11px] tracking-[0.18em] uppercase text-destructive">{errors.brief}</p>}
                </div>
                {/* honeypot — hidden from humans */}
                <div aria-hidden className="hidden" style={{ position: "absolute", left: "-9999px" }}>
                  <label>Website<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
                </div>
                {submitStatus && (
                  <div
                    role={submitStatus.kind === "error" ? "alert" : "status"}
                    className={`md:col-span-2 border px-4 py-3 font-body text-[13px] leading-[1.7] ${
                      submitStatus.kind === "success"
                        ? "border-foreground/25 bg-foreground/[0.04] text-foreground"
                        : "border-destructive/50 bg-destructive/10 text-foreground"
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}
                <button type="submit" disabled={submitting} className="btn-accent md:col-span-2 mt-4 justify-center disabled:opacity-50">
                  <span>{submitting ? "Sending…" : "Send"}</span><ArrowUpRight className="w-4 h-4" />
                </button>
                <p className="md:col-span-2 font-body text-[12px] leading-[1.6] text-muted-foreground">
                  By sending this form you accept our <Link to="/privacy" className="underline hover:text-foreground">privacy policy</Link>. We use your details only to reply. No spam.
                </p>
              </form>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              {/* Contact people — creative lead + sales line */}
              <div className="card-soft p-7 md:p-8">
                <div className="flex items-center gap-4 md:gap-5">
                  <Picture data={founder} alt="Ratthakans — Founder & Creative Director, ORIONS" className="w-16 h-16 md:w-24 md:h-24 rounded-none object-cover object-top shrink-0 grayscale-[0.3] saturate-[0.85]" />
                  <div>
                    <div className="font-mono text-[11px] tracking-[0.04em] text-foreground">— Who looks after your project</div>
                    <p className="mt-1.5 mb-1 font-body font-medium text-[18px] md:text-[20px] leading-[1.25]">Ratthakans Suwanphakdee</p>
                    <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">Founder & Creative Director</div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-foreground/12">
                  <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">Call to discuss — Ploy · Sales Director</div>
                  <a href="tel:+66893542628" className="mt-1.5 inline-flex min-h-11 items-center font-body text-[15px] text-foreground hover:text-foreground transition-colors">+66 89 354 2628</a>
                </div>
              </div>

              {/* Book a call — primary highlight */}
              <div className="card-accent p-7 md:p-8">
                <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-foreground">— Start a conversation</div>
                <p className="mt-4 font-body text-[14px] leading-[1.6] text-foreground/80">
                  Not sure what kind of film it should be? Send us the story. We will understand it first, then suggest an approach and a scope that fit.
                </p>
                <a href="mailto:hello@orions.agency?subject=Start a conversation — ORIONS"
                  className="cta-link mt-6">
                  <span>Email to arrange a call</span><ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Studio */}
              <div className="card-soft p-7 md:p-8">
                <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">— Studio</div>
                <p className="mt-6 font-body text-[14px] leading-[1.6] text-foreground/80">
                  ORIONS Creative Co., Ltd.<br />
                  246/8 Soi Yothin Phatthana<br />
                  Khlong Chan, Bang Kapi<br />
                  Bangkok 10240, Thailand
                </p>
                <p className="mt-8 font-mono text-[11px] tracking-[0.12em] uppercase text-muted-foreground">
                  Bangkok, Thailand · Mon–Fri
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky mobile LINE pill */}
      <a href="https://line.me/ti/p/~orions" target="_blank" rel="noreferrer"
        className="md:hidden fixed bottom-5 right-5 z-40 inline-flex min-h-11 items-center gap-2 bg-foreground text-background px-4 py-3 font-mono text-[11px] tracking-[0.22em] uppercase shadow-lg"
        aria-label="Chat on LINE">
        <MessageCircle className="w-4 h-4" /> Chat
      </a>
    </div>
  );
};

export default Contact;
