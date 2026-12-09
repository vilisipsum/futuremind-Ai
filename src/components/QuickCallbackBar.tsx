"use client";

import React, { useState } from "react";
import { PhoneCall, CheckCircle2, Loader2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export function QuickCallbackBar() {
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("Civil Lines");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/[^0-9+]/g, "");
    if (cleaned.length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentName: "Quick Callback Lead",
          phone: cleaned,
          childName: "Agra Student",
          childAge: "8-17",
          locality,
          timing: "15-Min Callback Requested",
          selectedInterests: ["Local Agra Callback", "Dec Winter AI Bootcamp (₹4,999)"],
        }),
      });
      setSubmitted(true);
      setPhone("");
    } catch {
      setError("Could not send right now. Please tap WhatsApp below.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="hero-animate mt-4 p-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-200 max-w-lg">
        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
        <span>
          Callback requested for <strong>{locality}, Agra</strong>! Our mentor will call/WhatsApp within 15 minutes.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleQuickSubmit}
      className="hero-animate mt-4 p-2.5 sm:p-3 rounded-2xl border border-white/15 bg-slate-900/75 backdrop-blur-md max-w-lg space-y-2"
    >
      <div className="text-[11px] font-semibold text-cyan-300 flex items-center gap-1.5 px-1">
        <PhoneCall className="h-3.5 w-3.5 text-cyan-400" />
        Want a 15-min callback? Enter your Agra area &amp; WhatsApp number:
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          aria-label="Select Agra Locality"
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white text-xs focus:outline-none focus:border-cyan-400"
        >
          {SITE_CONFIG.primaryLocalities.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98XXX XXXXX"
          aria-label="Parent WhatsApp or Mobile Number"
          className="flex-1 px-3 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white placeholder:text-slate-500 text-xs focus:outline-none focus:border-cyan-400"
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 shrink-0"
        >
          {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Call Me"}
        </button>
      </div>
      {error && <p className="text-[11px] text-rose-400 px-1">{error}</p>}
      <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-0.5">
        <span>Open Mon–Sun, 9 AM – 8 PM (Agra)</span>
        <a
          href={SITE_CONFIG.telHref}
          className="text-cyan-300 hover:text-cyan-200 font-semibold underline underline-offset-2"
        >
          Call {SITE_CONFIG.displayPhone}
        </a>
      </div>
    </form>
  );
}
