import React from "react";
import {
  Building2,
  Footprints,
  Compass,
  Users,
  GraduationCap,
} from "lucide-react";
import EditorialPhotoShowcase from "./EditorialPhotoShowcase";

import img38 from "../assets/img38.jpeg";
import img39 from "../assets/img39.jpeg";

const images = [img38, img39];

const transectHighlights = [
  {
    icon: Building2,
    title: "Panchayat Governance Interaction",
    desc: "Inaugural and facilitation interaction with Respected Mr. Nasir Choornikkara, President of Choornikkara Grama Panchayat.",
  },
  {
    icon: Footprints,
    title: "Ward No. 20 Transect Walk",
    desc: "Direct community walk through Ward No. 20 (President’s ward) and surrounding areas for empirical field learning.",
  },
  {
    icon: Compass,
    title: "Grassroots Observation",
    desc: "Observing community environment, settlement patterns, local resources, and field realities through direct exposure.",
  },
  {
    icon: GraduationCap,
    title: "Fieldwork & Academic Integration",
    desc: "Part of the Concurrent Fieldwork engagement for Bharata Mata School of Social Work, Thrikkakara.",
  },
];

const TransectWalkSection = () => {
  return (
    <EditorialPhotoShowcase
      id="transect-walk"
      band="muted"
      eyebrow="Community-Oriented Field Engagement"
      eyebrowIcon={Footprints}
      title="Panchayat Leadership Interaction &"
      titleItalic="Community Transect Walk"
      location="Choornikkara Grama Panchayat • Ward No. 20"
      overviewLabel="Field Experience Summary"
      overviewContent={
        <>
          As part of the Concurrent Fieldwork engagement of{" "}
          <strong className="text-[#1f2421]">
            Bharata Mata School of Social Work, Thrikkakara
          </strong>
          , students visited{" "}
          <strong className="text-[#1f2421]">
            Choornikkara Grama Panchayat
          </strong>
          . The programme featured an interaction with{" "}
          <strong className="text-[#1f2421]">
            Respected Mr. Nasir Choornikkara
          </strong>
          , President of Choornikkara Grama Panchayat, followed by a guided
          transect walk.
        </>
      }
      highlights={transectHighlights}
      bannerTitle="Direct Grassroots Exposure"
      bannerIcon={Users}
      bannerContent="The transect walk through Ward No. 20 allowed students to observe local resources, settlement patterns, and grassroots realities, bridging classroom social work education with firsthand community observation."
      images={images}
      eventLabel="Choornikkara Walk"
    />
  );
};

export default TransectWalkSection;
