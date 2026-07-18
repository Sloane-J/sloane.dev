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
  { name: "About", href: "#about", num: "01" },
  { name: "Services", href: "#services", num: "02" },
  { name: "Projects", href: "#projects", num: "03" },
  { name: "Get a quote", href: "/quote", num: "04" },
];

function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080807]/95 px-6 lg:px-10 pb-12 pt-4">
      {/* Structural Grid, edge to edge, no width cap */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border border-[#1a1a1a] min-h-[440px] lg:min-h-[380px]">
        {/* Left Column, Brand */}
        <div className="lg:col-span-5 p-8 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1a1a1a]">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
              007 / Brand
            </span>

            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {["Sloane", "Dev."].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.08,
                    ease: [0.25, 0.4, 0.25, 1],
                  }}
                  className="font-heading font-extrabold text-4xl lg:text-5xl text-white leading-none"
                >
                  {i === 0 ? (
                    <span className="text-[#FF5733]">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </div>

            <p className="font-body text-base text-[#666] leading-[1.85] max-w-md mt-2">
              We build full stack software, from storefronts and dashboards
              to internal tools, with the same care whether the project is
              small or complex.
            </p>
          </div>

          {/* Availability status, fills the previously empty bottom space */}
          <div className="mt-10 flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733] animate-pulse" />
            <span className="font-mono text-[12px] tracking-[0.15em] uppercase text-zinc-400">
              Available for new projects
            </span>
          </div>
        </div>

        {/* Center Column, Navigation */}
        <div className="lg:col-span-3 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1a1a1a]">
          <div className="p-6 border-b border-[#1a1a1a]">
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-zinc-400">
              Navigation
            </span>
          </div>
          <div className="flex flex-col divide-y divide-[#1a1a1a] flex-1">
            {quickLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="group flex items-center justify-between p-6 hover:bg-[#0d0d0c] transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[12px] text-zinc-400 group-hover:text-[#FF5733]/50 transition-colors">
                    {link.num}
                  </span>
                  <span className="font-heading font-bold text-base text-white group-hover:text-[#FF5733] transition-colors">
                    {link.name}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#222] group-hover:text-[#FF5733]/60 transition-colors transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Column, Social */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div className="p-6 border-b border-[#1a1a1a] flex items-center justify-between">
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-zinc-400">
              Find us
            </span>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-[#1a1a1a] border-b border-[#1a1a1a] lg:border-b-0 flex-1">
            {socialLinks.map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onHoverStart={() => setHoveredSocial(i)}
                onHoverEnd={() => setHoveredSocial(null)}
                className="group relative flex flex-col justify-between p-6 hover:bg-[#0d0d0c] transition-colors overflow-hidden min-h-[120px]"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF5733]/5 to-transparent -skew-x-12"
                  initial={{ x: "-200%" }}
                  animate={hoveredSocial === i ? { x: "200%" } : { x: "-200%" }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />

                <div className="flex items-center justify-between w-full">
                  <div className="w-8 h-8 flex items-center justify-center border border-[#1a1a1a] group-hover:border-[#FF5733]/30 bg-[#080807] transition-colors rounded-sm">
                    <social.icon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#FF5733] transition-colors" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#222] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <span className="font-mono text-sm text-[#555] group-hover:text-white transition-colors block mt-4">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group w-full p-5 bg-[#0d0d0c] hover:bg-[#121211] border-t border-[#1a1a1a] flex items-center justify-between transition-colors font-mono text-[12px] tracking-[0.2em] uppercase text-[#555] hover:text-[#FF5733]"
          >
            <span>Back to top</span>
            <div className="w-7 h-7 flex items-center justify-center border border-[#1a1a1a] group-hover:border-[#FF5733]/30 rounded-sm transition-colors">
              <ArrowUp className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#FF5733] transition-colors" />
            </div>
          </button>
        </div>
      </div>

      {/* Ground-level Meta Information, edge to edge to match */}
      <div className="w-full mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 px-2">
        <p className="font-mono text-[12px] tracking-wide text-zinc-400">
          © {new Date().getFullYear()} Sloane Dev
        </p>
        <div className="flex items-center gap-6 font-mono text-[12px]">
          <a
            href="#"
            className="text-zinc-400 hover:text-[#FF5733] transition-colors tracking-wide"
          >
            Privacy Policy
          </a>
          <span className="text-[#1a1a1a] select-none">/</span>
          <a
            href="#"
            className="text-zinc-400 hover:text-[#FF5733] transition-colors tracking-wide"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);