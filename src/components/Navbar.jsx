import React, { useState, useRef, useEffect } from "react";
import {
  Heart,
  Menu,
  X,
  ChevronDown,
  Users,
  GraduationCap,
  Handshake,
  Sparkles,
  MapPin,
  Footprints
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const initiativesSubmenu = [
  {
    name: "ADS Initiative",
    link: "/#ads-initiative",
    desc: "Community Livelihood Programme",
    icon: Users
  },
  {
    name: "Nirmala Internship",
    link: "/#nirmala-internship",
    desc: "PG Social Work Fieldwork",
    icon: GraduationCap
  },
  {
    name: "Transect Walk & Leadership",
    link: "/#transect-walk",
    desc: "Choornikkara Panchayat Field Walk",
    icon: Footprints
  },
  {
    name: "MoU Partnership",
    link: "/#mou",
    desc: "Bharata Mata Academic MoU",
    icon: Handshake
  },
  {
    name: "Field Orientation",
    link: "/#orientation",
    desc: "Concurrent Social Work Training",
    icon: Sparkles
  },
  {
    name: "Tribal Outreach",
    link: "/#tribal-outreach",
    desc: "Wayanad Panchayat Schemes",
    icon: MapPin
  }
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);

  const dropdownRef = useRef(null);
  const location = useLocation();

  // Close dropdown on route change or outside click
  useEffect(() => {
    setDesktopDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass =
    "text-[13px] tracking-[0.02em] text-[#353d38] font-medium hover:text-[#1b4332] transition-colors duration-200 relative group py-2";

  return (
    <nav className="w-full bg-[#fafaf7]/92 backdrop-blur-md border-b border-[#dedcd3] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3.5 group">
          <img
            src="/logo_mahila_vikas.png"
            alt="Mahila Vikas Samaj Logo"
            className="w-12 h-12 md:w-14 md:h-14 object-contain transition-opacity duration-300 group-hover:opacity-85"
          />
          <div className="leading-tight">
            <h1 className="font-serif-editorial text-lg md:text-xl font-semibold text-[#1f2421] tracking-[-0.01em]">
              Mahila Vikas Samaj
            </h1>
            <p className="text-[11px] text-[#535c56] font-normal tracking-[0.01em]">
              Empowering Women • Transforming Communities
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          <Link to="/" className={navLinkClass}>
            Home
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1b4332] group-hover:w-full transition-all duration-300" />
          </Link>

          <Link to="/#about" className={navLinkClass}>
            About
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1b4332] group-hover:w-full transition-all duration-300" />
          </Link>

          <Link to="/#programs" className={navLinkClass}>
            Programs
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1b4332] group-hover:w-full transition-all duration-300" />
          </Link>

          {/* Nested Dropdown: Initiatives & Partnerships */}
          <div
            className="relative py-2"
            ref={dropdownRef}
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <button
              onClick={() => setDesktopDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 text-[13px] tracking-[0.02em] text-[#353d38] font-medium hover:text-[#1b4332] transition-colors duration-200 focus:outline-none"
              aria-expanded={desktopDropdownOpen}
            >
              <span>Initiatives & Partnerships</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 text-[#535c56] ${desktopDropdownOpen ? "rotate-180 text-[#1b4332]" : ""}`}
              />
            </button>

            {/* Dropdown Menu Box */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 w-80 bg-[#fafaf7] rounded-sm shadow-lg shadow-black/5 border border-[#dedcd3] p-2 space-y-0.5 transition-all duration-200 ${
                desktopDropdownOpen
                  ? "opacity-100 translate-y-1 pointer-events-auto visible"
                  : "opacity-0 translate-y-0 pointer-events-none invisible"
              }`}
            >
              <div className="px-3 py-2 text-[10px] font-medium text-[#535c56] uppercase tracking-[0.14em] border-b border-[#dedcd3] mb-1">
                Featured Initiatives
              </div>

              {initiativesSubmenu.map((subItem) => {
                const IconComp = subItem.icon;
                return (
                  <Link
                    key={subItem.name}
                    to={subItem.link}
                    onClick={() => setDesktopDropdownOpen(false)}
                    className="flex items-start gap-3 p-2.5 rounded-sm hover:bg-[#eef3ef] group/item transition-colors"
                  >
                    <div className="w-7 h-7 rounded-sm border border-[#dedcd3] bg-white text-[#1b4332] flex items-center justify-center shrink-0 group-hover/item:bg-[#1b4332] group-hover/item:text-white group-hover/item:border-[#1b4332] transition-colors mt-0.5">
                      <IconComp size={14} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#1f2421] group-hover/item:text-[#1b4332]">
                        {subItem.name}
                      </div>
                      <div className="text-[11px] text-[#535c56] leading-tight mt-0.5">
                        {subItem.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <Link to="/#gallery" className={navLinkClass}>
            Gallery
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1b4332] group-hover:w-full transition-all duration-300" />
          </Link>

          <Link to="/internship" className={navLinkClass}>
            Internship
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1b4332] group-hover:w-full transition-all duration-300" />
          </Link>

          {/* CTA */}
          <Link
            to="/donate"
            className="ml-2 inline-flex items-center gap-2 bg-[#1b4332] text-[#fafaf7] px-5 py-2.5 rounded-sm text-[13px] font-medium tracking-[0.02em] hover:bg-[#143326] transition-colors duration-200"
          >
            <Heart size={14} strokeWidth={1.75} />
            Donate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#1f2421] hover:text-[#1b4332] transition-colors"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={24} strokeWidth={1.75} />
        </button>
      </div>

      {/* Mobile Side Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
          mobileMenuOpen ? "visible" : "invisible"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute left-0 top-0 h-screen w-[85vw] max-w-sm bg-[#fafaf7] border-r border-[#dedcd3] transition-transform duration-300 ease-out flex flex-col ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Mobile Header */}
          <div className="flex items-center justify-between border-b border-[#dedcd3] px-6 py-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo_mahila_vikas.png"
                alt="Mahila Vikas Samaj Logo"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-serif-editorial font-semibold text-[#1f2421] leading-tight text-sm">
                  Mahila Vikas Samaj
                </p>
                <p className="text-[11px] text-[#535c56]">Navigation Menu</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-sm p-2 text-[#1f2421] hover:bg-[#f2f1ec] transition-colors"
              aria-label="Close menu"
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>

          {/* Mobile Scrollable Items */}
          <div className="px-5 py-5 space-y-1 overflow-y-auto flex-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-sm px-4 py-2.5 text-[#1f2421] font-medium text-sm hover:bg-[#eef3ef] hover:text-[#1b4332] transition-colors"
            >
              Home
            </Link>

            <Link
              to="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-sm px-4 py-2.5 text-[#1f2421] font-medium text-sm hover:bg-[#eef3ef] hover:text-[#1b4332] transition-colors"
            >
              About
            </Link>

            <Link
              to="/#programs"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-sm px-4 py-2.5 text-[#1f2421] font-medium text-sm hover:bg-[#eef3ef] hover:text-[#1b4332] transition-colors"
            >
              Programs
            </Link>

            {/* Mobile Accordion Submenu */}
            <div className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]/60 overflow-hidden my-2">
              <button
                onClick={() => setMobileSubmenuOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-3 text-[#1f2421] font-medium text-sm hover:text-[#1b4332] transition-colors"
              >
                <span>Initiatives & Partnerships</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 text-[#535c56] ${
                    mobileSubmenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`space-y-1 px-3 pb-3 ${mobileSubmenuOpen ? "block" : "hidden"}`}
              >
                {initiativesSubmenu.map((subItem) => {
                  const IconComp = subItem.icon;
                  return (
                    <Link
                      key={subItem.name}
                      to={subItem.link}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-sm bg-[#fafaf7] border border-[#dedcd3]/70 hover:bg-[#eef3ef] text-xs font-medium text-[#1f2421] hover:text-[#1b4332] transition-colors"
                    >
                      <IconComp size={14} strokeWidth={1.75} className="text-[#1b4332] shrink-0" />
                      <span>{subItem.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              to="/#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-sm px-4 py-2.5 text-[#1f2421] font-medium text-sm hover:bg-[#eef3ef] hover:text-[#1b4332] transition-colors"
            >
              Gallery
            </Link>

            <Link
              to="/internship"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-sm px-4 py-2.5 text-[#1f2421] font-medium text-sm hover:bg-[#eef3ef] hover:text-[#1b4332] transition-colors"
            >
              Internship
            </Link>

            <Link
              to="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#1b4332] text-[#fafaf7] px-6 py-3 rounded-sm text-sm font-medium hover:bg-[#143326] transition-colors mt-5"
            >
              <Heart size={16} strokeWidth={1.75} />
              Donate
            </Link>
          </div>
        </aside>
      </div>
    </nav>
  );
};

export default Navbar;
