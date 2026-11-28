"use client";

import { getCalApi } from "@calcom/embed-react";
import { motion } from "framer-motion";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { useEffect, useState } from "react";

export default function BookingPanel() {
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "project-discussion" });
      cal("ui", {
        styles: { branding: { brandColor: "rgb(255, 87, 51)" } },
        hideEventTypeDetails: false,
      });
    })();
  }, []);

  const openCalPopup = async () => {
    const cal = await getCalApi({ namespace: "project-discussion" });
    cal("modal", {
      calLink: "sloane-jnr/project-discussion",
      config: { layout: "month_view", theme: "light" },
    });
  };

  return (
    <div className="flex flex-col justify-between min-h-[460px] lg:min-h-[520px] p-8 lg:p-12 bg-white border border-[rgb(var(--border))] rounded-lg h-full">
      <div className="flex flex-col gap-6">
        <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[rgb(var(--accent))]">
          Talk it through
        </span>
        <h3 className="font-heading font-normal text-3xl lg:text-4xl text-[rgb(var(--foreground))] leading-tight">
          Book a consultation
        </h3>
      </div>

      <div className="mt-auto pt-12 flex flex-col gap-6">
        <p className="font-body text-sm text-[rgb(var(--muted))] leading-[1.85] max-w-sm">
          Speak directly with our team about your project, scope, and
          approach, no obligation, no sales script.
        </p>

        <motion.button
          onClick={openCalPopup}
          onHoverStart={() => setIsHovering(true)}
          onHoverEnd={() => setIsHovering(false)}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center gap-3 bg-[rgb(var(--foreground))] hover:opacity-90 transition-opacity text-[rgb(var(--background))] font-heading font-bold text-base tracking-wide px-9 py-5 rounded-full overflow-hidden justify-center w-full sm:w-auto"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
            initial={{ x: "-200%" }}
            animate={isHovering ? { x: "200%" } : { x: "-200%" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
          <motion.span
            animate={isHovering ? { rotate: [0, -10, 10, -5, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="relative z-10"
          >
            <PhoneCall className="w-5 h-5" />
          </motion.span>
          <span className="relative z-10">Schedule a call</span>
          <motion.span
            animate={isHovering ? { x: [0, 4, 0] } : {}}
            transition={{ duration: 0.4, repeat: isHovering ? Infinity : 0 }}
            className="relative z-10"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}