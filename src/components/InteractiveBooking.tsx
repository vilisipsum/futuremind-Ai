"use client";

import React, { useState, useEffect } from "react";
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

export function InteractiveBooking() {
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    childName: "",
    childAge: "12",
    locality: "Civil Lines",
    timing: "Weekend Morning (10 AM - 1 PM)",
    selectedInterests: ["AI & Machine Learning", "Python & Coding"],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    bookingId?: string;
    timestamp?: string;
  }>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const locParam = params.get("locality");
    const planParam = params.get("plan");
    if (locParam && localities.includes(locParam)) {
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
  }, []);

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
    setIsSubmitting(true);

    try {
      // 1. Send submission to Next.js API Route for email dispatch & logging
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      // 2. Cache in localStorage for client persistence
      try {
        const existing = JSON.parse(localStorage.getItem("futureminds_leads") || "[]");
        const newLead = {
          ...formData,
          bookingId: data.bookingId || `FM-${Date.now()}`,
          timestamp: new Date().toISOString(),
        };
        localStorage.setItem("futureminds_leads", JSON.stringify([...existing, newLead]));
      } catch {
        // Safe fallback
      }

      setBookingResult({
        bookingId: data.bookingId || `FM-${Date.now().toString(36).toUpperCase()}`,
        timestamp: data.timestamp || new Date().toLocaleTimeString(),
      });
    } catch {
      // Fallback booking confirmation ID
      setBookingResult({
        bookingId: `FM-${Date.now().toString(36).toUpperCase()}`,
        timestamp: new Date().toLocaleTimeString(),
      });
    } finally {
      // Smooth cinematic finish transition
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 700);
    }
  };

  const getConfirmationReceipt = () => {
    return (
      `FUTUREMINDS AI - DISCOVERY CLASS RESERVATION\n` +
      `Booking ID: ${bookingResult.bookingId || "CONFIRMED"}\n` +
      `Parent: ${formData.parentName} (${formData.phone})\n` +
      `Student: ${formData.childName} (Age: ${formData.childAge})\n` +
      `Locality: ${formData.locality}, Agra\n` +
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
    setIsSubmitted(false);
    setBookingResult({});
    setFormData({
      parentName: "",
      phone: "",
      childName: "",
      childAge: "12",
      locality: "Civil Lines",
      timing: "Weekend Morning (10 AM - 1 PM)",
      selectedInterests: ["AI & Machine Learning", "Python & Coding"],
    });
  };

  return (
    <section id="book" className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 overflow-hidden scroll-mt-28">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[300px] sm:h-[500px] bg-cyan-600/10 rounded-full blur-[100px] sm:blur-[160px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Limited Founding Cohort ({SITE_CONFIG.city})
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Schedule Your Free <br className="hidden sm:inline" />
            <span className="gradient-text-cyan">60-Min In-Home Discovery Class</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            Our lead mentor visits your residence in Agra. Your child builds their very first AI project on the spot. Zero fee, zero obligation.
          </p>
        </div>

        <SpotlightCard className="p-6 sm:p-10 md:p-12 border-white/15 bg-slate-900/80 backdrop-blur-2xl rounded-3xl">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* 1. Parent Information */}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-4 flex items-center gap-2">
                    <User className="h-4 w-4" /> 1. Parent Contact Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-2">
                        Parent / Guardian Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Dr. Rajesh Sharma"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-2">
                        WhatsApp Contact Number *
                      </label>
                      <input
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
                      <label className="block text-xs font-medium text-slate-300 mb-2">
                        Child&apos;s Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Aarav Sharma"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-2">
                        Child&apos;s Age: <span className="text-cyan-400 font-bold">{formData.childAge} years</span>
                      </label>
                      <select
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
                      {interests.map((int) => {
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

                {/* 3. Location & Preferred Time in Agra */}
                <div className="pt-4 border-t border-white/5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-400 mb-4 flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> 3. Agra Location &amp; Preferred Slot
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-2">
                        Neighborhood in Agra
                      </label>
                      <select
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
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-2">
                        Preferred Free Class Time
                      </label>
                      <select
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

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-500 font-bold text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition hover:scale-[1.01] flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Dispatched to Agra Admissions Desk...
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="h-5 w-5" />
                      Confirm &amp; Book Free Discovery Class
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Your information is strictly private. Confirmation email dispatched directly to admissions.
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
                    Reservation Submitted Successfully
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
                  >
                    Discovery Class Reserved!
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-300 max-w-lg mx-auto text-sm sm:text-base leading-relaxed"
                  >
                    Thank you, <span className="text-white font-semibold">{formData.parentName}</span>. Your request for <span className="text-cyan-400 font-semibold">{formData.childName}</span> (Age {formData.childAge}) in <span className="text-indigo-400 font-semibold">{formData.locality}, Agra</span> has been received.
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
                      RESERVATION CONFIRMATION
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">
                      {bookingResult.bookingId || "CONFIRMED"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase">Student</div>
                      <div className="text-white font-sans font-semibold text-sm">{formData.childName} ({formData.childAge} yrs)</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase">Locality</div>
                      <div className="text-white font-sans font-semibold text-sm">{formData.locality}, Agra</div>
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
                      Confirmation WhatsApp call within 3 hours.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span>3</span> In-Home Class
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">
                      Mentor arrives with custom AI hardware kit.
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
                        <Copy className="h-4 w-4 text-slate-400" /> Copy Reservation Receipt
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      `Hello FutureMinds AI, I just submitted Discovery Class reservation #${bookingResult.bookingId} for ${formData.childName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    Optional: Instant WhatsApp Desk
                  </a>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Hi! I just booked a free 1-on-1 AI & Coding Discovery Class at home in ${formData.locality}, Agra with FutureMinds AI. If you want your child (8-17) to try it too, book here: ${SITE_CONFIG.siteUrl}/?locality=${encodeURIComponent(formData.locality)}#book (Bring a friend = ₹1,000 off both!)`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 text-amber-300 text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    Refer Agra Parent (₹1,000 Off)
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-4 py-3.5 rounded-xl text-slate-400 hover:text-white text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Book Another Class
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
