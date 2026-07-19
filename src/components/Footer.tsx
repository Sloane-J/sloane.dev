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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080807] text-white pt-32 pb-10 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Large Brand Heading */}
        <div className="mb-24">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[#FF5733] font-mono text-sm tracking-[0.3em] uppercase block mb-6"
          >
            007 / Brand
          </motion.span>
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-heading font-extrabold text-5xl lg:text-8xl leading-[1.1] tracking-tight max-w-5xl"
          >
            Let's build your next <br />
            <span className="text-zinc-500">big idea.</span>
          </motion.h2>
        </div>

        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          
          {/* Brand Info */}
          <motion.div 
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-heading font-bold text-3xl mb-6">Sloane Dev.</h3>
              <p className="font-body text-lg text-zinc-500 leading-relaxed max-w-md">
                We build full stack software, from storefronts and dashboards
                to internal tools, with the same care whether the project is
                small or complex.
              </p>
            </div>
            
          </motion.div>

          {/* Navigation Links */}
          <motion.div 
            variants={fadeUp(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <h4 className="font-mono text-sm tracking-[0.2em] uppercase text-zinc-500 mb-8">
              Navigation
            </h4>
            <ul className="flex flex-col gap-6">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-4 text-zinc-300 hover:text-white transition-colors text-lg font-heading font-medium"
                  >
                    <span className="font-mono text-xs text-zinc-600 group-hover:text-[#FF5733] transition-colors">
                      {link.num}
                    </span>
                    {link.name}
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-[#FF5733]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            variants={fadeUp(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <h4 className="font-mono text-sm tracking-[0.2em] uppercase text-zinc-500 mb-8">
              Find Us
            </h4>
            <ul className="flex flex-col gap-6">
              {socialLinks.map((social, i) => (
                <li key={i}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredSocial(i)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    className="group flex items-center gap-4 text-zinc-300 hover:text-white transition-colors text-lg font-heading font-medium"
                  >
                    <span className={`p-2 rounded-lg bg-[#141414] transition-colors duration-300 ${hoveredSocial === i ? 'bg-[#FF5733]' : ''}`}>
                      <social.icon className={`w-5 h-5 transition-colors duration-300 ${hoveredSocial === i ? 'text-white' : 'text-zinc-400'}`} />
                    </span>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Meta Bar */}
        <motion.div 
          variants={fadeUp(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-[#1a1a1a] pt-8 flex flex-col sm:flex-row justify-between items-center gap-6"
        >
          <p className="font-mono text-sm tracking-wide text-zinc-500">
            © {new Date().getFullYear()} Sloane Dev. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 font-mono text-sm tracking-[0.1em] uppercase text-zinc-500 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#141414] group-hover:bg-[#FF5733] transition-colors duration-300">
              <ArrowUp className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
            </div>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}

export default memo(Footer);