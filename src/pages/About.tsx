import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import Sentences from "@/components/Sentences";
import PersonProfile from "@/components/PersonProfile";
import { director, founder } from "@/data/team";
import { about, specialists } from "@/data/practice";

const About = () => (
  <div>
    <SEO
      title="About ORIONS — Agency mind. Field backbone."
      description="ORIONS คือ creative agency ที่มีทีมภาคสนามของตัวเอง นำโดยรัฐกันต์ สุวรรณภักดี ดูแลตั้งแต่โครงเรื่อง การขออนุญาตพื้นที่ จนถึงวันสุดท้ายหน้างาน"
      path="/about"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-16 md:pb-24">
        <SectionLabel label="About ORIONS" />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg "><Sentences text={about.headline} /></h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 max-w-[30ch] font-serif text-[25px] md:text-[38px] leading-[1.2]">{about.bridge}</p>
        </Reveal>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-6 font-body text-[17px] md:text-[19px] leading-[1.65] text-foreground/85">
            {about.en.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div lang="th" className="space-y-6 font-thai thai-wrap text-[16px] md:text-[17px] leading-[1.85] text-foreground/80">
            {[about.bridgeTh, ...about.th].map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <p className="mt-14 pt-6 border-t border-foreground/15 font-mono text-[11px] leading-[1.9] tracking-[0.1em] uppercase text-muted-foreground">{about.byline}</p>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="Core leadership" />
        <div className="mt-10">
          <PersonProfile person={founder} />
        </div>
      </div>
    </section>

    {/* The director the founder brings in when the story is carried by film. */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="Director" />
        <div className="mt-10">
          <PersonProfile person={director} />
        </div>
      </div>
    </section>

    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-24">
        <div>
          <SectionLabel label="Specialist network" />
          <p lang="th" className="mt-7 max-w-[34ch] font-thai thai-wrap text-[16px] md:text-[17px] leading-[1.8] text-foreground/80">ประกอบทีมตามสเกลของแต่ละภารกิจ</p>
        </div>
        <div>
          <ul className="border-t border-foreground/15">
            {specialists.map((name) => (
              <li key={name} className="py-5 border-b border-foreground/15 font-body text-[19px] md:text-[23px]">{name}</li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5">
            <Link to="/work" className="cta-link">
              <span>See the work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="cta-link cta-link-muted">
              <span>Talk to ORIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
