import React from "react";
import { Check, ArrowRight } from "lucide-react";
import img22 from "../assets/img22.jpeg";
import newscutting from "../assets/newscuttings.jpeg";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  CurtainImage,
} from "./MotionPrimitives";

const facilitationSteps = [
  {
    num: "01",
    title: "Finding the Right Women",
    desc: "We facilitate outreach in the community, with our field teams and MSW student volunteers, and identify interested, eligible group members.",
  },
  {
    num: "02",
    title: "Building Understanding",
    desc: "We facilitate local-language orientation sessions that explain the scheme, eligibility and enterprise options in simple terms.",
  },
  {
    num: "03",
    title: "Proposals Ready for Approval",
    desc: "We prepare complete Detailed Project Reports with costing, market analysis and income projections, and submit them through the Implementing Officer.",
  },
  {
    num: "04",
    title: "Access to Finance",
    desc: "We facilitate bank loan applications, documentation and repayment planning, and follow up until the process is complete.",
  },
  {
    num: "05",
    title: "Set Up and Launch",
    desc: "We stay with each group until the enterprise is set up and open for business.",
  },
  {
    num: "06",
    title: "Three Years of Monitoring",
    desc: "We follow each enterprise for three years after launch, checking its progress, supporting the group through challenges, and reporting to the Implementing Officer so the Panchayat's investment keeps delivering results.",
  },
];

const missionItems = [
  "Promote grassroots women entrepreneurship across Kerala",
  "Provide practical skill development and enterprise training",
  "Support women in accessing subsidies, schemes, and resources",
  "Encourage collective and community-led enterprises",
  "Enable women to become economically self-reliant leaders",
];

const flagshipPillars = [
  "Skill Development & Practical Training",
  "Subsidy & Scheme Linked Business Support",
  "Enterprise Incubation & Handholding",
  "Women-Led Community Enterprises",
];

const impactItems = [
  "Women trained in entrepreneurship and livelihood skills",
  "Village-level micro-units successfully established",
  "Increased and diversified household incomes",
  "Strengthened women-led community networks",
  "Improved financial literacy and digital inclusion",
];

