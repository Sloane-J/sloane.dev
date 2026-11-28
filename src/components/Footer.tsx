"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";
import { memo } from "react";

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

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function Footer() {
  return (
    <footer className="bg-[#080807] text-white flex flex-col justify-between overflow-hidden relative border-t border-white/10 pt-10 lg:pt-14">
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 relative z-10 flex flex-col gap-10 lg:gap-12">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/10 pb-8 gap-6">
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight text-white max-w-2xl">
            Let's build your next{" "}
            <span className="text-[rgb(var(--accent))]">big idea.</span>
          </h2>

          <a
            href="/quote"
            className="inline-flex items-center justify-center gap-2 bg-[rgb(var(--accent))] hover:opacity-90 text-white font-mono text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded-full transition-opacity w-fit"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Navigation & Connect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col gap-2">
            <h3 className="font-heading font-bold text-xl tracking-tight text-white">
              Sloane Dev.
            </h3>
            <p className="font-body text-sm text-zinc-400 leading-relaxed max-w-xs">
              Marketing websites that drive growth, web apps, and digital
              platforms crafted with modern engineering.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] tracking-widest uppercase text-zinc-500 mb-3">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.num}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2.5 text-sm text-zinc-300 hover:text-[rgb(var(--accent))] transition-colors"
                  >
                    <span className="font-mono text-xs text-zinc-500">
                      {link.num}
                    </span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-mono text-[11px] tracking-widest uppercase text-zinc-500 mb-3">
              Connect
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-3 py-2.5 rounded-xl bg-zinc-900/60 hover:border-[rgb(var(--accent))]/50 transition-colors"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 group-hover:text-white transition-colors">
                    <social.icon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[rgb(var(--accent))] transition-colors" />
                    {social.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[rgb(var(--accent))] transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 border-t border-white/10">
          <p className="font-mono text-xs text-zinc-500">
            © {new Date().getFullYear()}{" "}
            <a
              href="/"
              className="text-zinc-300 hover:text-[rgb(var(--accent))] transition-colors"
            >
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