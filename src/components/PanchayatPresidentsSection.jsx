import kumblanghiPresidentVideo from "../assets/photos/kumblanghi_panchayath_president.mp4";
import panchayatPresident1Video from "../assets/photos/pachyath _president_1.mp4";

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
      className="py-24 bg-gray-50/60 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Voices of Panchayat Presidents
          </h2>
          <div className="w-20 h-1.5 bg-green-600 mx-auto rounded-full" />
        </div>

        {/* 2-Video Grid */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {presidentVideos.map((video, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              data-aos-duration="800"
              className="rounded-[2rem] overflow-hidden shadow-xl bg-gray-900 border border-gray-100 aspect-video"
            >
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default PanchayatPresidentsSection;
