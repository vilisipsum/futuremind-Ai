"use client";

import React, { useState, useRef } from "react";
import { PhoneCall, CheckCircle2, Loader2, MessageCircle, Users } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { BOOKING_FALLBACK, submitBooking, type BookingAttempt } from "@/lib/booking-client";

export function QuickCallbackBar({ defaultLocality = "" }: { defaultLocality?: string }) {
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState(defaultLocality);
  const [submittedPhone, setSubmittedPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const attempt = useRef<BookingAttempt | null>(null);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!locality) {
      setError("Please select your Agra area.");
      return;
    }
    const requestedLocality = locality;
    const cleaned = phone.replace(/[^0-9+]/g, "");
    if (cleaned.length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      await submitBooking({
        mode: "callback",
        parentName: "Quick Callback Lead",
        phone: cleaned,
        childName: "Agra Student",
        childAge: "8-17",
        locality: requestedLocality,
        timing: "Callback Requested",
        selectedInterests: ["Local Agra Callback"],
      }, attempt);
      setLocality(requestedLocality);
      setSubmittedPhone(cleaned);
      setSubmitted(true);
      setPhone("");
    } catch {
      setError(BOOKING_FALLBACK);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const areaLabel = locality ? `${locality}, Agra` : "Agra";
    const fastTrackHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      `Hi FutureMinds AI, I just requested a callback for ${areaLabel} (Phone: ${submittedPhone}). Please share available demo slots.`
    )}`;
    const neighbourUrl = locality
      ? `${SITE_CONFIG.siteUrl}/?locality=${encodeURIComponent(locality)}#book`
      : `${SITE_CONFIG.siteUrl}/#book`;
    const splitFeesHref = `https://wa.me/?text=${encodeURIComponent(
      `Hi! We're looking at FutureMinds AI's 1-on-1 in-home Coding & AI classes in ${areaLabel}. If 1 neighbour or classmate joins at the same home, fees drop to ₹3,399/student/mo (Boutique Cohort) + ₹1,000 off! Want to split a free demo? ${neighbourUrl}`
    )}`;

    return (
      <div className="hero-animate mt-4 p-3.5 sm:p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 space-y-3 text-xs sm:text-sm text-emerald-200 max-w-lg">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            Callback request received for <strong>{areaLabel}</strong>. Our team will contact you shortly.
          </span>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <a
            href={fastTrackHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            Fast-Track on WhatsApp Now
          </a>
          <a
            href={splitFeesHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 hover:bg-amber-500/25 text-amber-200 font-semibold text-xs transition text-center"
          >
            <Users className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            Split Fees with 1 Neighbour (₹3,399/mo Cohort)
          </a>
        </div>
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
        Want a callback? Enter your Agra area &amp; WhatsApp number:
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          aria-label="Select Agra Locality"
          required
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white text-xs focus:outline-none focus:border-cyan-400"
        >
          <option value="">Select Agra area</option>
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
      {error && (
        <p role="alert" className="text-[11px] text-rose-300 px-1">
          {error}{" "}
          <a href={"https://wa.me/" + SITE_CONFIG.whatsappNumber} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Open WhatsApp
          </a>
        </p>
      )}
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
