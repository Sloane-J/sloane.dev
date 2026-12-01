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
import GhanaClock from "../components/ui/GhanaClock";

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
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/#projects" },
  { name: "Get a quote", href: "/quote" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Footer() {
  return (
    <footer
      // cursor: none stays in effect here on purpose — see global.css.
      className="relative overflow-hidden bg-[#080807] text-white"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-24 lg:pt-40">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.3fr_1fr]">
          {/* Left: headline + CTA, left-aligned */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-start gap-6"
          >
            <div className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-zinc-400">
              <span className="h-1.5 w-1.5" />
              Currently open for new projects
            </div>

            <GhanaClock />

            <h2 className="font-heading font-normal text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Got an idea worth
              <br />
              <span className="text-[rgb(var(--accent))]">building well?</span>
            </h2>

            <a
              href="mailto:samueldorkeyjr@gmail.com"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-3.5 font-body text-sm font-medium text-white transition-colors hover:border-white/40"
            >
              <span>samueldorkeyjr@gmail.com</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Right: nav + socials, stacked as two clear groups */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-10 lg:items-end lg:text-right"
          >
            <div className="flex flex-col gap-3 lg:items-end">
              <span className="font-body text-xs uppercase tracking-[0.2em] text-zinc-500">
                Navigate
              </span>
              <nav aria-label="Footer">
                <ul className="flex flex-col gap-2 lg:items-end">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="font-body text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <span className="font-body text-xs uppercase tracking-[0.2em] text-zinc-500">
                Elsewhere
              </span>
              <div className="flex items-center gap-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-zinc-500 transition-colors hover:text-[rgb(var(--accent))]"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar: just the copyright now, links moved above */}
        <div className="mt-20 border-t border-white/10 pt-6">
          <p className="font-body text-xs text-zinc-500">
            © {new Date().getFullYear()} Sloane Dev. All rights reserved.
          </p>
        </div>
      </div>

      {/* Faint wordmark watermark sitting behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex select-none justify-center overflow-hidden"
      >
        <span
          className="font-heading font-black leading-none text-white/[0.035] whitespace-nowrap"
          style={{ fontSize: "clamp(6rem, 22vw, 18rem)", letterSpacing: "-0.04em" }}
        >
          SLOANE.DEV
        </span>
      </div>
    </footer>
  );
}

export default memo(Footer);