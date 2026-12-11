import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import { Hero } from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import VideoSection from "./components/VideoSection";
import MouSection from "./components/MouSection";
import OrientationSection from "./components/OrientationSection";
import TribeAwarenessSection from "./components/TribeAwarenessSection";
import AdsMeetingSection from "./components/AdsMeetingSection";
import NirmalaSection from "./components/NirmalaSection";
import TransectWalkSection from "./components/TransectWalkSection";
import VijayapuramCampSection from "./components/VijayapuramCampSection";
import PanchayatPresidentsSection from "./components/PanchayatPresidentsSection";
import MswAwarenessVideoSection from "./components/MswAwarenessVideoSection";
import NirmalaFieldworkSection from "./components/NirmalaFieldworkSection";
import ReportSharingSection from "./components/ReportSharingSection";
import BharataMataFieldworkSection from "./components/BharataMataFieldworkSection";
import Internship from "./pages/Internship";
import Donate from "./pages/Donate";
import GalleryPage from "./pages/GalleryPage";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Refresh AOS whenever route or hash changes
    const timer = setTimeout(() => {
      AOS.refresh();
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function Home() {
  return (
    <>
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-20">
        <About />
      </section>

      <section id="programs" className="scroll-mt-20">
        <Programs />
      </section>

      <VideoSection />

      <section id="ads-initiative" className="scroll-mt-20">
        <AdsMeetingSection />
      </section>

      <section id="nirmala-internship" className="scroll-mt-20">
        <NirmalaSection />
      </section>

      <section id="transect-walk" className="scroll-mt-20">
        <TransectWalkSection />
      </section>

      <section id="mou" className="scroll-mt-20">
        <MouSection />
      </section>

      <section id="orientation" className="scroll-mt-20">
        <OrientationSection />
      </section>

      <TribeAwarenessSection />

      <VijayapuramCampSection />

      <PanchayatPresidentsSection />

      <MswAwarenessVideoSection />

      <NirmalaFieldworkSection />

      <ReportSharingSection />

      <BharataMataFieldworkSection />

      <section id="gallery" className="scroll-mt-20">
        <Gallery preview={true} />
      </section>
    </>
  );
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: false,
      offset: 50,
      delay: 50,
    });

    const handleResize = () => {
      AOS.refresh();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Router>
      <ScrollToHash />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
