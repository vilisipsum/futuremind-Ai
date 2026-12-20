"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  MapPin,
  User,
  Copy,
  Check,
  RotateCcw,
  Loader2,
  CalendarCheck,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { SITE_CONFIG } from "@/lib/config";
import { BOOKING_FALLBACK, submitBooking, type BookingAttempt, type BookingReceipt } from "@/lib/booking-client";

const localities = SITE_CONFIG.primaryLocalities;

const interests = [
  "AI & Machine Learning",
  "Python & Coding",
  "₹999 3-Class Home Starter Pack",
  "Dec Winter AI Bootcamp (₹4,999)",
  "CBSE/ICSE Python & AI Tuition",
  "3D Game Development",
  "Websites & Portfolios",
  "Robotics & Hardware",
  "Guitar / Ukulele Tuition",
  "Singing & Vocal Coaching",
  "Safe Digital Skills",
];

type Mode = "home" | "online";
const onlineTopics = [
  "AI & Machine Learning",
  "Python & Coding",
  "CBSE/ICSE Python & AI Tuition",
  "₹999 3-Class Home Starter Pack",
  "3D Game Development",
  "Websites & Portfolios",
  "Safe Digital Skills",
];
const flexible = "Flexible / Contact to Coordinate";
const homeTime = "Weekend Morning (10 AM - 1 PM)";

function newForm(mode: Mode) {
  return {
    mode,
    parentName: "",
    phone: "",
    childName: "",
    childAge: "12",
    locality: "Civil Lines",
    city: "",
    timing: mode === "online" ? flexible : homeTime,
    selectedInterests: ["AI & Machine Learning", "Python & Coding"],
  };
}

