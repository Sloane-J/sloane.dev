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

function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAltTheme, setIsAltTheme] = useState(false);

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

  // Scroll & Path Listener for dynamic color inversion
  // (Contact Section, Quote Page, and Case Studies Page all use a light bg)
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

  // Glassmorphic Theme Variants: High Transparency + Minimal Blur (backdrop-blur-sm)
  const pillStyle = isAltTheme
    ? "bg-[#fdfbf9]/40 border-[#0D0D0C]/15 text-[#0D0D0C]" // Dark text on light glass
    : "bg-black/30 border-white/20 text-white";           // White text on dark glass

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:pt-6 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between w-full gap-4">
        {/* Desktop Pill 1: Logo & Name (Holds mobile toggle on small screens) */}
        <div
          className={`pointer-events-auto flex items-center justify-between md:justify-start w-full md:w-auto px-4 py-2.5 rounded-full backdrop-blur-sm border shadow-lg transition-all duration-300 ${pillStyle}`}
        >
          <button
            type="button"
            onClick={(e) => handleNavClick(e, "/#home")}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <img
              src={logo.src}
              alt="Sloane Dev logo"
              className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-105"
              width={logo.width}
              height={logo.height}
            />
            <span className="font-body font-bold text-sm md:text-base tracking-wide">
              Sloane Dev
            </span>
          </button>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-panel"
            className={`md:hidden w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
              isAltTheme
                ? "bg-[#0D0D0C]/5 hover:bg-[#0D0D0C]/10 text-[#0D0D0C]"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Desktop Pill 2: Navigation Links */}
        <nav
          aria-label="Main navigation"
          className={`hidden md:flex pointer-events-auto items-center gap-1 px-3 py-1.5 rounded-full backdrop-blur-sm border shadow-lg transition-all duration-300 ${pillStyle}`}
        >
          {navItems.map((item) => {
            const isQuote = item.name === "Get a Quote";
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`font-body text-[12px] tracking-wide transition-all duration-200 rounded-full px-3.5 py-1.5 font-bold ${
                  isQuote
                    ? isAltTheme
                      ? "bg-[#0D0D0C] text-[#fdfbf9] hover:bg-[#FF5733] hover:text-white"
                      : "bg-white text-[#0D0D0C] hover:bg-[#FF5733] hover:text-white"
                    : isAltTheme
                    ? "text-[#0D0D0C]/80 hover:text-[#0D0D0C] hover:bg-[#0D0D0C]/5"
                    : "text-white/80 hover:text-white hover:bg-white/15"
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mobile floating panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute top-20 left-4 right-4 pointer-events-auto md:hidden overflow-hidden rounded-3xl border backdrop-blur-md shadow-2xl p-2 transition-all duration-300 ${pillStyle}`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isQuote = item.name === "Get a Quote";
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-bold text-sm transition-colors ${
                      isQuote
                        ? isAltTheme
                          ? "bg-[#0D0D0C] text-[#fdfbf9] mt-1"
                          : "bg-white text-[#0D0D0C] mt-1"
                        : isAltTheme
                        ? "hover:bg-[#0D0D0C]/5"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(TopNav);