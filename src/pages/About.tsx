import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import PersonProfile from "@/components/PersonProfile";
import { creative, director, founder } from "@/data/team";
import { brand } from "@/data/practice";

const About = () => (
  <div>
    <SEO
      title="About ORIONS — One creative director. Every story."
      description="ORIONS คือโปรดักชันสตูดิโอในกรุงเทพฯ ทำสารคดีและภาพยนตร์แบรนด์ นำโดยรัฐกันต์ สุวรรณภักดี ทุกเรื่องผ่านสายตาเดียวกันตั้งแต่บทจนถึงไฟนอลคัต"
      path="/about"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-16 md:pb-24">
        <SectionLabel label={`About · ${brand.descriptor}`} />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg max-w-[15ch]">One creative director. Every story.</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p lang="th" className="mt-9 max-w-[720px] font-thai thai-wrap text-[17px] md:text-[20px] leading-[1.8] text-foreground/85">
            งานสร้างสรรค์ที่ดีไม่ได้เกิดจากจำนวนคน แต่เกิดจากคนที่เห็นภาพทั้งหมดพร้อมกัน ตั้งแต่เรื่อง บท การถ่ายทำ ไปจนถึงไฟนอลคัต
          </p>
        </Reveal>
      </div>
    </section>

    {/* The founder led the old page's fourth section. On a founder-led practice
        that is the argument, so it runs second — right under the claim. */}
    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="From the founder" />
        <div className="mt-10">
          <PersonProfile person={founder} lead="งานของเราเริ่มจากการสังเกตอย่างจริงจัง แล้วค่อยขัดเกลาจนเรื่องที่สำคัญชัดขึ้น" />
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

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="Creative" />
        <div className="mt-10">
          <PersonProfile person={creative} />
        </div>
      </div>
    </section>

    {/* Range, said once. */}
    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="Where we film" />
        <Reveal emphasis="lead">
          <h2 className="mt-8 h-display-md max-w-[22ch]">In the studio. On location.</h2>
        </Reveal>
        <p lang="th" className="mt-8 font-thai thai-wrap text-[17px] md:text-[20px] leading-[1.8] text-foreground/85">{brand.range}</p>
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
    </section>
  </div>
);

export default About;