export function InteractiveBooking({ defaultMode = "home" }: { defaultMode?: Mode }) {
  const [formData, setFormData] = useState(() => newForm(defaultMode));
  const online = formData.mode === "online";
  const locationSummary = online ? formData.city : formData.locality + ", Agra";
  const preferenceLabel = online ? "Live online" : "In-home, Agra";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<BookingReceipt | null>(null);
  const [submissionError, setSubmissionError] = useState("");
  const attempt = useRef<BookingAttempt | null>(null);
  const attribution = useRef<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
      const value = params.get(key);
      if (value && /^[A-Za-z0-9_-]{1,60}$/.test(value)) attribution.current[key] = value;
    }
    const locParam = params.get("locality");
    const planParam = params.get("plan");
    if (defaultMode !== "online" && locParam && localities.includes(locParam)) {
      setFormData((prev) => ({ ...prev, locality: locParam }));
    }
    if (planParam === "winter") {
      setFormData((prev) => ({
        ...prev,
        selectedInterests: prev.selectedInterests.includes("Dec Winter AI Bootcamp (₹4,999)")
          ? prev.selectedInterests
          : ["Dec Winter AI Bootcamp (₹4,999)", ...prev.selectedInterests],
      }));
    } else if (planParam === "starter") {
      setFormData((prev) => ({
        ...prev,
        selectedInterests: prev.selectedInterests.includes("₹999 3-Class Home Starter Pack")
          ? prev.selectedInterests
          : ["₹999 3-Class Home Starter Pack", ...prev.selectedInterests],
      }));
    } else if (planParam === "cbse") {
      setFormData((prev) => ({
        ...prev,
        selectedInterests: prev.selectedInterests.includes("CBSE/ICSE Python & AI Tuition")
          ? prev.selectedInterests
          : ["CBSE/ICSE Python & AI Tuition", ...prev.selectedInterests],
      }));
    } else if (planParam === "music") {
      setFormData((prev) => ({
        ...prev,
        selectedInterests: [
          "Guitar / Ukulele Tuition",
          "Singing & Vocal Coaching",
          "₹999 3-Class Home Starter Pack",
        ],
      }));
    }
  }, [defaultMode]);

  const chooseMode = (mode: Mode) => {
    if (isSubmitting || mode === formData.mode) return;
    setSubmissionError("");
    setFormData((prev) => ({
      ...prev,
      mode,
      timing: mode === "online" ? flexible : homeTime,
      selectedInterests: mode === "online"
        ? prev.selectedInterests.filter((interest) => onlineTopics.includes(interest))
        : prev.selectedInterests,
    }));
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedInterests: prev.selectedInterests.includes(interest)
        ? prev.selectedInterests.filter((i) => i !== interest)
        : [...prev.selectedInterests, interest],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const submittedForm = formData;
    if (submittedForm.mode === "online" && !submittedForm.city.trim()) {
      setSubmissionError("Please enter your city so we can follow up about online classes.");
      return;
    }
    setIsSubmitting(true);
    setSubmissionError("");
    try {
      const receipt = await submitBooking({
        ...submittedForm,
        locality: submittedForm.mode === "home" ? submittedForm.locality : undefined,
        city: submittedForm.mode === "online" ? submittedForm.city.trim() : undefined,
        attribution: attribution.current,
      }, attempt);
      setFormData(submittedForm);
      setBookingResult(receipt);
    } catch {
      setSubmissionError(BOOKING_FALLBACK);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getConfirmationReceipt = () => {
    if (!bookingResult) return "";
    return (
      `FUTUREMINDS AI - DISCOVERY CLASS REQUEST\n` +
      `Booking ID: ${bookingResult.bookingId}\n` +
      `Parent: ${formData.parentName} (${formData.phone})\n` +
      `Student: ${formData.childName} (Age: ${formData.childAge})\n` +
      `Format: ${preferenceLabel}\n` +
      `Location: ${locationSummary}\n` +
      `Preferred Slot: ${formData.timing}\n` +
      `Curiosity Focus: ${formData.selectedInterests.join(", ")}`
    );
  };

  const handleCopyReceipt = () => {
    navigator.clipboard.writeText(getConfirmationReceipt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setBookingResult(null);
    setSubmissionError("");
    attempt.current = null;
    setFormData(newForm(defaultMode));
  };

  return (
    <section id="book" className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 overflow-hidden scroll-mt-28">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[300px] sm:h-[500px] bg-cyan-600/10 rounded-full blur-[100px] sm:blur-[160px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            {online ? "Live online lessons" : "In-home mentorship in " + SITE_CONFIG.city}
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {online ? "Enquire About Live Online Classes" : "Schedule Your Free In-Home Discovery Class"}
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            {online
              ? "Tell us where you’re based and what your child wants to learn. We’ll share available options before you decide."
              : "In eligible Agra neighbourhoods, a mentor visits your home for a free, 60-minute discovery class."}
          </p>
        </div>

        <SpotlightCard className="p-6 sm:p-10 md:p-12 border-white/15 bg-slate-900/80 backdrop-blur-2xl rounded-3xl">
          <AnimatePresence mode="wait">
            {!bookingResult ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {defaultMode !== "online" && (
                  <fieldset className="grid grid-cols-2 gap-3">
                    <legend className="mb-2 text-sm font-semibold text-slate-200">Class format</legend>
                    {(["home", "online"] as const).map((mode) => (
                      <label key={mode} className={"flex items-center gap-2 rounded-xl border p-3 text-sm cursor-pointer " + (formData.mode === mode ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100" : "border-white/15 text-slate-300")}>
                        <input type="radio" name="booking-mode" checked={formData.mode === mode} disabled={isSubmitting} onChange={() => chooseMode(mode)} className="accent-cyan-400" />
                        {mode === "home" ? "In-home (Agra)" : "Live online"}
                      </label>
                    ))}
                  </fieldset>
                )}
                {/* 1. Parent Information */}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-4 flex items-center gap-2">
                    <User className="h-4 w-4" /> 1. Parent Contact Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-parentName" className="block text-xs font-medium text-slate-300 mb-2">
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="booking-parentName"
                        required
                        type="text"
                        placeholder="e.g. Dr. Rajesh Sharma"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-medium text-slate-300 mb-2">
                        WhatsApp Contact Number *
                      </label>
                      <input
                        id="booking-phone"
                        required
                        type="tel"
                        pattern="[0-9+ -]{8,15}"
                        placeholder="+91 98970 XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Child Information */}
                <div className="pt-4 border-t border-white/5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" /> 2. Student Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="booking-childName" className="block text-xs font-medium text-slate-300 mb-2">
                        {online ? "Student’s first name *" : "Child’s full name *"}
                      </label>
                      <input
                        id="booking-childName"
                        required
                        type="text"
                        placeholder="e.g. Aarav Sharma"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-childAge" className="block text-xs font-medium text-slate-300 mb-2">
                        Child&apos;s Age: <span className="text-cyan-400 font-bold">{formData.childAge} years</span>
                      </label>
                      <select
                        id="booking-childAge"
                        value={formData.childAge}
                        onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
                      >
                        {SITE_CONFIG.targetAges.map((age) => (
                          <option key={age} value={age}>
                            {age} Years Old
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Interests Chips */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-2">
                      Primary Areas of Curiosity (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(online ? onlineTopics : interests).map((int) => {
                        const isSelected = formData.selectedInterests.includes(int);
                        return (
                          <button
                            type="button"
                            key={int}
                            onClick={() => toggleInterest(int)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                              isSelected
                                ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-200"
                                : "bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white"
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}
                            {int}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Location and preferred time */}
                <div className="pt-4 border-t border-white/5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-400 mb-4 flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> 3. Location &amp; Preferred Time
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {online ? (
                      <div>
                        <label htmlFor="booking-city" className="block text-xs font-medium text-slate-300 mb-2">Your city *</label>
                        <input
                          id="booking-city" type="text" required maxLength={100}
                          autoComplete="address-level2" placeholder="e.g. Mathura"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500"
                        />
                      </div>
                    ) : (
                    <div>
                      <label htmlFor="booking-locality" className="block text-xs font-medium text-slate-300 mb-2">
                        Neighborhood in Agra
                      </label>
                      <select
                        id="booking-locality"
                        value={formData.locality}
                        onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                      >
                        {localities.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                    )}
                    <div>
                      <label htmlFor="booking-timing" className="block text-xs font-medium text-slate-300 mb-2">
                        {online ? "Preferred time (IST)" : "Preferred free class time"}
                      </label>
                      <select
                        id="booking-timing"
                        value={formData.timing}
                        onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                      >
                        <option value="Weekday Evening (5 PM - 8 PM)">Weekday Evening (5 PM - 8 PM)</option>
                        <option value="Weekend Morning (10 AM - 1 PM)">Weekend Morning (10 AM - 1 PM)</option>
                        <option value="Weekend Afternoon (2 PM - 6 PM)">Weekend Afternoon (2 PM - 6 PM)</option>
                        <option value="Flexible / Contact to Coordinate">Flexible / Contact to Coordinate</option>
                      </select>
                    </div>
                  </div>
                </div>

                {submissionError && (
                  <div role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200">
                    <p>{submissionError}</p>
                    <a
                      href={"https://wa.me/" + SITE_CONFIG.whatsappNumber}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-semibold underline underline-offset-2"
                    >
                      Contact FutureMinds AI on WhatsApp
                    </a>
                  </div>
                )}
                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-500 font-bold text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition hover:scale-[1.01] flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending your request...
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="h-5 w-5" />
                      {online ? "Request Online Class Details" : "Request Free Discovery Class"}
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Your request goes to the admissions team. They’ll confirm the class with you.
                </p>
              </motion.form>
            ) : (
              /* ✨ Cinematic Form Completion Transition ✨ */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="py-6 text-center space-y-8"
              >
                {/* Radiating Success Emblem */}
                <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: [1, 1.35, 1.2], opacity: [0.5, 0.2, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full bg-emerald-500/30 blur-xl"
                  />
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                    className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 text-white shadow-2xl shadow-emerald-500/50 border border-white/20"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Request Received
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                  >
                    {online ? "Online Class Enquiry Received!" : "Discovery Class Request Received!"}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-300 max-w-lg mx-auto text-sm sm:text-base leading-relaxed"
                  >
                    Thank you, <span className="text-white font-semibold">{formData.parentName}</span>. Your request for <span className="text-cyan-400 font-semibold">{formData.childName}</span> (Age {formData.childAge}) in <span className="text-indigo-400 font-semibold">{locationSummary}</span> has been received.
                  </motion.p>
                </div>

                {/* Glassmorphic Reservation Ticket */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="p-6 rounded-3xl bg-slate-950/80 border border-white/15 text-left font-mono text-xs text-slate-300 space-y-2 max-w-lg mx-auto shadow-inner"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-slate-400 text-[11px]">
                    <span className="text-cyan-400 font-bold uppercase tracking-wider">
                      REQUEST RECEIPT
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">
                      {bookingResult.bookingId}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase">Student</div>
                      <div className="text-white font-sans font-semibold text-sm">{formData.childName} ({formData.childAge} yrs)</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase">{preferenceLabel}</div>
                      <div className="text-white font-sans font-semibold text-sm">{locationSummary}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase">Preferred Time</div>
                      <div className="text-indigo-300 font-sans text-xs">{formData.timing}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase">Focus Areas</div>
                      <div className="text-cyan-300 font-sans text-xs truncate">
                        {formData.selectedInterests.join(", ")}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* 3-Step What Happens Next */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="grid sm:grid-cols-3 gap-3 text-left max-w-lg mx-auto"
                >
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="text-xs font-bold text-cyan-400 flex items-center gap-1">
                      <span>1</span> Profile Review
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">
                      Lead mentor crafts a tailored project roadmap.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="text-xs font-bold text-indigo-400 flex items-center gap-1">
                      <span>2</span> Coordinator Call
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">
                      The team will call or WhatsApp you to confirm a time.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span>3</span> {online ? "Live online class" : "In-home class"}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">
                      {online ? "The team will share joining instructions after a class is confirmed." : "Once confirmed, your mentor brings the kit for your session."}
                    </p>
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
                >
                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" /> Receipt Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-slate-400" /> Copy Request Receipt
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      `Hello FutureMinds AI, I submitted a ${preferenceLabel} request #${bookingResult.bookingId}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    Optional: Instant WhatsApp Desk
                  </a>

                  {!online && (
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Hi! I just requested a free 1-on-1 AI & Coding Discovery Class at home in ${formData.locality}, Agra with FutureMinds AI. If you want your child (8-17) to try it too, book here: ${SITE_CONFIG.siteUrl}/?locality=${encodeURIComponent(formData.locality)}#book (Bring a friend = ₹1,000 off both!)`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 text-amber-300 text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    Refer Agra Parent (₹1,000 Off)
                  </a>
                  )}

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-4 py-3.5 rounded-xl text-slate-400 hover:text-white text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Request Another Class
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </section>
  );
}
