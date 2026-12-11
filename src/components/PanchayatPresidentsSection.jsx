import kumblanghiPresidentVideo from "../assets/photos/kumblanghi_panchayath_president.mp4";
import panchayatPresident1Video from "../assets/photos/pachyath _president_1.mp4";
import { MaskedReveal, FadeUp, EditorialRule } from "./MotionPrimitives";

const presidentVideos = [
  {
    src: kumblanghiPresidentVideo,
    label: "Kumbalangi Panchayat President",
  },
  {
    src: panchayatPresident1Video,
    label: "Panchayat President",
  },
];

const PanchayatPresidentsSection = () => {
  return (
    <section
      id="voices-of-panchayat-presidents"
      className="py-14 md:py-24 bg-[#f2f1ec] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <FadeUp>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium block mb-4">
              Local Leadership
            </span>
          </FadeUp>
          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
          >
            Voices of Panchayat Presidents
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] mt-8" />
        </div>

        {/* 2-Video Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {presidentVideos.map((video, index) => (
            <FadeUp key={index} delay={index * 0.1}>
              <div className="rounded-sm overflow-hidden bg-[#141a17] border border-[#dedcd3] aspect-video">
                <video
                  controls
                  preload="metadata"
                  aria-label={video.label}
                  className="w-full h-full object-cover"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="mt-3 pt-3 border-t border-[#dedcd3] font-serif-editorial text-base text-[#1f2421]">
                {video.label}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PanchayatPresidentsSection;
