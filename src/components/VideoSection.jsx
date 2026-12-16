import React from "react";
import { MaskedReveal, FadeUp, EditorialRule } from "./MotionPrimitives";

const videos = [
  {
    title: "Empowering Rural Communities",
    src: "/video1.mp4",
    poster: "/video1_poster.png",
    description:
      "Witness the impact of our grassroots initiatives in rural Kerala.",
    type: "video/mp4",
  },
  {
    title: "Women Entrepreneurship in Action",
    src: "/video2.mp4",
    poster: "/video2_poster.png",
    description:
      "How Mahila Vikas Samaj is transforming lives through local enterprises.",
    type: "video/mp4",
  },
  {
    title: "Our Flagship Internship Programme",
    src: "/video_internship.MOV",
    poster: null,
    description:
      "See our interns in action — bridging the gap between Panchayat schemes and rural women entrepreneurs.",
    type: "video/quicktime",
  },
];

const VideoSection = () => {
  return (
    <section className="py-14 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3] relative overflow-hidden text-[#1f2421]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <FadeUp>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium block mb-4">
              Impact Stories
            </span>
          </FadeUp>
          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-4xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15] mb-5"
          >
            Our Impact in Motion
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] my-6" />
          <FadeUp delay={0.1}>
            <p className="text-[#3a423d] text-base md:text-lg leading-[1.8]">
              See firsthand how our programs are making a difference in the lives
              of women across the region.
            </p>
          </FadeUp>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((video, index) => (
            <FadeUp key={index} delay={index * 0.08} className="group flex flex-col">
              <div className="relative aspect-video rounded-sm overflow-hidden bg-[#141a17] border border-[#dedcd3]">
                <video
                  controls
                  className="w-full h-full object-cover"
                  poster={video.poster || undefined}
                  preload="metadata"
                >
                  <source src={video.src} type={video.type} />
                  {video.type === "video/quicktime" && (
                    <source src={video.src} type="video/mp4" />
                  )}
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className="mt-5 pt-4 border-t border-[#dedcd3]">
                <span className="text-[11px] font-medium text-[#2d6a4f] tracking-[0.14em] uppercase block mb-2">
                  Film 0{index + 1}
                </span>
                <h3 className="font-serif-editorial text-xl font-medium mb-2 text-[#1f2421] group-hover:text-[#1b4332] transition-colors">
                  {video.title}
                </h3>
                <p className="text-[#535c56] leading-relaxed text-[15px]">
                  {video.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
