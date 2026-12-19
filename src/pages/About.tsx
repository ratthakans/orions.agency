import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SEO from "@/components/SEO";
import SectionLabel from "@/components/SectionLabel";
import PersonProfile from "@/components/PersonProfile";
import { creative, director, founder } from "@/data/team";
import { caseStudies } from "@/data/caseStudies";
import { brand, pointOfView, principles } from "@/data/practice";

/** Read from the record rather than asserted, so the page cannot drift into a
 *  claim the work does not back. */
const fields = Array.from(new Set(caseStudies.map((item) => item.niche)));

const About = () => (
  <div>
    <SEO
      title="About ORIONS — Creative Studio & Field Production · Bangkok"
      description="ORIONS — Creative Studio & Field Production ในกรุงเทพฯ นำโดยรัฐกันต์ สุวรรณภักดี ทีมขนาดกะทัดรัดที่คิดลึก เข้าถึงพื้นที่จริง และคุมทุกเฟรมได้ในทุกสถานการณ์"
      path="/about"
    />

    <section className="section-ink px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto pt-28 md:pt-36 pb-16 md:pb-24">
        <SectionLabel label={`About · ${brand.descriptor}`} />
        <Reveal emphasis="lead">
          <h1 className="mt-9 h-display-lg max-w-[16ch]">Founder-led. Built for real locations.</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p lang="th" className="mt-9 max-w-[720px] font-thai thai-wrap text-[17px] md:text-[20px] leading-[1.8] text-foreground/85">
            {brand.about.subcopy}
          </p>
        </Reveal>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="From the founder" />
        <div className="mt-10">
          <PersonProfile
            person={founder}
            lead="งานของเราเริ่มจากการเข้าใจคนและพื้นที่จริง ก่อนวางภาษาภาพและพาทีมลงสู่หน้างานอย่างมีวินัย"
          />
        </div>
      </div>
    </section>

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

    <section className="bg-surface px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">
        <SectionLabel label="Point of view" />
        <div>
          <Reveal emphasis="lead">
            <h2 className="h-display-md">{pointOfView}</h2>
          </Reveal>
          <ul className="mt-12 border-t border-foreground/15">
            {principles.map((line) => (
              <li key={line} className="py-5 border-b border-foreground/15 font-body text-[18px] md:text-[21px]">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="px-6 md:px-10 border-t border-foreground/15">
      <div className="max-w-[1280px] mx-auto py-16 md:py-24">
        <SectionLabel label="Across the record" />
        <Reveal emphasis="lead">
          <h2 className="mt-8 h-display-md max-w-[22ch]">Different terrain. The same discipline.</h2>
        </Reveal>
        <ul className="mt-12 pt-7 border-t border-foreground/15 flex flex-wrap gap-x-8 gap-y-3">
          {fields.map((field) => (
            <li key={field} className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              {field}
            </li>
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
    </section>
  </div>
);

export default About;
