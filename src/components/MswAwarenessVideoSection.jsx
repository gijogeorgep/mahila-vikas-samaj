import mswStudentsVideo from "../assets/photos/msw stduents_video.mp4";

const MswAwarenessVideoSection = () => {
  return (
    <section
      id="msw-awareness-video"
      className="py-24 bg-white relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="rounded-[2rem] overflow-hidden shadow-xl bg-gray-900 border border-gray-100 aspect-video"
        >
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

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-duration="800"
          className="mt-6 text-center text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto"
        >
          An awareness video by Bharata Mata College MSW students on the women
          group enterprise scheme, and how Mahila Vikas Samaj helps women&apos;s
          groups benefit from it.
        </p>
      </div>
    </section>
  );
};

export default MswAwarenessVideoSection;
