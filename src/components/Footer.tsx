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
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-16 px-5 pb-16 pt-24 text-center sm:px-8 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-24 lg:pt-40">
        {/* Availability line */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-zinc-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--accent))]" />
          Currently open for new projects
        </motion.div>

        {/* Giant, centered callout */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-heading font-normal text-5xl leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Got an idea worth
          <br />
          <span className="text-[rgb(var(--accent))]">building well?</span>
        </motion.h2>

        {/* Single primary CTA, no clutter around it */}
        <motion.a
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          href="mailto:samueldorkeyjr@gmail.com"
          className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-3.5 font-body text-sm font-medium text-white transition-colors hover:border-white/40"
        >
          <span>samueldorkeyjr@gmail.com</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>

        {/* Socials as a quiet inline row, not a grid of boxes */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-center gap-6"
        >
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
        </motion.div>
      </div>

      {/* Bottom bar: quick links + copyright, kept small and out of the way */}
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-5 py-6 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left lg:px-10">
          <p className="font-body text-xs text-zinc-500">
            © {new Date().getFullYear()} Sloane Dev. All rights reserved.
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-body text-xs text-zinc-500 transition-colors hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Faint wordmark watermark sitting behind everything, instead of
         a loud inline SVG banner — ambient rather than attention-grabbing */}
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