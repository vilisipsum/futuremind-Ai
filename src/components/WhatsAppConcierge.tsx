"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export function WhatsAppConcierge() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi FutureMinds AI! I would like to know more about your in-home private classes in Agra."
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat with Agra Mentor on WhatsApp"
      className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 flex items-center gap-2.5 rounded-full bg-emerald-500 px-3.5 sm:px-4 py-2.5 sm:py-3 text-white font-semibold text-xs shadow-2xl shadow-emerald-500/40 hover:bg-emerald-400 transition cursor-pointer border border-emerald-400/30"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
      </span>
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Chat with Agra Mentor</span>
    </motion.a>
  );
}
