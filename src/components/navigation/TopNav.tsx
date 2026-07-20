"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { memo, useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "/#home" },
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Schedule Strategy Call", href: "/#contact" },
  { name: "Get a Quote", href: "/quote" },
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
    href: string,
  ) => {
    setIsMenuOpen(false);

    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const targetPath = path || "/";
      const onHomepage =
        window.location.pathname === "/" || window.location.pathname === "";

      if (onHomepage && targetPath === "/") {
        // Already on the homepage, just scroll, no navigation needed
        e.preventDefault();
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }
      // Otherwise, let the browser navigate normally to "/#hash",
      // which lands on the homepage and jumps to the section correctly
    }
    // Plain page links like "/quote" fall through and navigate normally
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#E8E8E3] border-b border-[#E8E8E3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[64px] flex items-center justify-between">
        {/* Logo */}
        <a href="/#home" onClick={(e) => handleNavClick(e, "/#home")} className="flex items-center gap-2.5">
          <img
            src="/images/samuel-dorkey-logo.png"
            alt="Sloane Dev logo"
            className="w-9 h-9 object-contain"
          />
          <span className="font-body font-extrabold text-base text-[#0D0D0C] tracking-wide">
            Sloane Dev
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-mono text-[13px] font-bold tracking-wide text-[#0D0D0C] hover:text-[#FF5733] transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-panel"
          className="md:hidden w-10 h-10 flex items-center justify-center border border-[#0D0D0C]/15 rounded-full text-[#0D0D0C]"
        >
          {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-[#0D0D0C]/10 bg-[#E8E8E3]"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#0D0D0C]/10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center justify-between px-6 py-4 font-heading font-bold text-base text-[#0D0D0C] hover:text-[#FF5733] transition-colors"
                >
                  {item.name}
                  <ArrowUpRight className="w-4 h-4 opacity-40" />
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(TopNav);