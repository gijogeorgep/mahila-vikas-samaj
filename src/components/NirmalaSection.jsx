import React from "react";
import {
  GraduationCap,
  BookOpen,
  Users,
  Target,
  Compass,
  Award,
} from "lucide-react";
import EditorialPhotoShowcase from "./EditorialPhotoShowcase";

import nirmala1 from "../assets/nirmala/Nirmala1.jpeg";
import nirmala2 from "../assets/nirmala/Nirmala2.jpeg";
import nirmala3 from "../assets/nirmala/Nirmala3.jpeg";

const images = [nirmala1, nirmala2, nirmala3];

const nirmalaHighlights = [
  {
    icon: Target,
    title: "Grassroots Beneficiary Focus",
    desc: "Orienting students on identifying eligible women who could benefit from sustainable livelihood opportunities.",
  },
  {
    icon: Compass,
    title: "Needs & Scheme Interventions",
    desc: "Understanding community needs and exploring suitable interventions through Panchayat support and available schemes.",
  },
  {
    icon: BookOpen,
    title: "Experiential Learning",
    desc: "Strengthening the connection between social work education and practical, real-world community intervention.",
  },
  {
    icon: Users,
    title: "Fieldwork & Empowerment",
    desc: "Encouraging social work students to transform field experiences into meaningful opportunities for women.",
  },
];

const NirmalaSection = () => {
  return (
    <EditorialPhotoShowcase
      id="nirmala-internship"
      band="paper"
      eyebrow="Academic & Community Internship Partnership"
      eyebrowIcon={GraduationCap}
      title="Community-Based Internship &"
      titleItalic="Women’s Livelihood Development"
      location="PG Department of Social Work • Nirmala Arts & Science College, Mulanthuruthy"
      overviewLabel="Institutional Collaboration"
      overviewContent={
        <>
          Mahila Vikas Samaj conducted an interactive community-based internship
          and orientation programme in collaboration with the{" "}
          <strong className="text-[#1f2421]">
            PG Department of Social Work, Nirmala Arts &amp; Science College,
            Mulanthuruthy
          </strong>
          .
        </>
      }
      highlights={nirmalaHighlights}
      bannerTitle="Educational Alignment & Experiential Learning"
      bannerIcon={Award}
      bannerContent="The programme aimed to strengthen the connection between social work education and practical community intervention, aligning with Nirmala Arts & Science College’s emphasis on experiential learning, fieldwork, and active community engagement."
      images={images}
      eventLabel="Nirmala Session"
    />
  );
};

export default NirmalaSection;
