import React from "react";
import { MapPin } from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  CurtainImage,
} from "./MotionPrimitives";

import tribe1 from "../assets/tribe/tribe1.jpeg";
import tribe2 from "../assets/tribe/tribe2.jpeg";

const TribeAwarenessSection = () => {
  return (
    <section
      className="py-14 md:py-24 bg-[#1b4332] text-[#fafaf7] relative overflow-hidden scroll-mt-20"
      id="tribal-outreach"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <FadeUp>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#b7cfc0] font-medium">
                Tribal Outreach
              </span>
            </FadeUp>

            <MaskedReveal
              as="h3"
              className="font-serif-editorial text-3xl md:text-4xl font-medium tracking-[-0.015em] leading-[1.2] text-[#fafaf7]"
            >
              Awareness Session on Panchayat Schemes
            </MaskedReveal>

            <EditorialRule className="bg-white/20" />

            <FadeUp delay={0.1}>
              <p className="text-lg md:text-xl text-[#dce6df] font-normal leading-relaxed">
                Awareness session on Panchayat schemes for tribal NHGs at
                Mullankolli Grama Panchayat, Wayanad District.
              </p>
            </FadeUp>

            <FadeUp delay={0.16}>
              <div className="flex items-center gap-2 text-[#b7cfc0] text-xs uppercase tracking-[0.14em] font-medium pt-2">
                <MapPin size={15} strokeWidth={1.75} className="shrink-0" />
                <span>Mullankolli Panchayat, Wayanad</span>
              </div>
            </FadeUp>
          </div>

          {/* Right Documentary Photos */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            <figure className="group">
              <CurtainImage
                src={tribe1}
                alt="Tribal NHG Awareness Session Mullankolli 1"
                aspectClass="aspect-[4/3]"
                className="rounded-sm border border-white/15 bg-[#143326]"
              />
              <figcaption className="mt-3 text-[11px] font-medium text-[#b7cfc0] tracking-[0.14em] uppercase">
                Mullankolli Session • 01
              </figcaption>
            </figure>

            <figure className="group sm:translate-y-6">
              <CurtainImage
                src={tribe2}
                alt="Tribal NHG Awareness Session Mullankolli 2"
                delay={0.12}
                aspectClass="aspect-[4/3]"
                className="rounded-sm border border-white/15 bg-[#143326]"
              />
              <figcaption className="mt-3 text-[11px] font-medium text-[#b7cfc0] tracking-[0.14em] uppercase">
                Mullankolli Session • 02
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TribeAwarenessSection;
