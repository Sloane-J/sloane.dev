"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Mail, Clock, Phone } from "lucide-react";
import BookingPanel from "./BookingPanel";
import QuotePanel from "./QuotePanel";
import ContactInfoCard from "./ContactInfoCard";

const CONTACT_EMAIL = "samueldorkeyjr@gmail.com";
const CONTACT_PHONE = "+233 25 777 4919";

function ContactSection() {
  return (
    <section
      id="contact"
      className="min-h-[100dvh] flex flex-col justify-center bg-[#F4F2ED] px-6 lg:px-10 py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-14">
        <div className="flex items-center justify-between pb-6 border-b border-[#E4E0D8]">
          <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
            006 / Contact
          </span>
          <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#8A8579]">
            Start a project
          </span>
        </div>

        <div className="flex flex-col gap-6 max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="font-heading font-extrabold text-[clamp(2.2rem,5.5vw,4.2rem)] text-[#0D0D0C] leading-[1.05] tracking-tight"
          >
            Ready to build
            <br />
            <span className="text-[#FF5733]">something real?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="font-body text-base lg:text-lg text-[#4B4842] leading-[1.85]"
          >
            If you're exploring how we can help, write to us. We answer
            quickly and keep things clear from day one.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-[280px_1fr_1fr] gap-5 items-stretch"
        >
          <div className="flex flex-col gap-6 justify-center p-2">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.1em] text-[#8A8579]">
                <Phone className="w-3.5 h-3.5" />
                {CONTACT_PHONE}
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-heading font-extrabold text-xl lg:text-2xl text-[#0D0D0C] hover:text-[#FF5733] transition-colors break-all"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <ContactInfoCard />

            <div className="flex flex-col gap-1 pt-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] uppercase text-[#8A8579]">
                <Clock className="w-3.5 h-3.5" />
                Office
              </span>
              <span className="font-body text-sm text-[#4B4842] pl-[22px]">
                Monday, Friday | 9AM, 5PM
              </span>
              <span className="font-body text-sm text-[#8A8579] pl-[22px]">
                Sat, Sun: Closed
              </span>
            </div>
          </div>

          <BookingPanel />
          <QuotePanel />
        </motion.div>
      </div>
    </section>
  );
}

export default memo(ContactSection);