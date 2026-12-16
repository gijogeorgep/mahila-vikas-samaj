import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Users,
  Briefcase,
  GraduationCap,
  Heart,
  Play,
  Coffee,
} from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  CurtainImage,
} from "../components/MotionPrimitives";

const roleItems = [
  {
    title: "Mobilization",
    desc: "Identifying and mobilizing eligible rural women and forming Self-Help Groups (SHGs).",
    icon: Users,
  },
  {
    title: "Awareness",
    desc: "Creating awareness about Panchayat schemes, subsidies, and financial linkages.",
    icon: Globe,
  },
  {
    title: "Planning",
    desc: "Assisting in project proposal preparation, especially for café/cafeteria enterprises.",
    icon: Briefcase,
  },
  {
    title: "Documentation",
    desc: "Handling end-to-end documentation, application, and follow-ups with local authorities.",
    icon: CheckCircle2,
  },
  {
    title: "Training",
    desc: "Providing structured training, skill development, and capacity-building support.",
    icon: GraduationCap,
  },
  {
    title: "Mentorship",
    desc: "Continuous monitoring, guidance, and mentorship for up to three years.",
    icon: Heart,
  },
];

const cafeReasons = [
  {
    title: "Locally Adaptable",
    desc: "Easy to manage with locally available resources and skills.",
  },
  {
    title: "Women-Led SHGs",
    desc: "Ideally suited for group management by Self-Help Groups.",
  },
  {
    title: "Consistent Income",
    desc: "Capable of generating steady, daily income for the participants.",
  },
];

const opportunityItems = [
  "Community mobilization & SHG formation",
  "Grassroots field visits & interaction",
  "Awareness on Panchayat schemes",
  "Assisting in enterprise planning",
  "Real-time policy implementation study",
  "Exposure to grassroots governance",
];

