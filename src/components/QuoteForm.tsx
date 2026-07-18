import {
  ArrowLeft,
  ArrowRight,
  Check,
  HelpCircle,
  LayoutDashboard,
  Loader2,
  Rocket,
  ShoppingCart,
  Store,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY as string;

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
  botcheck: string; // honeypot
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

const timelines = [
  "ASAP / within a month",
  "1–3 months",
  "Flexible / no rush",
];

const TOTAL_STEPS = 4;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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
    if (data.botcheck !== "") return; // honeypot triggered, silently drop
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

  if (status === "success") {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-[#F4F2ED] px-6 overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#E4E0D8_1px,transparent_1px),linear-gradient(to_bottom,#E4E0D8_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_40%,transparent_100%)] opacity-60" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-[#FBEEE0] rounded-full mix-blend-multiply filter blur-3xl opacity-80" />
        </div>

        <div className="relative z-10 w-full max-w-md bg-white p-10 rounded-3xl shadow-xl shadow-[#0D0D0C]/[0.03] border border-[#E4E0D8] text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-[#FBEEE0] border-4 border-white shadow-sm flex items-center justify-center">
            <Check className="w-8 h-8 text-[#FF5733]" />
          </div>
          <h1 className="font-heading font-extrabold text-3xl text-[#0D0D0C]">
            Request received
          </h1>
          <p className="font-body text-sm text-[#4B4842] leading-relaxed">
            Thanks, {data.name.split(" ")[0] || "there"}. I'll review the
            details and get back to you within 24 hours with a tailored
            estimate.
          </p>
          <div className="pt-4 border-t border-[#E4E0D8] w-full">
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 font-mono text-[12px] tracking-[0.15em] uppercase text-[#FF5733] hover:text-[#92400E] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to home
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen bg-[#F4F2ED] flex flex-col justify-center px-6 lg:px-10 py-16 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E4E0D8_1px,transparent_1px),linear-gradient(to_bottom,#E4E0D8_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_40%,transparent_100%)] opacity-60" />
        {/* Ambient glows */}
        <div className="absolute -top-32 -right-32 w-[30rem] h-[30rem] bg-[#FBEEE0] rounded-full mix-blend-multiply filter blur-3xl opacity-70" />
        <div className="absolute -bottom-32 -left-32 w-[30rem] h-[30rem] bg-[#FBEEE0] rounded-full mix-blend-multiply filter blur-3xl opacity-70" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-[#0D0D0C]/[0.03] border border-[#E4E0D8]">
        {/* Top bar */}
        <div className="flex items-center justify-between pb-6 mb-8">
          <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733] font-semibold">
            Get a quote
          </span>
          <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#8A8579]">
            Step {step} / {TOTAL_STEPS}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-[#F4F2ED] rounded-full mb-10 overflow-hidden shadow-inner">
          <div
            className="h-full bg-[#FF5733] transition-all duration-500 ease-out relative"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          >
            <div className="absolute inset-0 bg-white/20" />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (step === TOTAL_STEPS) handleSubmit();
            else goNext();
          }}
        >
          {/* Honeypot, hidden from real users */}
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

          {/* Step 1 */}
          {step === 1 && (
            <fieldset className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <legend className="sr-only">What are you looking for?</legend>
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-heading font-extrabold text-2xl lg:text-3xl text-[#0D0D0C] outline-none"
              >
                What are you looking for?
              </h1>
              <div className="grid sm:grid-cols-2 gap-4">
                {projectTypes.map(({ value, label, icon: Icon }) => (
                  <label key={value} className="relative flex cursor-pointer group">
                    <input
                      type="radio"
                      name="projectType"
                      value={value}
                      checked={data.projectType === value}
                      onChange={(e) => update("projectType", e.target.value)}
                      className="peer sr-only"
                    />
                    <div className="w-full flex items-center gap-4 p-5 border border-[#E4E0D8] rounded-xl bg-white hover:border-[#FF5733]/40 hover:bg-[#FBEEE0]/30 peer-checked:border-[#FF5733] peer-checked:bg-[#FBEEE0]/50 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FF5733] transition-all duration-200">
                      <div className="p-2 rounded-lg bg-[#F4F2ED] peer-checked:bg-white text-[#8A8579] group-hover:text-[#FF5733] peer-checked:text-[#FF5733] transition-colors">
                        <Icon className="w-5 h-5 flex-shrink-0" />
                      </div>
                      <span className="font-body font-medium text-sm text-[#0D0D0C]">
                        {label}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-heading font-extrabold text-2xl lg:text-3xl text-[#0D0D0C] outline-none"
              >
                Tell me about it
              </h1>
              <div className="flex flex-col gap-3">
                <label htmlFor="description" className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium">
                  What should this project do?
                </label>
                <textarea
                  id="description"
                  rows={5}
                  value={data.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="A few sentences is plenty, no need to write a spec."
                  className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-[#FAFAFA] font-body text-sm text-[#0D0D0C] placeholder:text-[#B0AA9E] focus:outline-none focus:border-[#FF5733] focus:ring-4 focus:ring-[#FF5733]/10 focus:bg-white transition-all resize-none shadow-sm shadow-[#0D0D0C]/[0.01]"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="referenceLink" className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium">
                  Existing site or reference link (optional)
                </label>
                <input
                  id="referenceLink"
                  type="url"
                  value={data.referenceLink}
                  onChange={(e) => update("referenceLink", e.target.value)}
                  placeholder="https://"
                  className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-[#FAFAFA] font-body text-sm text-[#0D0D0C] placeholder:text-[#B0AA9E] focus:outline-none focus:border-[#FF5733] focus:ring-4 focus:ring-[#FF5733]/10 focus:bg-white transition-all shadow-sm shadow-[#0D0D0C]/[0.01]"
                />
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-heading font-extrabold text-2xl lg:text-3xl text-[#0D0D0C] outline-none"
              >
                Budget and timeline
              </h1>

              <fieldset className="flex flex-col gap-4">
                <legend className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium mb-2">
                  Budget range
                </legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {budgetRanges.map((range) => (
                    <label key={range} className="relative flex cursor-pointer group">
                      <input
                        type="radio"
                        name="budget"
                        value={range}
                        checked={data.budget === range}
                        onChange={(e) => update("budget", e.target.value)}
                        className="peer sr-only"
                      />
                      <div className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-white hover:border-[#FF5733]/40 hover:bg-[#FBEEE0]/30 peer-checked:border-[#FF5733] peer-checked:bg-[#FBEEE0]/50 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FF5733] transition-all duration-200 text-center">
                        <span className="font-body font-medium text-sm text-[#0D0D0C]">{range}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-4">
                <legend className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium mb-2">
                  Timeline
                </legend>
                <div className="grid sm:grid-cols-3 gap-3">
                  {timelines.map((t) => (
                    <label key={t} className="relative flex cursor-pointer group">
                      <input
                        type="radio"
                        name="timeline"
                        value={t}
                        checked={data.timeline === t}
                        onChange={(e) => update("timeline", e.target.value)}
                        className="peer sr-only"
                      />
                      <div className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-white hover:border-[#FF5733]/40 hover:bg-[#FBEEE0]/30 peer-checked:border-[#FF5733] peer-checked:bg-[#FBEEE0]/50 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FF5733] transition-all duration-200 text-center">
                        <span className="font-body font-medium text-sm text-[#0D0D0C]">{t}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-heading font-extrabold text-2xl lg:text-3xl text-[#0D0D0C] outline-none"
              >
                How should I reach you?
              </h1>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-3">
                  <label htmlFor="name" className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={data.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-[#FAFAFA] font-body text-sm text-[#0D0D0C] focus:outline-none focus:border-[#FF5733] focus:ring-4 focus:ring-[#FF5733]/10 focus:bg-white transition-all shadow-sm shadow-[#0D0D0C]/[0.01]"
                    required
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="email" className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => update("email", e.target.value)}
                    className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-[#FAFAFA] font-body text-sm text-[#0D0D0C] focus:outline-none focus:border-[#FF5733] focus:ring-4 focus:ring-[#FF5733]/10 focus:bg-white transition-all shadow-sm shadow-[#0D0D0C]/[0.01]"
                    required
                  />
                  {data.email && !isValidEmail(data.email) && (
                    <span className="font-mono text-[11px] text-[#FF5733] mt-1">
                      Please enter a valid email
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="businessName" className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium">
                    Business name <span className="lowercase text-[#B0AA9E]">(optional)</span>
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    value={data.businessName}
                    onChange={(e) => update("businessName", e.target.value)}
                    className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-[#FAFAFA] font-body text-sm text-[#0D0D0C] focus:outline-none focus:border-[#FF5733] focus:ring-4 focus:ring-[#FF5733]/10 focus:bg-white transition-all shadow-sm shadow-[#0D0D0C]/[0.01]"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="contactChannel" className="font-mono text-[12px] tracking-[0.15em] uppercase text-[#8A8579] font-medium">
                    WhatsApp / Phone <span className="lowercase text-[#B0AA9E]">(optional)</span>
                  </label>
                  <input
                    id="contactChannel"
                    type="text"
                    value={data.contactChannel}
                    onChange={(e) => update("contactChannel", e.target.value)}
                    className="w-full p-4 border border-[#E4E0D8] rounded-xl bg-[#FAFAFA] font-body text-sm text-[#0D0D0C] focus:outline-none focus:border-[#FF5733] focus:ring-4 focus:ring-[#FF5733]/10 focus:bg-white transition-all shadow-sm shadow-[#0D0D0C]/[0.01]"
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                  <p className="font-mono text-[12px] text-red-600">{errorMsg}</p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-6 border-t border-[#E4E0D8]">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.1em] uppercase text-[#8A8579] hover:text-[#0D0D0C] transition-colors py-3"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              disabled={!stepIsValid() || status === "submitting"}
              className="inline-flex items-center gap-2 bg-[#FF5733] hover:bg-[#92400E] disabled:bg-[#FF5733]/50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#FF5733]/20 hover:shadow-[#FF5733]/40 hover:-translate-y-0.5 disabled:shadow-none disabled:transform-none text-white font-heading font-bold text-sm tracking-wide px-8 py-4 rounded-xl"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : step === TOTAL_STEPS ? (
                <>
                  Get my quote
                  <ShoppingCart className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next step
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}