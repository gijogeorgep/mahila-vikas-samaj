import React from "react";
import { ChevronRight } from "lucide-react";
import img22 from "../assets/img22.jpeg";
import newscutting from "../assets/newscuttings.jpeg";

const About = () => {
  return (
    <section className="bg-gray-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">

        {/* Header */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6 tracking-tight">
            Mahila Vikas Samaj
          </h2>
          <div
            data-aos="zoom-in"
            data-aos-delay="150"
            className="w-20 h-1 bg-green-600 mx-auto rounded-full mb-6"
          />
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xl text-gray-700 font-medium"
          >
            Empowering Women. Transforming Communities.
          </p>
        </div>

        {/* About Card */}
        <div
          data-aos="fade-up"
          data-aos-duration="850"
          className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-xl shadow-gray-200/50 border border-gray-100 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50 group-hover:bg-green-100 transition-colors duration-700" />

          <h3
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-3xl font-bold text-green-800 mb-8 relative"
          >
            About Us
          </h3>

          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="space-y-6 text-gray-700 leading-relaxed text-lg relative"
          >
            <p>
              <span className="font-bold text-green-700">
                Mahila Vikas Samaj
              </span>{" "}
              is a grassroots non-profit organization committed to strengthening
              the economic and social position of women across rural and semi-rural
              regions of Kerala. We believe that true empowerment begins when
              women gain control over their livelihoods, decisions, and futures.
            </p>

            <p>
              Our organization was founded with the vision of enabling women to
              move beyond dependency and become confident contributors to their
              families and communities. By focusing on entrepreneurship,
              skill-building, and collective action, we help women unlock their
              potential and turn local resources into sustainable opportunities.
            </p>

            <p>
              Working in close collaboration with Local Self-Governments,
              Panchayats, Kudumbashree networks, and community institutions, we
              ensure that development initiatives are inclusive, locally relevant,
              and long-lasting. Our approach bridges the gap between policy,
              opportunity, and grassroots realities.
            </p>
          </div>
        </div>

        {/* Our Role: We Facilitate. You Get Results. */}
        <div
          data-aos="fade-up"
          data-aos-duration="850"
          className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-xl shadow-gray-200/50 border border-gray-100 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-50 rounded-full blur-3xl -ml-36 -mt-36 opacity-60 pointer-events-none" />

          <div className="relative">
            <span
              data-aos="fade-down"
              data-aos-delay="50"
              className="inline-block px-4 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded-full mb-4 uppercase tracking-widest"
            >
              Our Role
            </span>

            <h3
              data-aos="fade-right"
              data-aos-delay="100"
              className="text-3xl md:text-4xl font-bold text-green-800 mb-6"
            >
              We Facilitate. You Get Results.
            </h3>

            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="space-y-4 text-gray-700 leading-relaxed text-lg mb-12"
            >
              <p>
                Women group enterprises are one of the most powerful tools in a
                Panchayat&apos;s development plan, and one of the hardest to
                carry out. Mahila Vikas Samaj{" "}
                <span className="font-bold text-green-700">
                  facilitates the entire process
                </span>
                , from the first meeting with women&apos;s groups to the day
                their enterprise opens, and for three years after. We take on
                the field work, documentation and follow-up, so that enterprise
                funds reach women and become working businesses.
              </p>
              <p className="font-medium text-gray-800">
                Working with the consent and guidance of the Implementing
                Officer, we see each enterprise through to completion.
              </p>
            </div>

            <h4
              data-aos="fade-right"
              data-aos-delay="150"
              className="text-2xl font-bold text-green-800 mb-8"
            >
              What We Facilitate
            </h4>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {[
                {
                  num: "01",
                  title: "Finding the Right Women",
                  desc: "We facilitate outreach in the community, with our field teams and MSW student volunteers, and identify interested, eligible group members.",
                },
                {
                  num: "02",
                  title: "Building Understanding",
                  desc: "We facilitate local-language orientation sessions that explain the scheme, eligibility and enterprise options in simple terms.",
                },
                {
                  num: "03",
                  title: "Proposals Ready for Approval",
                  desc: "We prepare complete Detailed Project Reports with costing, market analysis and income projections, and submit them through the Implementing Officer.",
                },
                {
                  num: "04",
                  title: "Access to Finance",
                  desc: "We facilitate bank loan applications, documentation and repayment planning, and follow up until the process is complete.",
                },
                {
                  num: "05",
                  title: "Set Up and Launch",
                  desc: "We stay with each group until the enterprise is set up and open for business.",
                },
                {
                  num: "06",
                  title: "Three Years of Monitoring",
                  desc: "We follow each enterprise for three years after launch, checking its progress, supporting the group through challenges, and reporting to the Implementing Officer so the Panchayat's investment keeps delivering results.",
                },
              ].map((step, i) => (
                <div
                  key={step.num}
                  data-aos="fade-up"
                  data-aos-delay={100 + i * 60}
                  className="bg-gray-50/80 hover:bg-green-50/70 border border-gray-100 hover:border-green-200 rounded-3xl p-7 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-9 h-9 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {step.num}
                    </span>
                    <h5 className="text-lg font-bold text-green-800 leading-snug">
                      {step.title}
                    </h5>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="bg-green-50/80 border-l-4 border-green-600 rounded-2xl p-6 space-y-2"
            >
              <p className="text-green-900 font-semibold italic text-lg">
                We facilitate it, we complete it, and we stay for three years to
                see it succeed.
              </p>
              <p className="text-green-800 italic text-base">
                Every step is carried out with the consent and guidance of the
                Implementing Officer.
              </p>
            </div>
          </div>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div
            data-aos="fade-right"
            data-aos-duration="800"
            className="bg-white rounded-3xl p-10 shadow-lg shadow-gray-200/50 border-t-4 border-green-600 hover:shadow-2xl transition-shadow duration-500"
          >
            <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm">01</span>
              Our Vision
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              To build an equitable society where every woman, regardless of
              socio-economic background, has the opportunity, confidence, and
              resources to achieve economic independence and live with dignity.
            </p>
          </div>

          <div
            data-aos="fade-left"
            data-aos-duration="800"
            className="bg-white rounded-3xl p-10 shadow-lg shadow-gray-200/50 border-t-4 border-emerald-600 hover:shadow-2xl transition-shadow duration-500"
          >
            <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-sm">02</span>
              Our Mission
            </h3>
            <ul className="space-y-4 text-gray-700">
              {[
                "Promote grassroots women entrepreneurship across Kerala",
                "Provide practical skill development and enterprise training",
                "Support women in accessing subsidies, schemes, and resources",
                "Encourage collective and community-led enterprises",
                "Enable women to become economically self-reliant leaders",
              ].map((item, i) => (
                <li
                  key={i}
                  data-aos="fade-up"
                  data-aos-delay={100 + i * 60}
                  className="flex gap-4 items-start"
                >
                  <span className="bg-green-100 text-green-600 rounded-full p-1 mt-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  </span>
                  <span className="text-gray-600 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Media Showcase */}
        <div className="grid md:grid-cols-2 gap-8">
          <div
            data-aos="fade-right"
            data-aos-duration="850"
            className="group rounded-[2rem] overflow-hidden shadow-2xl bg-white hover:-translate-y-2 transition-transform duration-500"
          >
            <div className="overflow-hidden">
              <img
                src={img22}
                alt="Mahila Vikas Samaj activity"
                data-aos="zoom-in"
                data-aos-duration="900"
                className="w-full h-[400px] object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="p-6 bg-white border-t border-gray-100">
              <p className="text-green-800 font-bold">Community Engagement</p>
              <p className="text-gray-500 text-sm">Empowering grassroots initiatives</p>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-duration="850"
            className="group rounded-[2rem] overflow-hidden shadow-2xl bg-white flex flex-col hover:-translate-y-2 transition-transform duration-500"
          >
            <div className="flex-grow p-8 flex items-center justify-center bg-gray-50 overflow-hidden">
              <img
                src={newscutting}
                alt="News coverage"
                data-aos="zoom-in"
                data-aos-duration="900"
                className="max-w-full max-h-[300px] object-contain transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6 bg-white border-t border-gray-100">
              <p className="text-green-800 font-bold">Media Coverage</p>
              <p className="text-gray-500 text-sm">Recognized for our impact</p>
            </div>
          </div>
        </div>

        {/* Flagship Program */}
        <div
          data-aos="zoom-in-up"
          data-aos-duration="850"
          className="bg-gradient-to-br from-green-800 to-emerald-900 rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl shadow-green-900/20"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -mr-64 -mt-64" />

          <div className="relative z-10">
            <h3
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-3xl md:text-4xl font-bold mb-8 leading-tight max-w-2xl"
            >
              Flagship Program: Grassroots Women Entrepreneurship Initiative
            </h3>

            <p
              data-aos="fade-up"
              data-aos-delay="150"
              className="text-green-100/80 max-w-3xl mb-12 text-lg leading-relaxed"
            >
              Our flagship initiative focuses on identifying, nurturing, and
              supporting women entrepreneurs at the village level. Through
              structured training, financial access, and continuous mentoring, we
              help women transform ideas into sustainable enterprises.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Skill Development & Practical Training",
                "Subsidy & Scheme Linked Business Support",
                "Enterprise Incubation & Handholding",
                "Women-Led Community Enterprises",
              ].map((item, i) => (
                <div
                  key={i}
                  data-aos="fade-up"
                  data-aos-delay={200 + i * 80}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  <h4 className="font-bold text-white/90">{item}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Summary */}
        <div
          id="impact"
          data-aos="fade-up"
          data-aos-duration="800"
          className="bg-white rounded-[2.5rem] p-12 md:p-16 shadow-xl shadow-gray-200/50 border border-gray-100 scroll-mt-20"
        >
          <h3
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-3xl font-bold text-green-800 mb-10"
          >
            Our Impact
          </h3>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "Women trained in entrepreneurship and livelihood skills",
              "Village-level micro-units successfully established",
              "Increased and diversified household incomes",
              "Strengthened women-led community networks",
              "Improved financial literacy and digital inclusion",
            ].map((item, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 70}
                className="flex gap-4 p-4 rounded-2xl hover:bg-green-50 transition-colors"
              >
                <div className="w-6 h-6 bg-green-600 rounded-full flex-shrink-0 flex items-center justify-center mt-1">
                  <ChevronRight size={14} className="text-white" />
                </div>
                <span className="text-gray-700 text-lg font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

