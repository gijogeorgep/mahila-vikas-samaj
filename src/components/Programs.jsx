import React from "react";
import {
  Briefcase,
  BookOpen,
  Users,
  TrendingUp,
  Coins,
  UserPlus,
} from "lucide-react";
import { MaskedReveal, FadeUp, EditorialRule } from "./MotionPrimitives";

const programs = [
  {
    title: "Women Entrepreneurship",
    desc: "Supporting women to start and sustain small businesses through training, mentorship, and access to resources.",
    icon: Briefcase,
  },
  {
    title: "Skill Development",
    desc: "Providing vocational and technical skills to improve employability and income generation.",
    icon: BookOpen,
  },
  {
    title: "Self Help Groups",
    desc: "Strengthening women-led SHGs to promote savings, financial inclusion, and collective growth.",
    icon: Users,
  },
  {
    title: "Livelihood Support",
    desc: "Enabling sustainable livelihoods through local enterprises and community-based initiatives.",
    icon: TrendingUp,
  },
  {
    title: "Financial Literacy",
    desc: "Educating women on savings, credit management, and government welfare schemes.",
    icon: Coins,
  },
  {
    title: "Leadership Development",
    desc: "Building confidence and leadership skills for active participation in governance and society.",
    icon: UserPlus,
  },
];

const Programs = () => {
  return (
    <section className="w-full bg-[#f2f1ec] border-t border-[#dedcd3] py-14 md:py-24 overflow-hidden text-[#1f2421]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <FadeUp>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium block mb-4">
              Our Initiatives
            </span>
          </FadeUp>
          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-4xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15] mb-5"
          >
            Empowering Women at the Grassroots
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] my-6" />
          <FadeUp delay={0.1}>
            <p className="text-[#3a423d] text-base md:text-lg leading-[1.8]">
              Our initiatives focus on creating sustainable opportunities for women
              through education, entrepreneurship, and community support.
            </p>
          </FadeUp>
        </div>

        {/* Hairline Editorial Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#dedcd3]">
          {programs.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeUp
                key={index}
                delay={index * 0.05}
                className="group border-r border-b border-[#dedcd3] p-8 md:p-10 bg-[#f2f1ec] hover:bg-[#fafaf7] transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <Icon
                    size={22}
                    strokeWidth={1.6}
                    className="text-[#1b4332]"
                  />
                  <span className="font-serif-editorial text-sm text-[#535c56]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl font-medium text-[#1f2421] mb-3 group-hover:text-[#1b4332] transition-colors">
                  {item.title}
                </h3>

                <p className="text-[#535c56] leading-relaxed text-[15px] md:text-base">
                  {item.desc}
                </p>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Programs;
