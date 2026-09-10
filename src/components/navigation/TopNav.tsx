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
    ? "bg-[#fdfbf9]/70 border-[#0D0D0C]/15 text-[#0D0D0C] shadow-black/5"
    : "bg-[#080807]/70 border-white/15 text-white shadow-black/30";

  const condensed = isScrolled ? "py-1.5 md:py-2" : "py-2 md:py-2.5";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-4 md:pt-5 pointer-events-none flex justify-center">
      <div className="w-full max-w-6xl">
        {/* Single Pill Container */}
        <div
          className={`relative pointer-events-auto flex items-center justify-between w-full px-3 md:px-5 rounded-full backdrop-blur-xl border shadow-2xl transition-all duration-300 overflow-hidden ${condensed} ${singlePillStyle}`}
        >
          {/* Subtle Noise Texture Layer */}
          <div
            className="absolute inset-0 opacity-[0.15] pointer-events-none"
            style={{ backgroundImage: NOISE_TEXTURE }}
          />

          {/* Logo Brand Section */}
          <button
            type="button"
            onClick={(e) => handleNavClick(e, "/#home")}
            className="relative z-10 flex items-center gap-2.5 group cursor-pointer pl-1"
          >
            <img
              src={logo.src}
              alt="Sloane Dev logo"
              className="w-7 h-7 md:w-8 md:h-8 object-contain transition-transform duration-300 group-hover:scale-105"
              width={logo.width}
              height={logo.height}
            />
            <span className="font-body font-bold text-sm md:text-base tracking-wide">
              Sloane Dev
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="relative z-10 hidden md:flex items-center gap-0.5"
          >
            {navItems.map((item) => {
              const isQuote = item.name === "Get a Quote";
              if (isQuote) return null; // Rendered as CTA button at end
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`group relative font-body text-[13px] tracking-wide transition-colors duration-200 rounded-full px-4 py-2 font-semibold ${
                    isAltTheme
                      ? "text-[#0D0D0C]/70 hover:text-[#0D0D0C]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.name}
                  {/* Animated underline indicator */}
                  <span
                    className={`absolute left-4 right-4 -bottom-px h-[2px] rounded-full bg-[#FF5733] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary Action CTA */}
          <div className="relative z-10 hidden md:flex items-center">
            <a
              href="/quote"
              onClick={(e) => handleNavClick(e, "/quote")}
              className={`group inline-flex items-center gap-1.5 font-body text-[13px] tracking-wide transition-all duration-200 rounded-full px-5 py-2 font-bold shadow-md active:scale-[0.98] ${
                isAltTheme
                  ? "bg-[#0D0D0C] text-[#fdfbf9] hover:bg-[#FF5733]"
                  : "bg-white text-[#0D0D0C] hover:bg-[#FF5733] hover:text-white"
              }`}
            >
              Get a Quote
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-panel"
            className={`relative z-10 md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-colors ${
              isAltTheme
                ? "bg-[#0D0D0C]/5 hover:bg-[#0D0D0C]/10 text-[#0D0D0C]"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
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
              className={`relative pointer-events-auto md:hidden mt-2 overflow-hidden rounded-3xl border backdrop-blur-2xl shadow-2xl p-2 transition-all duration-300 ${singlePillStyle}`}
            >
              {/* Noise Texture Layer for Mobile Menu */}
              <div
                className="absolute inset-0 opacity-[0.15] pointer-events-none"
                style={{ backgroundImage: NOISE_TEXTURE }}
              />

              <nav
                aria-label="Mobile navigation"
                className="relative z-10 flex flex-col"
              >
                {navItems.map((item, index) => {
                  const isQuote = item.name === "Get a Quote";
                  const isLast = index === navItems.length - 1;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between px-4 py-3.5 font-heading font-bold text-[15px] transition-all duration-150 ${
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