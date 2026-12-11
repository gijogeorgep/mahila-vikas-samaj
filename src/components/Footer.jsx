import { MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { FadeUp } from "./MotionPrimitives";

const Footer = () => {
  return (
    <footer className="bg-[#14201a] text-[#c8d0ca] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          {/* About */}
          <FadeUp className="md:col-span-4">
            <h3 className="font-serif-editorial text-2xl font-medium text-[#fafaf7] mb-4">
              Mahila Vikas Samaj
            </h3>
            <p className="text-sm leading-[1.8] text-[#b4bfb7] mb-7 max-w-sm">
              Empowering women through grassroots entrepreneurship, skill
              development and community-driven initiatives across Kerala.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1CqiAa4CY2/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 bg-white/5 flex items-center justify-center hover:bg-white/15 transition-colors"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                  className="w-4 h-4 invert opacity-80"
                />
              </a>
              <a
                href="https://www.instagram.com/mahilavikassamaj?igsh=MXExazhlbXM0Y2hzdw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 bg-white/5 flex items-center justify-center hover:bg-white/15 transition-colors"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                  alt="Instagram"
                  className="w-4 h-4 invert opacity-80"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/mahila-vikas-samaj/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 bg-white/5 flex items-center justify-center hover:bg-white/15 transition-colors"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                  alt="LinkedIn"
                  className="w-4 h-4 invert opacity-80"
                />
              </a>
              <a
                href="https://wa.me/9567866487?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20Mahila%20Vikas%20Samaj%20and%20its%20initiatives."
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 bg-white/5 flex items-center justify-center hover:bg-white/15 transition-colors"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                  alt="WhatsApp"
                  className="w-4 h-4 invert opacity-80"
                />
              </a>
            </div>
          </FadeUp>

          {/* Quick Links */}
          <FadeUp delay={0.06} className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#fafaf7] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#b4bfb7]">
              <li>
                <Link to="/" className="hover:text-[#fafaf7] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-[#fafaf7] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#programs" className="hover:text-[#fafaf7] transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/#impact" className="hover:text-[#fafaf7] transition-colors">
                  Impact
                </Link>
              </li>
              <li>
                <Link to="/#gallery" className="hover:text-[#fafaf7] transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </FadeUp>

          {/* Programs */}
          <FadeUp delay={0.1} className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#fafaf7] mb-5">
              Our Work
            </h4>
            <ul className="space-y-2.5 text-sm text-[#b4bfb7]">
              <li className="hover:text-[#fafaf7] transition-colors">
                Women Entrepreneurship
              </li>
              <li className="hover:text-[#fafaf7] transition-colors">
                Skill Development
              </li>
              <li className="hover:text-[#fafaf7] transition-colors">
                Micro Enterprises
              </li>
              <li className="hover:text-[#fafaf7] transition-colors">
                SHG Support
              </li>
              <li className="hover:text-[#fafaf7] transition-colors">
                Community Livelihoods
              </li>
            </ul>
          </FadeUp>

          {/* Contact */}
          <FadeUp delay={0.14} className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#fafaf7] mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3.5 text-sm text-[#b4bfb7]">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} strokeWidth={1.75} className="shrink-0 mt-0.5 text-[#9ec0ab]" />
                <span>
                  Bld No 21/396 D near Mission School, Thripunithara, Ernakulam,
                  Kerala
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} strokeWidth={1.75} className="shrink-0 text-[#9ec0ab]" />
                <a
                  href="mailto:mahilavikassamaj@gmail.com"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  mahilavikassamaj@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} strokeWidth={1.75} className="shrink-0 text-[#9ec0ab]" />
                <a
                  href="tel:+919567866487"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  +91 9567866487
                </a>
              </li>
            </ul>
          </FadeUp>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 text-xs tracking-[0.04em] text-[#8f9d94] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} Mahila Vikas Samaj. All rights reserved.
          </span>
          <span>Empowering Women • Transforming Communities</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
