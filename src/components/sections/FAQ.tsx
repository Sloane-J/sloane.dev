"use client";

import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How do you price a project?",
    a: "We scope work into clear tiers based on what the project actually needs, a website, a web app, an e-commerce platform, or a full SaaS product. You'll get an itemized estimate before any work starts, not a single vague number.",
  },
  {
    q: "Do you require a deposit?",
    a: "Yes, most projects start with a deposit before development begins, with the remainder tied to agreed milestones rather than paid all at once at the end.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends entirely on scope. A simple site can ship in one to two weeks, a full e-commerce or POS platform usually takes several weeks to a few months. We'll give you a realistic timeline once we understand what you need.",
  },
  {
    q: "Can I request changes after the project is delivered?",
    a: "Small fixes and adjustments are expected during handover. Beyond that, we're happy to take on ongoing maintenance or new feature work as a separate, clearly scoped engagement.",
  },
  {
    q: "Do you work with clients outside Ghana?",
    a: "Yes, we work with clients wherever they are. Calls and communication are scheduled around a shared timezone window, and everything from proposals to delivery happens remotely.",
  },
  {
    q: "What if I'm not sure exactly what I need yet?",
    a: "That's fine, most projects start that way. Book a free consultation and we'll help turn a rough idea into a clear, scoped plan before anything is priced.",
  },
];

const contentVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: "auto", opacity: 1 },
};

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="bg-[#080807]/95 py-24 px-6 lg:px-10">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6 lg:sticky lg:top-32"
          >
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
              008 / FAQ
            </span>
            <h2 className="font-heading font-extrabold text-4xl lg:text-5xl text-white leading-tight">
              Questions worth
              <br />
              answering upfront.
            </h2>
            <p className="font-body text-base text-zinc-500 leading-relaxed max-w-sm mt-2">
              Didn't find what you're looking for?{" "}
              <a href="#contact" className="text-[#FF5733] hover:text-white transition-colors underline underline-offset-4 decoration-[#FF5733]/30 hover:decoration-white">
                Get in touch
              </a>
              , we answer quickly.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                  isOpen ? "bg-[#1e1e1e]/20 border-[#1e1e1e]" : "bg-transparent border-[#1e1e1e]/50 hover:border-[#1e1e1e]"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex items-center justify-between gap-6 p-6 lg:p-8 text-left group"
                >
                  <span className="font-heading font-bold text-lg lg:text-xl text-white group-hover:text-[#FF5733] transition-colors">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{
                      rotate: isOpen ? 45 : 0,
                      backgroundColor: isOpen ? "#FF5733" : "rgba(0, 0, 0, 0)",
                      borderColor: isOpen ? "#FF5733" : "#242424"
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center border rounded-full transition-colors group-hover:border-[#FF5733]/40"
                  >
                    <Plus className={`w-5 h-5 transition-colors ${isOpen ? "text-[#080807]" : "text-zinc-400 group-hover:text-[#FF5733]"}`} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      key="content"
                      variants={contentVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-base text-zinc-400 leading-[1.8] pb-8 px-6 lg:px-8 pr-12 max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(FAQ);