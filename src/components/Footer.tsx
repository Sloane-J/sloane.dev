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

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  },
});

function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  return (
    <footer className="bg-[#080807] text-white pt-16 sm:pt-24 lg:pt-32 pb-8 sm:pb-10 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Large Brand Heading */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-8xl leading-[1.15] sm:leading-[1.1] tracking-tight max-w-5xl"
          >
            Let's build your next <br />
            <span className="text-[#FF5733]">big idea.</span>
          </motion.h2>
        </div>

        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-20 mb-12 sm:mb-16 lg:mb-20">
          {/* Brand Info */}
          <motion.div
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl lg:text-3xl mb-3 sm:mb-6">
                Sloane Dev.
              </h3>
              <p className="font-body text-sm sm:text-base lg:text-lg text-zinc-500 leading-relaxed max-w-md">
                We build for businesses of all kinds. Marketing websites that drive growth, powerful internal tools that keep operations running, and everything in between. Every project, big or small, gets the same level of care and craft.
              </p>
            </div>
          </motion.div>

          {/* Navigation + Social, side by side even on mobile */}
          <motion.div
            variants={fadeUp(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 grid grid-cols-2 gap-6 sm:gap-10"
          >
            {/* Navigation */}
            <div>
              <h4 className="font-mono text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase text-zinc-500 mb-4 sm:mb-8">
                Navigation
              </h4>
              <ul className="flex flex-col gap-3 sm:gap-6">
                {quickLinks.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="group flex items-center gap-2 sm:gap-4 text-zinc-300 hover:text-white transition-colors text-sm sm:text-lg font-heading font-medium"
                    >
                      <span className="font-mono text-[10px] sm:text-xs text-zinc-600 group-hover:text-[#FF5733] transition-colors">
                        {link.num}
                      </span>
                      <span className="truncate">{link.name}</span>
                      <ArrowUpRight className="hidden sm:block w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-[#FF5733] flex-shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-mono text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase text-zinc-500 mb-4 sm:mb-8">
                Find Us
              </h4>
              <ul className="flex flex-col gap-3 sm:gap-6">
                {socialLinks.map((social, i) => (
                  <li key={i}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHoveredSocial(i)}
                      onMouseLeave={() => setHoveredSocial(null)}
                      className="group flex items-center gap-2 sm:gap-4 text-zinc-300 hover:text-white transition-colors text-sm sm:text-lg font-heading font-medium"
                    >
                      <span
                        className={`p-1.5 sm:p-2 rounded-md sm:rounded-lg bg-[#141414] transition-colors duration-300 flex-shrink-0 ${
                          hoveredSocial === i ? "bg-[#FF5733]" : ""
                        }`}
                      >
                        <social.icon
                          className={`w-3.5 h-3.5 sm:w-5 sm:h-5 transition-colors duration-300 ${
                            hoveredSocial === i ? "text-white" : "text-zinc-400"
                          }`}
                        />
                      </span>
                      <span className="truncate">{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Meta Bar */}
        <motion.div
          variants={fadeUp(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-[#1a1a1a] pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6"
        >
          <p className="font-mono text-xs sm:text-sm tracking-wide text-zinc-500 text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <a
              href="/"
              className="underline text-[#FF5733] transition-colors"
            >
              Sloane Dev.
            </a>{" "}
            All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default memo(Footer);