const Internship = () => {
  return (
    <div className="bg-[#fafaf7] text-[#1f2421] leading-relaxed overflow-hidden">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-[#fafaf7] border-b border-[#dedcd3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <FadeUp>
              <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium mb-5">
                Flagship Programme
              </span>
            </FadeUp>

            <MaskedReveal
              as="h1"
              className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1b4332] leading-[1.08] tracking-[-0.025em]"
            >
              Women Enterprise
            </MaskedReveal>
            <MaskedReveal
              as="h1"
              delay={0.08}
              className="text-4xl sm:text-5xl md:text-6xl font-normal text-[#1f2421] leading-[1.08] tracking-[-0.025em] mb-6"
            >
              Support Initiative
            </MaskedReveal>

            <EditorialRule className="bg-[#dedcd3] my-6" />

            <FadeUp delay={0.12}>
              <p className="text-base md:text-xl text-[#3a423d] leading-[1.75] max-w-2xl mb-9">
                Empowering rural women entrepreneurs by bridging the gap between
                local government schemes and grassroots beneficiaries.
              </p>
            </FadeUp>

            <FadeUp delay={0.18}>
              <a
                href="https://forms.gle/Ft3XLFztBZGoXvKc8"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#1b4332] hover:bg-[#143326] text-[#fafaf7] px-7 py-3.5 rounded-sm text-sm font-medium tracking-[0.02em] transition-colors duration-200"
              >
                <span>Apply for Internship</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* About the Programme */}
      <section className="py-14 md:py-24 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <FadeUp>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium block mb-3">
                  Overview
                </span>
                <h2 className="text-3xl md:text-4xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]">
                  About the Programme
                </h2>
              </FadeUp>

              <EditorialRule className="bg-[#dedcd3]" />

              <FadeUp delay={0.08} className="space-y-5 text-[#3a423d] text-base md:text-[17px] leading-[1.8]">
                <p>
                  Mahila Vikas Samaj is implementing a flagship initiative aimed
                  at empowering rural women entrepreneurs. We focus on bridging
                  the gap between local government schemes and grassroots
                  beneficiaries.
                </p>
                <p>
                  Under this programme, eligible women from rural areas (with an
                  annual household income below{" "}
                  <strong className="text-[#1f2421] font-semibold">
                    ₹5 lakh
                  </strong>
                  ) can access up to{" "}
                  <strong className="text-[#1f2421] font-semibold">
                    75% financial subsidy
                  </strong>{" "}
                  provided by the Panchayat to start or strengthen their
                  micro-enterprises.
                </p>
              </FadeUp>

              <FadeUp
                delay={0.14}
                className="border-l-2 border-[#1b4332] bg-[#f2f1ec] p-6 rounded-sm"
              >
                <Coffee
                  size={18}
                  strokeWidth={1.75}
                  className="text-[#1b4332] mb-3"
                />
                <p className="text-[#1f2421] text-base md:text-[17px] leading-relaxed font-medium">
                  &ldquo;A key focus is supporting women in establishing
                  small-scale enterprises such as cafeterias, cafés, and coffee
                  shops, creating sustainable and locally viable livelihood
                  opportunities.&rdquo;
                </p>
              </FadeUp>
            </div>

            {/* Right Documentary Photo Grid + 75% Stat */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-4 sm:space-y-5">
                <div className="group">
                  <CurtainImage
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600"
                    alt="Women Empowerment"
                    aspectClass="aspect-[4/3]"
                    className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]"
                  />
                </div>
                <FadeUp
                  delay={0.12}
                  className="bg-[#1b4332] text-[#fafaf7] rounded-sm p-6 sm:p-8 flex flex-col justify-end min-h-[200px] sm:min-h-[240px]"
                >
                  <span className="text-4xl sm:text-5xl font-semibold tracking-[-0.02em] mb-2">
                    75%
                  </span>
                  <p className="text-sm sm:text-base text-[#dce6df] leading-snug">
                    Financial subsidy for <br /> micro-enterprises
                  </p>
                </FadeUp>
              </div>

              <div className="space-y-4 sm:space-y-5 pt-6 sm:pt-10">
                <figure className="group relative">
                  <CurtainImage
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600"
                    alt="Small Cafe"
                    delay={0.08}
                    aspectClass="aspect-[3/4]"
                    className="rounded-sm border border-[#dedcd3] bg-[#141a17]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-5 pointer-events-none">
                    <p className="text-[#fafaf7] text-sm font-medium tracking-[0.02em]">
                      Local Enterprises
                    </p>
                  </div>
                </figure>
                <div className="group">
                  <CurtainImage
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600"
                    alt="Coffee Shop"
                    delay={0.14}
                    aspectClass="aspect-[4/3]"
                    className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Highlight Section */}
      <section className="py-14 md:py-24 bg-[#f2f1ec] border-t border-[#dedcd3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <FadeUp className="lg:col-span-7">
              <div className="rounded-sm overflow-hidden bg-[#141a17] border border-[#dedcd3] aspect-video">
                <video
                  controls
                  className="w-full h-full object-cover"
                  preload="metadata"
                >
                  <source
                    src="/video_internship.MOV#t=0.1"
                    type="video/quicktime"
                  />
                  <source src="/video_internship.MOV#t=0.1" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </FadeUp>

            <div className="lg:col-span-5">
              <EditorialRule className="bg-[#dedcd3] mb-6" />
              <FadeUp delay={0.08} className="space-y-5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium block">
                  Programme Highlight
                </span>
                <h2 className="text-3xl md:text-4xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]">
                  Our Flagship Internship in Action
                </h2>
                <p className="text-[#3a423d] text-base md:text-[17px] leading-[1.8]">
                  Watch how our interns engage with the community and help
                  realize the dream of women-led enterprises at the grassroots
                  level.
                </p>
                <div className="inline-flex items-center gap-3 text-[#1b4332] font-medium text-sm pt-2">
                  <span className="w-9 h-9 rounded-sm border border-[#1b4332] flex items-center justify-center">
                    <Play size={14} fill="currentColor" />
                  </span>
                  <span>Experience the Impact</span>
                </div>
              </FadeUp>
              <EditorialRule className="bg-[#dedcd3] mt-6" delay={0.14} />
            </div>
          </div>
        </div>
      </section>

      {/* Our Vital Role */}
      <section className="py-14 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12 md:mb-16">
            <FadeUp>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium block mb-3">
                Responsibilities
              </span>
            </FadeUp>
            <MaskedReveal
              as="h2"
              className="text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
            >
              Our Vital Role
            </MaskedReveal>
            <EditorialRule className="bg-[#dedcd3] my-6" />
            <FadeUp delay={0.1}>
              <p className="text-base md:text-lg text-[#3a423d] leading-[1.8]">
                Mahila Vikas Samaj acts as a crucial bridge between
                Panchayat-level policies and the community, ensuring every
                eligible woman gets the support she deserves.
              </p>
            </FadeUp>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#dedcd3]">
            {roleItems.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <FadeUp
                  key={idx}
                  delay={idx * 0.05}
                  className="border-r border-b border-[#dedcd3] p-8 bg-[#fafaf7] hover:bg-[#f2f1ec]/65 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <Icon
                      size={20}
                      strokeWidth={1.75}
                      className="text-[#1b4332]"
                    />
                    <span className="text-xs font-medium text-[#535c56] tracking-[0.12em]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-medium text-[#1f2421] mb-2.5">
                    {skill.title}
                  </h3>
                  <p className="text-[#535c56] text-[15px] leading-relaxed">
                    {skill.desc}
                  </p>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Focus: Why Cafeterias & Cafés */}
      <section className="py-14 md:py-24 bg-[#f2f1ec] border-t border-[#dedcd3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <FadeUp>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium block mb-3">
                  Enterprise Model
                </span>
                <h2 className="text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15] mb-8">
                  Why Cafeterias &amp;{" "}
                  <span className="font-normal text-[#1f2421]">Cafés?</span>
                </h2>
              </FadeUp>

              <div className="divide-y divide-[#dedcd3] border-y border-[#dedcd3]">
                {cafeReasons.map((item, i) => (
                  <FadeUp
                    key={i}
                    delay={i * 0.06}
                    className="flex items-start gap-4 py-6"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.75}
                      className="text-[#2d6a4f] shrink-0 mt-1"
                    />
                    <div>
                      <h4 className="text-lg font-medium text-[#1f2421] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[#535c56] text-[15px] md:text-base leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 group">
              <CurtainImage
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
                alt="Cafe Culture"
                aspectClass="aspect-[4/3]"
                className="rounded-sm border border-[#dedcd3] bg-[#fafaf7]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Internship Opportunity & CTA */}
      <section className="py-14 md:py-24 bg-[#1b4332] text-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <FadeUp>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#b7cfc0] font-medium block mb-4">
                Hands-On Field Experience
              </span>
            </FadeUp>
            <MaskedReveal
              as="h2"
              className="text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.15]"
            >
              Internship Opportunity
            </MaskedReveal>
            <EditorialRule className="bg-white/20 my-6" />
            <FadeUp delay={0.1}>
              <p className="text-[#dce6df] text-base md:text-lg leading-[1.8]">
                Get hands-on experience in community mobilization, field visits,
                and understanding real-time policy implementation at the local
                level. Join our field-based flagship initiative and make a real
                impact.
              </p>
            </FadeUp>
          </div>

          <div className="grid md:grid-cols-2 border-t border-l border-white/15 mb-14">
            {opportunityItems.map((item, idx) => (
              <FadeUp
                key={idx}
                delay={idx * 0.05}
                className="flex items-center gap-4 border-r border-b border-white/15 p-6 bg-white/[0.02] hover:bg-white/[0.06] transition-colors"
              >
                <CheckCircle2
                  size={17}
                  strokeWidth={1.75}
                  className="text-[#b7cfc0] shrink-0"
                />
                <span className="text-base md:text-[17px] font-normal text-[#fafaf7]">
                  {item}
                </span>
              </FadeUp>
            ))}
          </div>

          {/* CTA Panel */}
          <FadeUp
            delay={0.12}
            className="bg-[#fafaf7] text-[#1f2421] p-8 sm:p-12 md:p-14 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="max-w-xl">
              <h3 className="text-2xl md:text-3xl font-medium text-[#1b4332] mb-3 tracking-[-0.015em]">
                Ready to contribute?
              </h3>
              <p className="text-[#535c56] text-base md:text-lg leading-relaxed">
                Be a part of this impactful initiative and contribute to
                empowering rural women through sustainable enterprises.
              </p>
            </div>

            <a
              href="https://forms.gle/Ft3XLFztBZGoXvKc8"
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 inline-flex items-center gap-3 bg-[#1b4332] hover:bg-[#143326] text-[#fafaf7] px-8 py-4 rounded-sm text-sm font-medium tracking-[0.03em] transition-colors"
            >
              <span>Apply Now</span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </FadeUp>
        </div>
      </section>
    </div>
  );
};

export default Internship;
