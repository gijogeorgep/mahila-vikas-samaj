import mswStudentsVideo from "../assets/photos/msw stduents_video.mp4";
import { FadeUp, EditorialRule } from "./MotionPrimitives";

const MswAwarenessVideoSection = () => {
  return (
    <section
      id="msw-awareness-video"
      className="py-14 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Video Player */}
          <FadeUp className="lg:col-span-7">
            <div className="rounded-sm overflow-hidden bg-[#141a17] border border-[#dedcd3] aspect-video">
              <video
                controls
                preload="metadata"
                aria-label="An awareness video by Bharata Mata College MSW students on the women group enterprise scheme, and how Mahila Vikas Samaj helps women's groups benefit from it."
                className="w-full h-full object-cover"
              >
                <source src={mswStudentsVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </FadeUp>

          {/* Side Caption Block (No Separate Heading Section) */}
          <div className="lg:col-span-5">
            <EditorialRule className="bg-[#dedcd3] mb-6" delay={0.08} />
            <FadeUp delay={0.12}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#2d6a4f] font-medium mb-4">
                Bharata Mata College • MSW
              </p>
              <p className="border-l-2 border-[#1b4332] pl-5 text-[#1f2421] text-lg md:text-[21px] leading-[1.65] font-normal">
                An awareness video by Bharata Mata College MSW students on the
                women group enterprise scheme, and how Mahila Vikas Samaj helps
                women&apos;s groups benefit from it.
              </p>
            </FadeUp>
            <EditorialRule className="bg-[#dedcd3] mt-6" delay={0.18} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MswAwarenessVideoSection;
