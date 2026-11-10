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

  return (
    <nav className="w-full bg-white/75 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-4 group">
          <img
            src="/logo_mahila_vikas.png"
            alt="Mahila Vikas Samaj Logo"
            className="w-14 h-14 md:w-16 md:h-16 object-contain group-hover:scale-110 transition-transform duration-300"
          />
          <div className="leading-tight">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-wide">
              Mahila Vikas Samaj
            </h1>
            <p className="text-[11px] md:text-xs text-gray-500 font-medium">
              Empowering Women • Transforming Communities
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          <Link
            to="/"
            className="text-gray-700 font-semibold hover:text-green-700 transition-all duration-200 relative group py-2"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            to="/#about"
            className="text-gray-700 font-semibold hover:text-green-700 transition-all duration-200 relative group py-2"
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            to="/#programs"
            className="text-gray-700 font-semibold hover:text-green-700 transition-all duration-200 relative group py-2"
          >
            Programs
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300" />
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
              className="flex items-center gap-1.5 text-gray-700 font-semibold hover:text-green-700 transition-all duration-200 focus:outline-none"
              aria-expanded={desktopDropdownOpen}
            >
              <span>Initiatives & Partnerships</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 text-gray-500 group-hover:text-green-700 ${desktopDropdownOpen ? "rotate-180 text-green-700" : ""
                  }`}
              />
            </button>

            {/* Dropdown Menu Box */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100 p-3 space-y-1 transition-all duration-300 ${desktopDropdownOpen
                ? "opacity-100 translate-y-2 pointer-events-auto visible"
                : "opacity-0 translate-y-0 pointer-events-none invisible"
                }`}
            >
              <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100/80 mb-1">
                Featured Initiatives
              </div>

              {initiativesSubmenu.map((subItem) => {
                const IconComp = subItem.icon;
                return (
                  <Link
                    key={subItem.name}
                    to={subItem.link}
                    onClick={() => setDesktopDropdownOpen(false)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/80 group/item transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100/60 text-emerald-700 flex items-center justify-center shrink-0 group-hover/item:bg-emerald-600 group-hover/item:text-white transition-colors mt-0.5">
                      <IconComp size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-800 group-hover/item:text-emerald-800">
                        {subItem.name}
                      </div>
                      <div className="text-[11px] text-gray-500 font-medium leading-tight">
                        {subItem.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <Link
            to="/#gallery"
            className="text-gray-700 font-semibold hover:text-green-700 transition-all duration-200 relative group py-2"
          >
            Gallery
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            to="/internship"
            className="text-gray-700 font-semibold hover:text-green-700 transition-all duration-200 relative group py-2"
          >
            Internship
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300" />
          </Link>

          {/* CTA */}
          <Link
            to="/donate"
            className="ml-2 inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
          >
            <Heart size={16} fill="currentColor" />
            Donate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-gray-700 hover:text-green-700 transition-colors"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={26} />
        </button>
      </div>

      {/* Mobile Side Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${mobileMenuOpen ? "visible" : "invisible"
          }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        <aside
          className={`absolute left-0 top-0 h-screen w-[85vw] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out flex flex-col ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          {/* Mobile Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo_mahila_vikas.png"
                alt="Mahila Vikas Samaj Logo"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-bold text-gray-900 leading-tight text-sm">
                  Mahila Vikas Samaj
                </p>
                <p className="text-[11px] text-gray-500">Navigation Menu</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full p-2 text-gray-700 hover:bg-gray-100 hover:text-green-700 transition-colors"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Mobile Scrollable Items */}
          <div className="px-5 py-5 space-y-2 overflow-y-auto flex-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-gray-700 font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-gray-700 font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              About
            </Link>

            <Link
              to="/#programs"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-gray-700 font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Programs
            </Link>

            {/* Mobile Accordion Submenu */}
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/30 overflow-hidden">
              <button
                onClick={() => setMobileSubmenuOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-3 text-gray-800 font-bold text-sm hover:text-emerald-700 transition-colors"
              >
                <span>Initiatives & Partnerships</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 text-emerald-600 ${mobileSubmenuOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`space-y-1 px-3 pb-3 transition-all duration-300 ${mobileSubmenuOpen ? "block" : "hidden"
                  }`}
              >
                {initiativesSubmenu.map((subItem) => {
                  const IconComp = subItem.icon;
                  return (
                    <Link
                      key={subItem.name}
                      to={subItem.link}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/80 hover:bg-emerald-100/70 text-xs font-semibold text-gray-700 hover:text-emerald-900 transition-colors shadow-2xs"
                    >
                      <IconComp size={14} className="text-emerald-600 shrink-0" />
                      <span>{subItem.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              to="/#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-gray-700 font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Gallery
            </Link>

            <Link
              to="/internship"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-gray-700 font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Internship
            </Link>

            <Link
              to="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-full font-semibold hover:from-green-700 hover:to-green-800 transition-all mt-4 shadow-md"
            >
              <Heart size={18} fill="currentColor" />
              Donate
            </Link>
          </div>
        </aside>
      </div>

    </nav>
  );
};

export default Navbar;
