"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cookie, X } from "lucide-react";
import Link from "next/link";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("futureminds_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("futureminds_cookie_consent", "accepted");
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem("futureminds_cookie_consent", "essential_only");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-6 z-50 max-w-md rounded-3xl border border-white/15 bg-[#070b18]/95 p-6 shadow-2xl shadow-black/80 backdrop-blur-2xl"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-cyan-400">
              <Cookie className="h-5 w-5" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Privacy &amp; Cookie Preferences
                </h4>
                <button
                  onClick={handleDecline}
                  className="text-slate-400 hover:text-white transition p-1"
                  aria-label="Close cookie banner"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                We use minimal essential cookies to optimize your experience and preserve your in-home discovery class preferences. We never sell personal data or track minors.
              </p>

              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={handleAccept}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-xs shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 transition hover:scale-[1.02]"
                >
                  Accept All
                </button>
                <button
                  onClick={handleDecline}
                  className="px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition"
                >
                  Essential Only
                </button>
                <Link
                  href="/cookies"
                  className="text-[11px] text-cyan-400 hover:underline ml-auto"
                >
                  Read Policy
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
