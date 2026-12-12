import { MapPin, Mail, Phone, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FadeUp } from "./MotionPrimitives";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1CqiAa4CY2/",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mahilavikassamaj?igsh=MXExazhlbXM0Y2hzdw==",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/mahila-vikas-samaj/",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M6.9 8.5v10.6H3.4V8.5h3.5ZM5.1 3.4c1.1 0 1.9.8 1.9 1.8s-.8 1.8-1.9 1.8-1.9-.8-1.9-1.8.8-1.8 1.9-1.8ZM20.6 13v6.1h-3.5v-5.7c0-1.4-.5-2.4-1.8-2.4-1 0-1.6.7-1.8 1.3-.1.2-.1.6-.1.9v5.9H9.9V8.5h3.4v1.5c.5-.7 1.3-1.8 3.2-1.8 2.3 0 4.1 1.5 4.1 4.8Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/9567866487?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20Mahila%20Vikas%20Samaj%20and%20its%20initiatives.",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l5-1.3A9.4 9.4 0 1 0 12 2.5Zm0 17.1c-1.4 0-2.8-.4-4-1.1l-.3-.2-3 .8.8-2.9-.2-.3a7.6 7.6 0 1 1 6.7 3.7Zm4.2-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.7.9-.1.2-.3.2-.5.1a6.2 6.2 0 0 1-1.8-1.1 6.7 6.7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.5l.3-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.2.8 2.3.9 2.4.1.2 1.6 2.5 3.9 3.4.5.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3Z" />
      </svg>
    ),
  },
];

const workItems = [
  "Women Entrepreneurship",
  "Skill Development",
  "Micro Enterprises",
  "SHG Support",
  "Community Livelihoods",
];

const Footer = () => {
  return (
    <footer className="bg-[#14201a] text-[#c8d0ca] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-9 md:py-10">
        {/* Compact Top CTA Strip */}
        <FadeUp className="pb-6 mb-7 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-base sm:text-lg font-medium text-[#fafaf7]">
            Support grassroots women entrepreneurs across Kerala.
          </p>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 bg-[#fafaf7] text-[#14201a] hover:bg-[#eef3ef] px-4 py-2 rounded-sm text-xs font-medium transition-colors"
            >
              <Heart size={13} strokeWidth={1.75} />
              Donate
            </Link>
            <Link
              to="/internship"
              className="group inline-flex items-center gap-2 border border-white/25 text-[#fafaf7] hover:bg-white/10 px-4 py-2 rounded-sm text-xs font-medium transition-colors"
            >
              <span>Internship</span>
              <ArrowRight
                size={13}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </FadeUp>

        {/* Footer Columns */}
        <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-7 md:gap-8">
          {/* Brand & Social */}
          <FadeUp className="sm:col-span-2 md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-3 group">
              <img
                src="/logo_mahila_vikas.png"
                alt="Mahila Vikas Samaj Logo"
                className="w-9 h-9 object-contain rounded-sm bg-white/95 p-0.5"
              />
              <h3 className="text-lg font-medium text-[#fafaf7] group-hover:text-[#dce6df] transition-colors">
                Mahila Vikas Samaj
              </h3>
            </Link>
            <p className="text-sm leading-relaxed text-[#b4bfb7] mb-4 max-w-sm">
              Empowering women through grassroots entrepreneurship, skill
              development and community-driven initiatives across Kerala.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-8 h-8 rounded-sm border border-white/15 bg-white/5 text-[#dce6df] flex items-center justify-center hover:bg-white/15 hover:text-white transition-colors"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </FadeUp>

          {/* Quick Links */}
          <FadeUp delay={0.06} className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#fafaf7] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-sm text-[#b4bfb7]">
              <li>
                <Link to="/" className="hover:text-[#fafaf7] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#about"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/#programs"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  to="/#impact"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  Impact
                </Link>
              </li>
              <li>
                <Link
                  to="/#gallery"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/internship"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  Internship
                </Link>
              </li>
              <li>
                <Link
                  to="/donate"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </FadeUp>

          {/* Our Work */}
          <FadeUp delay={0.1} className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#fafaf7] mb-3">
              Our Work
            </h4>
            <ul className="space-y-1.5 text-sm text-[#b4bfb7]">
              {workItems.map((item) => (
                <li key={item}>
                  <Link
                    to="/#programs"
                    className="hover:text-[#fafaf7] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeUp>

          {/* Contact */}
          <FadeUp delay={0.14} className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#fafaf7] mb-3">
              Contact Us
            </h4>
            <ul className="space-y-2.5 text-sm text-[#b4bfb7]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 mt-0.5 text-[#9ec0ab]"
                />
                <span>
                  Bld No 21/396 D near Mission School, Thripunithara, Ernakulam,
                  Kerala
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  size={15}
                  strokeWidth={1.75}
                  className="shrink-0 text-[#9ec0ab]"
                />
                <a
                  href="mailto:mahilavikassamaj@gmail.com"
                  className="hover:text-[#fafaf7] transition-colors"
                >
                  mahilavikassamaj@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  size={15}
                  strokeWidth={1.75}
                  className="shrink-0 text-[#9ec0ab]"
                />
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

        {/* Copyright Row */}
        <div className="border-t border-white/10 mt-7 pt-4 text-xs tracking-[0.04em] text-[#8f9d94] flex flex-col sm:flex-row items-center justify-between gap-2">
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
