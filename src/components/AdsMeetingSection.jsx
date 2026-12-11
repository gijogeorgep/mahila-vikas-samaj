import React from "react";
import {
  Users,
  Building2,
  Target,
  HeartHandshake,
  Lightbulb,
} from "lucide-react";
import EditorialPhotoShowcase from "./EditorialPhotoShowcase";

import ads1 from "../assets/ads_meeting/ads_meeting1.jpeg";
import ads2 from "../assets/ads_meeting/ads_meeting2.jpeg";
import ads3 from "../assets/ads_meeting/ads_meeting3.jpeg";
import ads4 from "../assets/ads_meeting/ads_meeting4.jpeg";

const images = [ads1, ads2, ads3, ads4];

const adsHighlights = [
  {
    icon: Building2,
    title: "Panchayat Facilitation",
    desc: "Facilitated by Mr. Nasar Edayar, Chairperson of the Welfare Standing Committee, Kadungallur Grama Panchayat.",
  },
  {
    icon: Target,
    title: "Livelihood & Entrepreneurship",
    desc: "Mahila Vikas Samaj team presented women-focused initiatives and sustainable livelihood interventions.",
  },
  {
    icon: HeartHandshake,
    title: "Panchayat Level Support",
    desc: "Highlighting key opportunities and government schemes to empower eligible women in the community.",
  },
  {
    icon: Lightbulb,
    title: "Interactive ADS Discussion",
    desc: "Engaged ADS members to identify local community needs, potential beneficiaries, and growth opportunities.",
  },
];

const AdsMeetingSection = () => {
  return (
    <EditorialPhotoShowcase
      id="ads-initiative"
      band="muted"
      eyebrow="Area Development Society (ADS) Partnership"
      eyebrowIcon={Users}
      title="ADS Meeting & Women’s"
      titleItalic="Livelihood Initiative"
      location="Edayar North Anganwadi • Kadungallur Grama Panchayat"
      overviewLabel="Program Overview"
      overviewContent={
        <>
          An interactive community programme was conducted at{" "}
          <strong className="text-[#1f2421]">Edayar North Anganwadi</strong> in
          connection with an{" "}
          <strong className="text-[#1f2421]">
            Area Development Society (ADS) meeting
          </strong>
          . Respected{" "}
          <strong className="text-[#1f2421]">Mr. Nasar Edayar</strong>,
          Chairperson of the Welfare Standing Committee, Kadungallur Grama
          Panchayat, facilitated the interaction.
        </>
      }
      highlights={adsHighlights}
      bannerTitle="Community Empowerment Objective"
      bannerIcon={Users}
      bannerContent="The Mahila Vikas Samaj team presented women-focused livelihood and entrepreneurship programs. The session concluded with an active interactive discussion with ADS members to pinpoint community needs and deliver targeted Panchayat-level support to eligible beneficiaries."
      images={images}
      eventLabel="ADS Event"
    />
  );
};

export default AdsMeetingSection;
