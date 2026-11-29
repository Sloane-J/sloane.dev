"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo, useEffect, useState } from "react";

const navItems = [
  { name: "Work", href: "/case-studies" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
  { name: "Quote", href: "/quote" },
];

// Shared by the brand and the nav links so they always match
const navText =
  "font-heading font-bold text-sm sm:text-base tracking-wide uppercase text-black";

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
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;

    const targetPath = href.slice(0, hashIndex) || "/";
    const id = href.slice(hashIndex + 1);
    const currentPath = window.location.pathname;

    if (currentPath === targetPath || (targetPath === "/" && currentPath === "")) {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const pillBase =
    "inline-flex items-center rounded-full bg-white px-4 py-2 font-heading font-bold text-sm uppercase tracking-wide text-black shadow-sm transition-shadow";
  // Thin ring while the menu is open so the white pills stay visible on the white panel
  const pillOpen = isMenuOpen ? " ring-1 ring-black/10" : "";

  return (
    <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between gutter pt-6 lg:pt-8">
      {/* Brand - desktop */}
      <a href="/" className={`hidden sm:inline ${navText}`}>
        sloane.dev
      </a>

      {/* Desktop nav links */}
      <nav aria-label="Primary" className="hidden sm:block">
        <ul className="flex items-center gap-5 sm:gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`${navText} hover:text-[rgb(var(--accent))] transition-colors`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile: two pills - name + menu toggle (above the panel) */}
      <div className="relative z-10 flex sm:hidden items-center justify-between w-full gap-3">
        <a href="/" className={`${pillBase}${pillOpen}`}>
          sloane.dev
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-panel"
          className={`${pillBase}${pillOpen}`}
        >
          {isMenuOpen ? "•Close" : "•Menu"}
        </button>
      </div>

      {/* Mobile menu: half-page white panel, no dividers */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Dimmed area below the panel; tap to close */}
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-0 bg-black/20 sm:hidden"
              aria-hidden="true"
            />

            <motion.div
              key="mobile-nav-panel"
              id="mobile-nav-panel"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
              className="fixed top-0 left-0 right-0 z-0 h-[50dvh] bg-white sm:hidden flex flex-col justify-between overflow-y-auto px-6 pb-8 pt-24"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="font-heading font-bold text-3xl uppercase tracking-wide text-black hover:text-[rgb(var(--accent))] transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </nav>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[10px] tracking-[0.2em] uppercase text-black/50">
                    Region
                  </span>
                  <span className="font-mono font-bold text-xs uppercase text-black/70">
                    GMT+0 · Accra, GH
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[10px] tracking-[0.2em] uppercase text-black/50">
                    Status
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--accent))]" />
                    <span className="font-mono font-bold text-xs uppercase text-black/70">
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(TopNav);