import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  HelpCircle,
  LayoutDashboard,
  Loader2,
  Rocket,
  Store,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY as string;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FormData = {
  projectType: string;
  description: string;
  referenceLink: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  businessName: string;
  contactChannel: string;
  botcheck: string;
};

const initialData: FormData = {
  projectType: "",
  description: "",
  referenceLink: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  businessName: "",
  contactChannel: "",
  botcheck: "",
};

const projectTypes = [
  { value: "website", label: "Business website", icon: LayoutDashboard },
  { value: "webapp", label: "Web app / client portal", icon: LayoutDashboard },
  { value: "ecommerce", label: "E-commerce or POS system", icon: Store },
  { value: "saas", label: "SaaS product", icon: Rocket },
  { value: "unsure", label: "Not sure yet", icon: HelpCircle },
];

const budgetRanges = [
  "Under GH₵5,000",
  "GH₵5,000 – 15,000",
  "GH₵15,000 – 30,000",
  "GH₵30,000 – 60,000",
  "GH₵60,000+",
  "Not sure yet",
];

const timelines = ["1–3 months", "3–6 months", "6+ months / Flexible"];

const TOTAL_STEPS = 4;

const stepMeta = [
  { title: "Project type", hint: "What are you building?" },
  { title: "The details", hint: "Tell us about it" },
  { title: "Scope", hint: "Budget & timeline" },
  { title: "Contact", hint: "Where do we reach you?" },
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---------- motion variants ---------- */

const stepVariants = {
  initial: { opacity: 0, y: 32, filter: "blur(8px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: EASE, staggerChildren: 0.07 },
  },
  exit: {
    opacity: 0,
    y: -24,
    filter: "blur(8px)",
    transition: { duration: 0.28, ease: "easeIn" },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const numberVariants = {
  initial: { y: "60%", opacity: 0 },
  animate: { y: "0%", opacity: 1, transition: { duration: 0.55, ease: EASE } },
  exit: { y: "-60%", opacity: 0, transition: { duration: 0.3, ease: "easeIn" } },
};

/* ---------- small pieces ---------- */

function UnderlineInput({
  id,
  label,
  optional,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  optional?: boolean;
}) {
  return (
    <motion.div variants={itemVariants} className="flex flex-col">
      <label
        htmlFor={id}
        className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0D0D0C]/50"
      >
        {label} {optional && <span className="normal-case">(optional)</span>}
      </label>
      <input
        id={id}
        {...props}
        className="w-full bg-transparent border-b border-[#0D0D0C]/15 py-3.5 font-body text-lg text-[#0D0D0C] placeholder:text-[#0D0D0C]/25 outline-none focus:border-[#FF5733] transition-colors duration-300 rounded-none"
      />
    </motion.div>
  );
}

function Pill({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      type="button"
      variants={itemVariants}
      whileTap={{ scale: 0.96 }}
      onClick={onSelect}
      aria-pressed={selected}
      className={`px-5 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2ED] ${
        selected
          ? "bg-[#0D0D0C] text-[#F4F2ED] shadow-[0_8px_24px_rgba(13,13,12,0.25)]"
          : "bg-transparent text-[#0D0D0C]/70 border border-[#0D0D0C]/15 hover:border-[#0D0D0C]/50 hover:text-[#0D0D0C]"
      }`}
    >
      {children}
    </motion.button>
  );
}

/* ---------- main component ---------- */

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initialData);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const update = (field: keyof FormData, value: string) =>
    setData((prev) => ({ ...prev, [field]: value }));

  const stepIsValid = () => {
    switch (step) {
      case 1:
        return data.projectType !== "";
      case 2:
        return data.description.trim().length > 0;
      case 3:
        return data.budget !== "" && data.timeline !== "";
      case 4:
        return data.name.trim() !== "" && isValidEmail(data.email);
      default:
        return false;
    }
  };

  const goNext = () => {
    if (!stepIsValid()) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    if (data.botcheck !== "") return;
    if (!stepIsValid()) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New quote request: ${data.projectType || "unspecified"}`,
          from_name: data.name,
          project_type: data.projectType,
          description: data.description,
          reference_link: data.referenceLink || "none provided",
          budget: data.budget,
          timeline: data.timeline,
          name: data.name,
          email: data.email,
          business_name: data.businessName || "none provided",
          contact_channel: data.contactChannel || "none provided",
        }),
      });

      const result = await res.json();

      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(result.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  /* ---------- success screen ---------- */

  if (status === "success") {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-[#F4F2ED] px-6 overflow-hidden">
        <BackgroundDecor />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="mx-auto mb-10 w-20 h-20 rounded-full bg-[#FF5733] flex items-center justify-center shadow-[0_20px_60px_rgba(255,87,51,0.35)]"
          >
            <Check className="w-9 h-9 text-[#F4F2ED]" strokeWidth={3} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
            className="font-syne font-normal text-5xl md:text-7xl text-[#0D0D0C] tracking-tight leading-[1.02]"
          >
            Request <span className="text-[#FF5733]">received.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.35 }}
            className="mt-6 font-body text-base text-[#0D0D0C]/60 leading-relaxed max-w-md mx-auto"
          >
            Thanks, {data.name.split(" ")[0] || "there"}. We'll review the
            details and get back to you within 24 hours with a tailored
            estimate.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-12 inline-flex"
          >
            <a
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] uppercase text-[#0D0D0C] hover:text-[#FF5733] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] rounded-sm px-2 py-1"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to home
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  /* ---------- form ---------- */

  return (
    <section className="relative min-h-screen bg-[#F4F2ED] px-6 lg:px-14 py-14 lg:py-0 overflow-hidden">
      <BackgroundDecor />

      <div className="relative z-10 max-w-6xl mx-auto min-h-[calc(100vh-7rem)] lg:min-h-screen flex flex-col lg:grid lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        {/* ---------- left rail ---------- */}
        <aside className="flex flex-col justify-between lg:py-20 lg:sticky lg:top-0 lg:h-screen">
          <div>
            <motion.a
              href="/"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] uppercase text-[#0D0D0C]/50 hover:text-[#FF5733] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </motion.a>

            {/* giant step number */}
            <div className="mt-10 lg:mt-16 overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={step}
                  variants={numberVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="block font-syne font-normal text-[7rem] lg:text-[11rem] leading-[0.85] tracking-tighter text-[#0D0D0C]"
                >
                  {String(step).padStart(2, "0")}
                  <span className="text-[#FF5733]">.</span>
                </motion.span>
              </AnimatePresence>
            </div>

            {/* step list */}
            <ul className="mt-8 lg:mt-12 space-y-0 max-w-xs">
              {stepMeta.map((s, i) => {
                const n = i + 1;
                const isDone = n < step;
                const isCurrent = n === step;
                return (
                  <motion.li
                    key={s.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.45, ease: EASE }}
                    className={`flex items-center gap-4 py-3.5 border-b border-[#0D0D0C]/10 transition-colors duration-300 ${
                      isCurrent ? "text-[#0D0D0C]" : "text-[#0D0D0C]/35"
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] w-6">
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 text-[#FF5733]" strokeWidth={3} />
                      ) : (
                        `0${n}`
                      )}
                    </span>
                    <span className="font-body text-sm font-medium">{s.title}</span>
                    {isCurrent && (
                      <motion.span
                        layoutId="step-dot"
                        className="ml-auto w-2 h-2 rounded-full bg-[#FF5733]"
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                      />
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* progress */}
          <div className="hidden lg:block pb-20">
            <div className="flex justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[#0D0D0C]/40 mb-3">
              <span>Progress</span>
              <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
            </div>
            <div className="h-px bg-[#0D0D0C]/10 relative">
              <motion.div
                className="absolute left-0 top-0 h-px bg-[#FF5733]"
                animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </div>
          </div>
        </aside>

        {/* ---------- form column ---------- */}
        <div className="flex-1 flex flex-col justify-center lg:py-20">
          {/* mobile progress */}
          <div className="lg:hidden mt-8 mb-2">
            <div className="h-px bg-[#0D0D0C]/10 relative">
              <motion.div
                className="absolute left-0 top-0 h-px bg-[#FF5733]"
                animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </div>
          </div>

          <form
            className="mt-8 lg:mt-0"
            onSubmit={(e) => {
              e.preventDefault();
              if (step === TOTAL_STEPS) handleSubmit();
              else goNext();
            }}
          >
            {/* honeypot */}
            <input
              type="text"
              name="botcheck"
              value={data.botcheck}
              onChange={(e) => update("botcheck", e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="absolute -left-[9999px] w-px h-px opacity-0"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              {/* ===== STEP 1 ===== */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <h1
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-syne font-normal text-4xl lg:text-6xl text-[#0D0D0C] tracking-tight leading-[1.02] outline-none mb-10 lg:mb-14"
                  >
                    {stepMeta[0].hint.split(" ").slice(0, -1).join(" ")}{" "}
                    <span className="text-[#FF5733]">
                      {stepMeta[0].hint.split(" ").slice(-1)}
                    </span>
                  </h1>

                  <fieldset>
                    <legend className="sr-only">Project type</legend>
                    <div className="divide-y divide-[#0D0D0C]/10 border-y border-[#0D0D0C]/10">
                      {projectTypes.map(({ value, label, icon: Icon }, i) => {
                        const selected = data.projectType === value;
                        return (
                          <motion.label
                            key={value}
                            variants={itemVariants}
                            className="group relative flex items-center gap-5 lg:gap-7 py-5 lg:py-6 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="projectType"
                              value={value}
                              checked={selected}
                              onChange={(e) => update("projectType", e.target.value)}
                              className="peer sr-only"
                            />
                            {/* hover / selected wash */}
                            <span
                              className={`absolute inset-0 -mx-4 lg:-mx-6 rounded-xl transition-colors duration-300 ${
                                selected
                                  ? "bg-[#FF5733]/[0.07]"
                                  : "group-hover:bg-[#0D0D0C]/[0.03]"
                              }`}
                            />
                            <span
                              className={`relative font-mono text-[11px] tracking-[0.2em] transition-colors duration-300 ${
                                selected ? "text-[#FF5733]" : "text-[#0D0D0C]/30"
                              }`}
                            >
                              0{i + 1}
                            </span>
                            <span
                              className={`relative flex items-center gap-4 font-syne text-xl lg:text-2xl tracking-tight transition-all duration-300 group-hover:translate-x-1.5 ${
                                selected ? "text-[#0D0D0C]" : "text-[#0D0D0C]/55 group-hover:text-[#0D0D0C]"
                              }`}
                            >
                              <Icon
                                className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${
                                  selected ? "text-[#FF5733]" : "text-[#0D0D0C]/25"
                                }`}
                              />
                              {label}
                            </span>
                            <AnimatePresence>
                              {selected && (
                                <motion.span
                                  initial={{ scale: 0, rotate: -45 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  exit={{ scale: 0 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                                  className="relative ml-auto w-8 h-8 rounded-full bg-[#FF5733] flex items-center justify-center"
                                >
                                  <Check className="w-4 h-4 text-[#F4F2ED]" strokeWidth={3} />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </motion.label>
                        );
                      })}
                    </div>
                  </fieldset>
                </motion.div>
              )}

              {/* ===== STEP 2 ===== */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <h1
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-syne font-normal text-4xl lg:text-6xl text-[#0D0D0C] tracking-tight leading-[1.02] outline-none mb-10 lg:mb-14"
                  >
                    Tell us <span className="text-[#FF5733]">about it.</span>
                  </h1>

                  <div className="space-y-10">
                    <motion.div variants={itemVariants} className="flex flex-col">
                      <label
                        htmlFor="description"
                        className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0D0D0C]/50"
                      >
                        What should this project do?
                      </label>
                      <textarea
                        id="description"
                        rows={4}
                        value={data.description}
                        onChange={(e) => update("description", e.target.value)}
                        placeholder="A few sentences is plenty, no need to write a spec."
                        required
                        className="w-full bg-transparent border-b border-[#0D0D0C]/15 py-3.5 font-body text-lg text-[#0D0D0C] placeholder:text-[#0D0D0C]/25 outline-none focus:border-[#FF5733] transition-colors duration-300 resize-none rounded-none"
                      />
                    </motion.div>

                    <UnderlineInput
                      id="referenceLink"
                      type="url"
                      label="Reference link"
                      optional
                      value={data.referenceLink}
                      onChange={(e) => update("referenceLink", e.target.value)}
                      placeholder="https://"
                    />
                  </div>
                </motion.div>
              )}

              {/* ===== STEP 3 ===== */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <h1
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-syne font-normal text-4xl lg:text-6xl text-[#0D0D0C] tracking-tight leading-[1.02] outline-none mb-10 lg:mb-14"
                  >
                    Budget and <span className="text-[#FF5733]">timeline.</span>
                  </h1>

                  <div className="space-y-12">
                    <fieldset>
                      <motion.legend
                        variants={itemVariants}
                        className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0D0D0C]/50 mb-5"
                      >
                        Budget range
                      </motion.legend>
                      <div className="flex flex-wrap gap-3">
                        {budgetRanges.map((range) => (
                          <Pill
                            key={range}
                            selected={data.budget === range}
                            onSelect={() => update("budget", range)}
                          >
                            {range}
                          </Pill>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset>
                      <motion.legend
                        variants={itemVariants}
                        className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0D0D0C]/50 mb-5"
                      >
                        Timeline
                      </motion.legend>
                      <div className="flex flex-wrap gap-3">
                        {timelines.map((t) => (
                          <Pill
                            key={t}
                            selected={data.timeline === t}
                            onSelect={() => update("timeline", t)}
                          >
                            {t}
                          </Pill>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                </motion.div>
              )}

              {/* ===== STEP 4 ===== */}
              {step === 4 && (
                <motion.div
                  key="step-4"
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <h1
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-syne font-normal text-4xl lg:text-6xl text-[#0D0D0C] tracking-tight leading-[1.02] outline-none mb-10 lg:mb-14"
                  >
                    How do we <span className="text-[#FF5733]">reach you?</span>
                  </h1>

                  <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
                    <UnderlineInput
                      id="name"
                      type="text"
                      label="Name"
                      required
                      value={data.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Your full name"
                    />
                    <div>
                      <UnderlineInput
                        id="email"
                        type="email"
                        label="Email"
                        required
                        value={data.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="you@company.com"
                      />
                      <AnimatePresence>
                        {data.email && !isValidEmail(data.email) && (
                          <motion.span
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="block font-mono text-[10px] tracking-wider text-[#FF5733] mt-2"
                          >
                            Please enter a valid email
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                    <UnderlineInput
                      id="businessName"
                      type="text"
                      label="Business name"
                      optional
                      value={data.businessName}
                      onChange={(e) => update("businessName", e.target.value)}
                      placeholder="Company or brand"
                    />
                    <UnderlineInput
                      id="contactChannel"
                      type="text"
                      label="WhatsApp / Phone"
                      optional
                      value={data.contactChannel}
                      onChange={(e) => update("contactChannel", e.target.value)}
                      placeholder="+233 ..."
                    />
                  </div>

                  <AnimatePresence>
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-10"
                      >
                        <p className="font-mono text-[11px] tracking-wide text-[#FF5733]">
                          {errorMsg}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ---------- navigation ---------- */}
            <div className="flex items-center justify-between mt-14 lg:mt-20 pt-8 border-t border-[#0D0D0C]/10">
              {step > 1 ? (
                <motion.button
                  type="button"
                  onClick={goBack}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ x: -4 }}
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[#0D0D0C]/50 hover:text-[#0D0D0C] transition-colors py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] rounded-sm px-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </motion.button>
              ) : (
                <span />
              )}

              <motion.button
                type="submit"
                disabled={!stepIsValid() || status === "submitting"}
                whileHover={stepIsValid() && status !== "submitting" ? { scale: 1.03 } : {}}
                whileTap={stepIsValid() && status !== "submitting" ? { scale: 0.97 } : {}}
                className="group inline-flex items-center gap-3 bg-[#0D0D0C] hover:bg-[#FF5733] disabled:bg-[#0D0D0C]/10 disabled:text-[#0D0D0C]/30 disabled:cursor-not-allowed text-[#F4F2ED] transition-colors duration-300 font-mono text-xs tracking-[0.2em] uppercase font-semibold pl-9 pr-7 py-5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2ED]"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending
                  </>
                ) : step === TOTAL_STEPS ? (
                  <>
                    Get my quote
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- shared background ---------- */

function BackgroundDecor() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {/* subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E4E0D8_1px,transparent_1px),linear-gradient(to_bottom,#E4E0D8_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_90%_70%_at_50%_30%,#000_30%,transparent_100%)] opacity-50" />
      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.5] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E")`,
        }}
      />
      {/* ambient glows */}
      <div className="absolute -top-40 -right-40 w-[34rem] h-[34rem] bg-[#FF5733]/10 rounded-full mix-blend-multiply filter blur-[130px]" />
      <div className="absolute -bottom-40 -left-40 w-[34rem] h-[34rem] bg-[#FF5733]/10 rounded-full mix-blend-multiply filter blur-[130px]" />
    </div>
  );
}