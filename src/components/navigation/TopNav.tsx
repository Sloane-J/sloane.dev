"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { memo, useEffect, useState } from "react";
import logo from "../../images/samuel-dorkey-logo.webp";

const navItems = [
  { name: "Home", href: "/#home" },
  { name: "Services", href: "/#services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
  { name: "Get a Quote", href: "/quote" },
];

const NOISE_TEXTURE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;

function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAltTheme, setIsAltTheme] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Dynamic light/dark detection for background inversion
  useEffect(() => {
    const checkTheme = () => {
      if (typeof window === "undefined") return;
      const lightBgPaths = ["/quote", "/case-studies"];
      const isLightBgPage = lightBgPaths.includes(window.location.pathname);
      const contactEl = document.getElementById("contact");

      let inContact = false;
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        inContact = rect.top <= 300 && rect.bottom >= 150;
      }

      setIsAltTheme(isLightBgPage || inContact);
      setIsScrolled(window.scrollY > 40);
    };

    checkTheme();
    window.addEventListener("scroll", checkTheme, { passive: true });
    return () => window.removeEventListener("scroll", checkTheme);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setIsMenuOpen(false);

    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const targetPath = path || "/";
      const onHomepage =
        window.location.pathname === "/" || window.location.pathname === "";

      if (onHomepage && targetPath === "/") {
        e.preventDefault();
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Modernized High-Blur Glassmorphic Pill Style
  const singlePillStyle = isAltTheme
    ? "bg-[#fdfbf9]/80 border-[#0D0D0C]/15 text-[#0D0D0C] shadow-black/5"
    : "bg-[#080807]/80 border-white/15 text-white shadow-black/30";

  // Height parameters for floating header
  const condensed = isScrolled ? "py-2.5 md:py-3" : "py-3.5 md:py-4";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-5 md:pt-6 pointer-events-none flex justify-center">
      <div className="w-full max-w-4xl">
        {/* Single Pill Container */}
        <div
          className={`relative pointer-events-auto flex items-center justify-between w-full px-4 md:px-6 rounded-full backdrop-blur-2xl border shadow-2xl transition-all duration-300 overflow-hidden ${condensed} ${singlePillStyle}`}
        >
          {/* Subtle Noise Texture Layer */}
          <div
            className="absolute inset-0 opacity-[0.15] pointer-events-none"
            style={{ backgroundImage: NOISE_TEXTURE }}
          />

          {/* Logo Brand Section (Left aligned) */}
          <div className="relative z-10 flex-1 flex justify-start items-center">
            <button
              type="button"
              onClick={(e) => handleNavClick(e, "/#home")}
              className="flex items-center gap-3 group cursor-pointer pl-1"
            >
              <img
                src={logo.src}
                alt="Sloane Dev logo"
                className="w-8 h-8 md:w-9 md:h-9 object-contain transition-transform duration-300 group-hover:scale-105"
                width={logo.width}
                height={logo.height}
              />
              <span className="font-body font-bold text-base md:text-lg tracking-wide whitespace-nowrap">
                Sloane Dev
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links (Centred with 3-column flex layout) */}
          <nav
            aria-label="Main navigation"
            className="relative z-10 hidden md:flex flex-1 justify-center items-center gap-1.5 lg:gap-2"
          >
            {navItems.map((item) => {
              const isQuote = item.name === "Get a Quote";
              if (isQuote) return null; // Rendered as CTA button at end
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`group relative font-body text-sm tracking-wide transition-colors duration-200 rounded-full px-3.5 py-1.5 font-semibold whitespace-nowrap ${
                    isAltTheme
                      ? "text-[#0D0D0C]/75 hover:text-[#0D0D0C] hover:bg-[#0D0D0C]/5"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.name}
                  {/* Animated underline indicator */}
                  <span
                    className={`absolute left-3.5 right-3.5 -bottom-px h-[2px] rounded-full bg-[#FF5733] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary Action CTA (Right aligned) */}
          <div className="relative z-10 hidden md:flex flex-1 justify-end items-center">
            <a
              href="/quote"
              onClick={(e) => handleNavClick(e, "/quote")}
              className={`group inline-flex items-center gap-2 font-body text-sm tracking-wide transition-all duration-200 rounded-full px-5 py-2.5 font-bold shadow-md active:scale-[0.98] whitespace-nowrap ${
                isAltTheme
                  ? "bg-[#0D0D0C] text-[#fdfbf9] hover:bg-[#FF5733]"
                  : "bg-white text-[#0D0D0C] hover:bg-[#FF5733] hover:text-white"
              }`}
            >
              Get a Quote
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-panel"
            className={`relative z-10 md:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
              isAltTheme
                ? "bg-[#0D0D0C]/5 hover:bg-[#0D0D0C]/10 text-[#0D0D0C]"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`relative pointer-events-auto md:hidden mt-3 overflow-hidden rounded-3xl border backdrop-blur-2xl shadow-2xl p-3 transition-all duration-300 ${singlePillStyle}`}
            >
              {/* Noise Texture Layer for Mobile Menu */}
              <div
                className="absolute inset-0 opacity-[0.15] pointer-events-none"
                style={{ backgroundImage: NOISE_TEXTURE }}
              />

              <nav
                aria-label="Mobile navigation"
                className="relative z-10 flex flex-col gap-1"
              >
                {navItems.map((item, index) => {
                  const isQuote = item.name === "Get a Quote";
                  const isLast = index === navItems.length - 1;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between px-5 py-4 font-heading font-bold text-base transition-all duration-150 ${
                        !isLast && !isQuote
                          ? `border-b ${
                              isAltTheme
                                ? "border-[#0D0D0C]/8"
                                : "border-white/8"
                            }`
                          : ""
                      } ${
                        isQuote
                          ? "mt-2 rounded-2xl bg-[#FF5733] text-white shadow-lg shadow-[#FF5733]/25 active:scale-[0.98]"
                          : isAltTheme
                          ? "text-[#0D0D0C] hover:bg-[#0D0D0C]/5 rounded-2xl"
                          : "text-white hover:bg-white/10 rounded-2xl"
                      }`}
                    >
                      {item.name}
                      <ArrowUpRight
                        className={`w-4 h-4 ${
                          isQuote ? "opacity-100" : "opacity-50"
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default memo(TopNav);