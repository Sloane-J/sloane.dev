"use client";

import { useEffect, useState } from "react";

function formatParts() {
  const now = new Date();

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Accra",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);

  const date = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Accra",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);

  return { time, date };
}

interface GhanaClockProps {
  variant?: "dark" | "light";
}

function GhanaClock({ variant = "dark" }: GhanaClockProps) {
  const [mounted, setMounted] = useState(false);
  const [{ time, date }, setParts] = useState(() => formatParts());

  useEffect(() => {
    setMounted(true);
    setParts(formatParts());

    const id = setInterval(() => setParts(formatParts()), 1000);
    return () => clearInterval(id);
  }, []);

  const timeColor = variant === "dark" ? "text-white" : "text-black";
  const dateColor = variant === "dark" ? "text-zinc-500" : "text-black/50";

  // Avoid hydration mismatch: server and first client render show nothing,
  // real time appears once mounted on the client.
  if (!mounted) {
    return (
      <div className="flex flex-col gap-1" aria-hidden="true">
        <span className={`font-mono text-sm tracking-wide tabular-nums sm:text-base ${timeColor} opacity-0`}>
          00:00:00 AM GMT, Accra, Ghana
        </span>
        <span className={`font-body text-xs ${dateColor} opacity-0`}>Placeholder</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <span
        className={`font-mono text-sm tracking-wide tabular-nums sm:text-base ${timeColor}`}
      >
        {time} GMT, Accra, Ghana
      </span>
      <span className={`font-body text-xs ${dateColor}`}>{date}</span>
    </div>
  );
}

export default GhanaClock;