import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Handshake,
  Sparkles,
  MapPin,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const initiativesSubmenu = [
  {
    name: "Nirmala Internship",
    link: "/#nirmala-internship",
    desc: "PG Social Work Fieldwork",
    icon: GraduationCap,
  },
  {
    name: "MoU Partnership",
    link: "/#mou",
    desc: "Bharata Mata Academic MoU",
    icon: Handshake,
  },
  {
    name: "Field Orientation",
    link: "/#orientation",
    desc: "Concurrent Social Work Training",
    icon: Sparkles,
  },
  {
    name: "Tribal Outreach",
    link: "/#tribal-outreach",
    desc: "Wayanad Panchayat Schemes",
    icon: MapPin,
  },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef(null);
  const location = useLocation();

  // Close menus on route/hash change
  useEffect(() => {
    setDesktopDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location]);

  // Subtle scroll shrink state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background page scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (targetPath, targetHash = "") => {
    if (targetHash) {
      return location.pathname === targetPath && location.hash === targetHash;
    }
    if (targetPath === "/") {
      return location.pathname === "/" && !location.hash;
    }
    return location.pathname === targetPath;
  };

  const navLinkClass = (active) =>
    `text-[13px] tracking-[0.02em] font-medium transition-colors duration-200 relative group py-2 ${
      active ? "text-[#1b4332]" : "text-[#353d38] hover:text-[#1b4332]"
    }`;

  const underlineClass = (active) =>
    `absolute bottom-0 left-0 h-px bg-[#1b4332] transition-all duration-300 ${
      active ? "w-full" : "w-0 group-hover:w-full"
    }`;

  const initiativesActive = initiativesSubmenu.some((item) => {
    const hash = item.link.split("#")[1];
    return location.pathname === "/" && location.hash === `#${hash}`;
  });

  return (
    <nav
      className={`w-full sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#fafaf7] border-[#d6d4ca] shadow-[0_1px_10px_rgba(27,67,50,0.06)]"
          : "bg-[#fafaf7]/90 backdrop-blur-md border-[#dedcd3]"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "py-3" : "py-3.5"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3.5 group">
          <img
            src="/logo_mahila_vikas.png"
            alt="Mahila Vikas Samaj Logo"
            className={`object-contain transition-all duration-300 group-hover:opacity-85 ${
              scrolled ? "w-11 h-11 md:w-12 md:h-12" : "w-12 h-12 md:w-14 md:h-14"
            }`}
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
          <Link to="/" className={navLinkClass(isActive("/"))}>
            Home
            <span className={underlineClass(isActive("/"))} />
          </Link>

          <Link to="/#about" className={navLinkClass(isActive("/", "#about"))}>
            About
            <span className={underlineClass(isActive("/", "#about"))} />
          </Link>

          <Link to="/#programs" className={navLinkClass(isActive("/", "#programs"))}>
            Programs
            <span className={underlineClass(isActive("/", "#programs"))} />
          </Link>

          {/* Nested Dropdown: Initiatives & Partnerships */}
          <div
            className="relative py-2"
            ref={dropdownRef}
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDesktopDropdownOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 text-[13px] tracking-[0.02em] font-medium transition-colors duration-200 focus:outline-none relative ${
                initiativesActive
                  ? "text-[#1b4332]"
                  : "text-[#353d38] hover:text-[#1b4332]"
              }`}
              aria-expanded={desktopDropdownOpen}
            >
              <span>Initiatives &amp; Partnerships</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 text-[#535c56] ${
                  desktopDropdownOpen ? "rotate-180 text-[#1b4332]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {desktopDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-80 bg-[#fafaf7] rounded-sm shadow-lg shadow-black/5 border border-[#dedcd3] p-2 space-y-0.5"
                >
                  <div className="px-3 py-2 text-[10px] font-medium text-[#535c56] uppercase tracking-[0.14em] border-b border-[#dedcd3] mb-1">
                    Featured Initiatives
                  </div>

                  {initiativesSubmenu.map((subItem) => {
                    const IconComp = subItem.icon;
                    const subHash = `#${subItem.link.split("#")[1]}`;
                    const subActive =
                      location.pathname === "/" && location.hash === subHash;
                    return (
                      <Link
                        key={subItem.name}
                        to={subItem.link}
                        onClick={() => setDesktopDropdownOpen(false)}
                        className={`flex items-start gap-3 p-2.5 rounded-sm group/item transition-colors ${
                          subActive ? "bg-[#eef3ef]" : "hover:bg-[#eef3ef]"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-sm border flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                            subActive
                              ? "bg-[#1b4332] text-white border-[#1b4332]"
                              : "border-[#dedcd3] bg-white text-[#1b4332] group-hover/item:bg-[#1b4332] group-hover/item:text-white group-hover/item:border-[#1b4332]"
                          }`}
                        >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/#gallery"
            className={navLinkClass(
              isActive("/", "#gallery") || isActive("/gallery")
            )}
          >
            Gallery
            <span
              className={underlineClass(
                isActive("/", "#gallery") || isActive("/gallery")
              )}
            />
          </Link>

          <Link
            to="/internship"
            className={navLinkClass(isActive("/internship"))}
          >
            Internship
            <span className={underlineClass(isActive("/internship"))} />
          </Link>

          <Link
            to="/#contact"
            className={navLinkClass(isActive("/", "#contact"))}
          >
            Contact
            <span className={underlineClass(isActive("/", "#contact"))} />
          </Link>

          {/* CTA */}
          <Link
            to="/donate"
            className={`ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 ${
              isActive("/donate")
                ? "bg-[#143326] text-[#fafaf7]"
                : "bg-[#1b4332] text-[#fafaf7] hover:bg-[#143326]"
            }`}
          >
            <Heart size={14} strokeWidth={1.75} />
            Donate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#1f2421] hover:text-[#1b4332] transition-colors"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={24} strokeWidth={1.75} />
        </button>
      </div>

      {/* Mobile Side Menu with AnimatePresence & scroll lock */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="absolute left-0 top-0 h-screen w-[85vw] max-w-sm bg-[#fafaf7] border-r border-[#dedcd3] flex flex-col"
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
                  className={`block rounded-sm px-4 py-2.5 font-medium text-sm transition-colors ${
                    isActive("/")
                      ? "bg-[#eef3ef] text-[#1b4332]"
                      : "text-[#1f2421] hover:bg-[#eef3ef] hover:text-[#1b4332]"
                  }`}
                >
                  Home
                </Link>

                <Link
                  to="/#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-sm px-4 py-2.5 font-medium text-sm transition-colors ${
                    isActive("/", "#about")
                      ? "bg-[#eef3ef] text-[#1b4332]"
                      : "text-[#1f2421] hover:bg-[#eef3ef] hover:text-[#1b4332]"
                  }`}
                >
                  About
                </Link>

                <Link
                  to="/#programs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-sm px-4 py-2.5 font-medium text-sm transition-colors ${
                    isActive("/", "#programs")
                      ? "bg-[#eef3ef] text-[#1b4332]"
                      : "text-[#1f2421] hover:bg-[#eef3ef] hover:text-[#1b4332]"
                  }`}
                >
                  Programs
                </Link>

                {/* Mobile Accordion Submenu */}
                <div className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]/60 overflow-hidden my-2">
                  <button
                    type="button"
                    onClick={() => setMobileSubmenuOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between px-4 py-3 font-medium text-sm transition-colors ${
                      initiativesActive
                        ? "text-[#1b4332]"
                        : "text-[#1f2421] hover:text-[#1b4332]"
                    }`}
                  >
                    <span>Initiatives &amp; Partnerships</span>
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-300 text-[#535c56] ${
                        mobileSubmenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileSubmenuOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1 px-3 pb-3">
                          {initiativesSubmenu.map((subItem) => {
                            const IconComp = subItem.icon;
                            const subHash = `#${subItem.link.split("#")[1]}`;
                            const subActive =
                              location.pathname === "/" &&
                              location.hash === subHash;
                            return (
                              <Link
                                key={subItem.name}
                                to={subItem.link}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-2.5 px-3 py-2 rounded-sm border text-xs font-medium transition-colors ${
                                  subActive
                                    ? "bg-[#eef3ef] border-[#1b4332]/40 text-[#1b4332]"
                                    : "bg-[#fafaf7] border-[#dedcd3]/70 hover:bg-[#eef3ef] text-[#1f2421] hover:text-[#1b4332]"
                                }`}
                              >
                                <IconComp
                                  size={14}
                                  strokeWidth={1.75}
                                  className="text-[#1b4332] shrink-0"
                                />
                                <span>{subItem.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/#gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-sm px-4 py-2.5 font-medium text-sm transition-colors ${
                    isActive("/", "#gallery") || isActive("/gallery")
                      ? "bg-[#eef3ef] text-[#1b4332]"
                      : "text-[#1f2421] hover:bg-[#eef3ef] hover:text-[#1b4332]"
                  }`}
                >
                  Gallery
                </Link>

                <Link
                  to="/internship"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-sm px-4 py-2.5 font-medium text-sm transition-colors ${
                    isActive("/internship")
                      ? "bg-[#eef3ef] text-[#1b4332]"
                      : "text-[#1f2421] hover:bg-[#eef3ef] hover:text-[#1b4332]"
                  }`}
                >
                  Internship
                </Link>

                <Link
                  to="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-sm px-4 py-2.5 font-medium text-sm transition-colors ${
                    isActive("/", "#contact")
                      ? "bg-[#eef3ef] text-[#1b4332]"
                      : "text-[#1f2421] hover:bg-[#eef3ef] hover:text-[#1b4332]"
                  }`}
                >
                  Contact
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
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
