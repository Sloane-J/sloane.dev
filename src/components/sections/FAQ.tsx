"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { memo, useState } from "react";

const faqs = [
  {
    q: "How do you price a project?",
    a: "Every project is scoped into clear tiers based on what you actually need, whether that's a website, a web app, an e-commerce platform, or a full SaaS product. You'll get an itemized estimate upfront, never a single vague number.",
  },
  {
    q: "How does payment work?",
    a: "Every project follows a milestone-based payment structure. A 30% deposit secures the start of development. 40% is due once the site is live, staged, and approved. The remaining 30% is payable upon final sign-off and launch. Each payment is tied to tangible progress you've reviewed.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends entirely on scope. A simple site can ship in one to two weeks. A full e-commerce or POS platform usually takes several weeks to a few months. Once we understand your needs, we'll give you a realistic timeline you can plan around.",
  },
  {
    q: "Can I request changes after the project is delivered?",
    a: "Small fixes and adjustments during handover are expected. Beyond that, we offer ongoing maintenance and new feature work as a separate, clearly scoped engagement.",
  },
  {
    q: "Do you work with clients outside Ghana?",
    a: "Yes. We work with clients wherever they are. Calls and communication are scheduled around a shared timezone window, and everything from proposals to delivery happens remotely.",
  },
  {
    q: "What if I'm not sure exactly what I need yet?",
    a: "That's completely fine, most projects start that way. Book a free consultation and we'll help turn a rough idea into a clear, scoped plan before anything is priced.",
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
    <section id="faq" className="bg-[#080807]/95 py-14 sm:py-20 lg:py-24 px-6 lg:px-10">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 sm:gap-12 lg:gap-20">
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-3 sm:gap-6 lg:sticky lg:top-32"
          >
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Questions worth
              <br />
              answering upfront.
            </h2>
            <p className="font-body text-sm sm:text-base text-zinc-500 leading-relaxed max-w-sm mt-1 sm:mt-2">
              Didn't find what you're looking for?{" "}
              <a
                href="#contact"
                className="text-[#FF5733] hover:text-white transition-colors underline underline-offset-4 decoration-[#FF5733]/30 hover:decoration-white"
              >
                Get in touch
              </a>
              , we answer quickly.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`border rounded-xl sm:rounded-2xl overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "bg-[#1e1e1e]/20 border-[#1e1e1e]"
                    : "bg-transparent border-[#1e1e1e]/50 hover:border-[#1e1e1e]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex items-center justify-between gap-3 sm:gap-6 p-4 sm:p-6 lg:p-8 text-left group"
                >
                  <span className="font-heading font-bold text-sm sm:text-lg lg:text-xl text-white group-hover:text-[#FF5733] transition-colors">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{
                      rotate: isOpen ? 45 : 0,
                      backgroundColor: isOpen ? "#FF5733" : "rgba(0, 0, 0, 0)",
                      borderColor: isOpen ? "#FF5733" : "#242424",
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex-shrink-0 w-7 h-7 sm:w-10 sm:h-10 flex items-center justify-center border rounded-full transition-colors group-hover:border-[#FF5733]/40"
                  >
                    <Plus
                      className={`w-3.5 h-3.5 sm:w-5 sm:h-5 transition-colors ${
                        isOpen ? "text-[#080807]" : "text-zinc-400 group-hover:text-[#FF5733]"
                      }`}
                    />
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
                      <p className="font-body text-sm sm:text-base text-zinc-400 leading-[1.7] sm:leading-[1.8] pb-5 sm:pb-8 px-4 sm:px-6 lg:px-8 pr-8 sm:pr-12 max-w-2xl">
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