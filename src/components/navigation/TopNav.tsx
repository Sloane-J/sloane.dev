"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo, useEffect, useState } from "react";

const navItems = [
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMenuOpen(false);
    if (href.startsWith("#")) {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="relative z-20 flex items-center justify-between px-6 lg:px-10 pt-6 lg:pt-8">
      {/* Brand - desktop */}
      <span className="hidden sm:inline font-heading font-semibold text-sm sm:text-base tracking-tight text-black">
        sloane.dev
      </span>

      {/* Desktop nav links */}
      <nav aria-label="Primary" className="hidden sm:block">
        <ul className="flex items-center gap-5 sm:gap-8 font-body text-xs sm:text-sm font-medium text-black">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-[rgb(163,230,53)] transition-colors"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile: two pills - name + menu toggle */}
      <div className="flex sm:hidden items-center justify-between w-full gap-3">
        <span className="inline-flex items-center rounded-full bg-white px-4 py-2 font-heading font-semibold text-sm text-black shadow-sm">
          sloane.dev
        </span>

        <button
          type="button"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-panel"
          className="inline-flex items-center rounded-full bg-white px-4 py-2 font-body font-semibold text-sm text-black shadow-sm"
        >
          .Menu
        </button>
      </div>

      {/* Mobile dropdown panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 mt-3 mx-4 sm:hidden rounded-3xl bg-white shadow-xl overflow-hidden"
            style={{ maxHeight: "50vh" }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-black/10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-6 py-4 font-heading font-semibold text-base text-black hover:bg-black/5 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="px-6 py-4 border-t border-black/10 flex flex-col gap-2 bg-black/[0.02]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-black/50">
                  Region
                </span>
                <span className="font-mono text-xs text-black/70">GMT+0 · Ho, GH</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-black/50">
                  Status
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[rgb(163,230,53)]" />
                  <span className="font-mono text-xs text-black/70">Available</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(TopNav);