const About = () => {
  return (
    <section className="bg-[#fafaf7] text-[#1f2421] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-24 space-y-16 md:space-y-28">

        {/* Header */}
        <div className="max-w-3xl">
          <FadeUp>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium mb-4">
              Empowering Women. Transforming Communities.
            </p>
          </FadeUp>
          <MaskedReveal as="h2" className="font-serif-editorial text-4xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]">
            Mahila Vikas Samaj
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] mt-8" />
        </div>

        {/* About Us — Editorial Asymmetric Split */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-4">
            <FadeUp>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#535c56] font-medium">
                About Us
              </span>
              <h3 className="font-serif-editorial text-2xl md:text-3xl font-medium text-[#1f2421] mt-3 leading-snug">
                Grassroots commitment across Kerala
              </h3>
            </FadeUp>
          </div>

          <FadeUp delay={0.1} className="md:col-span-8 space-y-6 text-[#3a423d] leading-[1.8] text-base md:text-[17px]">
            <p>
              <span className="font-semibold text-[#1b4332]">
                Mahila Vikas Samaj
              </span>{" "}
              is a grassroots non-profit organization committed to strengthening
              the economic and social position of women across rural and semi-rural
              regions of Kerala. We believe that true empowerment begins when
              women gain control over their livelihoods, decisions, and futures.
            </p>

            <p>
              Our organization was founded with the vision of enabling women to
              move beyond dependency and become confident contributors to their
              families and communities. By focusing on entrepreneurship,
              skill-building, and collective action, we help women unlock their
              potential and turn local resources into sustainable opportunities.
            </p>

            <p>
              Working in close collaboration with Local Self-Governments,
              Panchayats, Kudumbashree networks, and community institutions, we
              ensure that development initiatives are inclusive, locally relevant,
              and long-lasting. Our approach bridges the gap between policy,
              opportunity, and grassroots realities.
            </p>
          </FadeUp>
        </div>

        {/* Our Role: We Facilitate. You Get Results. */}
        <div>
          <EditorialRule className="bg-[#dedcd3] mb-16" />

          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start mb-16">
            <div className="md:col-span-5">
              <FadeUp>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium">
                  Our Role
                </span>
              </FadeUp>
              <MaskedReveal
                as="h3"
                delay={0.08}
                className="font-serif-editorial text-3xl md:text-4xl font-medium text-[#1b4332] mt-3 leading-[1.2] tracking-[-0.015em]"
              >
                We Facilitate. You Get Results.
              </MaskedReveal>
            </div>

            <FadeUp delay={0.12} className="md:col-span-7 space-y-4 text-[#3a423d] leading-[1.8] text-base md:text-[17px]">
              <p>
                Women group enterprises are one of the most powerful tools in a
                Panchayat&apos;s development plan, and one of the hardest to
                carry out. Mahila Vikas Samaj{" "}
                <span className="font-semibold text-[#1b4332]">
                  facilitates the entire process
                </span>
                , from the first meeting with women&apos;s groups to the day
                their enterprise opens, and for three years after. We take on
                the field work, documentation and follow-up, so that enterprise
                funds reach women and become working businesses.
              </p>
              <p className="font-medium text-[#1f2421]">
                Working with the consent and guidance of the Implementing
                Officer, we see each enterprise through to completion.
              </p>
            </FadeUp>
          </div>

          <FadeUp>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#535c56] font-medium mb-8">
              What We Facilitate
            </h4>
          </FadeUp>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#dedcd3] mb-12">
            {facilitationSteps.map((step, i) => (
              <FadeUp
                key={step.num}
                delay={i * 0.05}
                className="border-r border-b border-[#dedcd3] p-7 md:p-8 bg-[#fafaf7] hover:bg-[#f2f1ec]/65 transition-colors duration-300"
              >
                <span className="font-serif-editorial text-2xl text-[#2d6a4f] block mb-4">
                  {step.num}
                </span>
                <h5 className="font-serif-editorial text-lg font-medium text-[#1f2421] mb-3 leading-snug">
                  {step.title}
                </h5>
                <p className="text-[#535c56] leading-relaxed text-sm md:text-[15px]">
                  {step.desc}
                </p>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.15} className="border-l-2 border-[#1b4332] pl-6 py-2 max-w-3xl space-y-2">
            <p className="text-xl text-[#1b4332] font-medium leading-snug">
              We facilitate it, we complete it, and we stay for three years to
              see it succeed.
            </p>
            <p className="text-[#535c56] text-sm md:text-base">
              Every step is carried out with the consent and guidance of the
              Implementing Officer.
            </p>
          </FadeUp>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 pt-4">
          <FadeUp className="border-t-2 border-[#1b4332] pt-8">
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-serif-editorial text-sm text-[#2d6a4f]">01</span>
              <h3 className="font-serif-editorial text-2xl md:text-3xl font-medium text-[#1f2421]">
                Our Vision
              </h3>
            </div>
            <p className="text-[#3a423d] leading-[1.8] text-base md:text-[17px]">
              To build an equitable society where every woman, regardless of
              socio-economic background, has the opportunity, confidence, and
              resources to achieve economic independence and live with dignity.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="border-t-2 border-[#2d6a4f] pt-8">
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-serif-editorial text-sm text-[#2d6a4f]">02</span>
              <h3 className="font-serif-editorial text-2xl md:text-3xl font-medium text-[#1f2421]">
                Our Mission
              </h3>
            </div>
            <ul className="space-y-3.5 text-[#3a423d]">
              {missionItems.map((item, i) => (
                <li key={i} className="flex gap-3.5 items-start">
                  <Check
                    size={16}
                    strokeWidth={2}
                    className="text-[#2d6a4f] shrink-0 mt-1"
                  />
                  <span className="text-[15px] md:text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>

        {/* Media Showcase — Documentary Photo Reveals */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
          <figure className="group">
            <CurtainImage
              src={img22}
              alt="Mahila Vikas Samaj activity"
              aspectClass="aspect-[4/3]"
              className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]"
            />
            <figcaption className="mt-4 pt-3 border-t border-[#dedcd3] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
              <p className="font-serif-editorial text-lg font-medium text-[#1f2421]">
                Community Engagement
              </p>
              <p className="text-[#535c56] text-xs uppercase tracking-[0.12em]">
                Empowering grassroots initiatives
              </p>
            </figcaption>
          </figure>

          <figure className="group">
            <CurtainImage
              src={newscutting}
              alt="News coverage"
              delay={0.12}
              aspectClass="aspect-[4/3]"
              className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec] p-6"
              imgClassName="!object-contain"
            />
            <figcaption className="mt-4 pt-3 border-t border-[#dedcd3] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
              <p className="font-serif-editorial text-lg font-medium text-[#1f2421]">
                Media Coverage
              </p>
              <p className="text-[#535c56] text-xs uppercase tracking-[0.12em]">
                Recognized for our impact
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Flagship Program — Solid Deep Forest Green Editorial Panel */}
        <div className="bg-[#1b4332] text-[#fafaf7] rounded-sm px-8 py-14 md:px-16 md:py-20">
          <FadeUp>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b7cfc0] font-medium mb-4">
              Core Focus
            </p>
          </FadeUp>

          <MaskedReveal
            as="h3"
            className="font-serif-editorial text-3xl md:text-4xl font-medium mb-6 leading-[1.2] max-w-2xl"
          >
            Flagship Program: Grassroots Women Entrepreneurship Initiative
          </MaskedReveal>

          <FadeUp delay={0.1}>
            <p className="text-[#dce6df] max-w-3xl mb-12 text-base md:text-[17px] leading-[1.8]">
              Our flagship initiative focuses on identifying, nurturing, and
              supporting women entrepreneurs at the village level. Through
              structured training, financial access, and continuous mentoring, we
              help women transform ideas into sustainable enterprises.
            </p>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
            {flagshipPillars.map((item, i) => (
              <FadeUp
                key={i}
                delay={0.1 + i * 0.06}
                className="py-6 sm:pr-6 lg:px-5 lg:first:pl-0 border-b border-white/15 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <span className="text-[11px] font-medium text-[#9ec0ab] tracking-[0.16em] block mb-2">
                  0{i + 1}
                </span>
                <h4 className="font-serif-editorial text-lg font-normal text-[#fafaf7] leading-snug">
                  {item}
                </h4>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Impact Summary */}
        <div id="impact" className="scroll-mt-24">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-4">
              <FadeUp>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium">
                  Outcomes
                </span>
                <h3 className="font-serif-editorial text-3xl md:text-4xl font-medium text-[#1b4332] mt-3">
                  Our Impact
                </h3>
              </FadeUp>
            </div>

            <div className="md:col-span-8 divide-y divide-[#dedcd3] border-y border-[#dedcd3]">
              {impactItems.map((item, i) => (
                <FadeUp
                  key={i}
                  delay={i * 0.05}
                  className="flex items-center gap-4 py-5 group"
                >
                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    className="text-[#2d6a4f] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  />
                  <span className="text-[#1f2421] text-base md:text-lg font-normal">
                    {item}
                  </span>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
