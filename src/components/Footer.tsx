"use client";

import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";
import { memo, useState } from "react";

const socialLinks = [
  { icon: Github, href: "https://github.com/Sloane-J", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com/sloanejnr", label: "Twitter" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/samueldorkey9a88901bb/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:samueldorkeyjr@gmail.com", label: "Email" },
];

const quickLinks = [
  { name: "About", href: "/#about", num: "01" },
  { name: "Services", href: "/#services", num: "02" },
  { name: "Projects", href: "/#projects", num: "03" },
  { name: "Get a quote", href: "/quote", num: "04" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080807] text-white min-h-[80vh] lg:min-h-[85vh] flex flex-col justify-between overflow-hidden relative border-t border-white/5 pt-6 sm:pt-8 lg:pt-10">
      {/* Subtle Background Grid Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 relative z-10 flex flex-col justify-between flex-1 gap-6 lg:gap-8">
        
        {/* Top Header & CTA Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/10 pb-5 lg:pb-6 gap-4 lg:gap-6"
        >
          <motion.div variants={itemVariants} className="max-w-2xl">
            <h2 className="font-heading font-normal text-2xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-white">
              Let's build your next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5733] via-[#ff785a] to-[#FF5733]">
                big idea.
              </span>
            </h2>
          </motion.div>

          <motion.div variants={itemVariants} className="flex-shrink-0">
            <a
              href="/quote"
              className="group relative inline-flex items-center gap-2.5 bg-[#FF5733] text-white font-mono text-[11px] uppercase tracking-widest px-6 py-3 rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,87,51,0.35)]"
            >
              <span className="relative z-10 font-bold">Start a Project</span>
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              <span className="absolute inset-0 bg-white transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0 opacity-10" />
            </a>
          </motion.div>
        </motion.div>

        {/* Navigation & Social Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-2"
        >
          {/* Brand Bio */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-lg sm:text-xl tracking-tight mb-1 text-white">
                Sloane Dev.
              </h3>
              <p className="font-body text-xs text-zinc-400 leading-relaxed max-w-xs">
                Marketing websites that drive growth, web apps, and digital platforms crafted with modern engineering.
              </p>
            </div>
          </motion.div>

          {/* Compact Links */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <h4 className="font-mono text-[10px] tracking-widest uppercase text-zinc-500 mb-2 font-medium">
              Navigation
            </h4>
            <ul className="flex flex-col gap-1.5">
              {quickLinks.map((link) => (
                <li key={link.num}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors text-xs font-medium"
                  >
                    <span className="font-mono text-[10px] text-zinc-600 group-hover:text-[#FF5733] transition-colors">
                      {link.num}
                    </span>
                    <span className="relative">
                      {link.name}
                      <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#FF5733] transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <h4 className="font-mono text-[10px] tracking-widest uppercase text-zinc-500 mb-2 font-medium">
              Connect
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {socialLinks.map((social, i) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredSocial(i)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  className="group flex items-center justify-between p-2 rounded-md bg-zinc-900/40 border border-white/5 hover:border-[#FF5733]/40 hover:bg-zinc-900 transition-all duration-300"
                >
                  <div className="flex items-center gap-2">
                    <social.icon
                      className={`w-3.5 h-3.5 transition-colors duration-300 ${
                        hoveredSocial === i ? "text-[#FF5733]" : "text-zinc-400"
                      }`}
                    />
                    <span className="font-mono text-[11px] text-zinc-300 group-hover:text-white transition-colors">
                      {social.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-zinc-600 group-hover:text-[#FF5733] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright & Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 border-t border-white/10 relative z-20">
          <p className="font-mono text-[10px] text-zinc-500 tracking-wide text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <a href="/" className="text-zinc-300 hover:text-[#FF5733] transition-colors">
              Sloane Dev.
            </a>{" "}
            All rights reserved.
          </p>
        </div>
      </div>

      {/* Inline Vector Wordmark with Vertical Linear Gradient */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-[calc(100%+2.5rem)] sm:w-[calc(100%+4rem)] lg:w-[calc(100%+5rem)] -mx-5 sm:-mx-8 lg:-mx-10 pointer-events-none select-none overflow-hidden mt-4 relative z-10 flex justify-center items-end"
      >
        <svg
          viewBox="0 0 1000 100"
          className="w-full h-auto max-h-[30vh] sm:max-h-[35vh] object-bottom"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="sloaneGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <text
            x="50%"
            y="95"
            textAnchor="middle"
            fill="url(#sloaneGradient)"
            className="font-heading font-black text-[125px]"
            letterSpacing="-0.04em"
          >
            SLOANE.DEV
          </text>
        </svg>
      </motion.div>
    </footer>
  );
}

export default memo(Footer);