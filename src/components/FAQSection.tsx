"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";

const faqs = [
  {
    q: "How does the in-home private mentorship work in Agra?",
    a: "Our certified AI mentor visits your residence at your selected weekly schedule (typically 2 sessions of 60–75 minutes). The mentor brings the required lesson roadmap, coding IDEs, and specialized hardware modules. Your child learns with 100% dedicated attention without travel fatigue.",
  },
  {
    q: "Does my child need prior coding or advanced math background?",
    a: "No prior experience is necessary. Level 1 starts with intuitive computational puzzles and creative visual AI storytelling. For older students (ages 14+), our personalized assessment will place them at the exact right altitude to ensure they are both comfortable and intellectually stimulated.",
  },
  {
    q: "What hardware or laptop is required?",
    a: "Any standard home laptop or desktop (Windows, Mac, or Linux) with Google Chrome and a working internet connection is sufficient. For advanced computer vision and hardware robotics modules, our mentor brings specialized lab equipment during the sessions.",
  },
  {
    q: "How do you prevent children from using AI to copy school homework?",
    a: "Our core curriculum teaches the 'Think First, Audit Always' framework. We strictly teach prompt architecture as a brainstorming and debugging partner, not an answer-copying machine. Children learn to question machine outputs, detect hallucinations, and understand the code behind every AI generation.",
  },
  {
    q: "What happens if our child has school exams or travels?",
    a: "We provide complete scheduling flexibility with our 24-hour advance notice rescheduling policy. Missed classes can be paused or banked so your family never loses a session due to school unit tests or family travel.",
  },
  {
    q: "What is the Free 60-Minute Discovery Class?",
    a: "The Discovery Class is an obligation-free, hands-on masterclass conducted at your home. Your child meets the instructor, builds their first interactive AI mini-project, and gets a personalized skills roadmap. It allows parents to see our pedagogy in action before any commitment.",
  },
];

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-32 bg-[#04060d]">
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <HelpCircle className="h-3.5 w-3.5" />
            Common Questions
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked <span className="gradient-text-hero">Questions</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Everything you need to know about our in-home AI &amp; tech masterclasses in Agra.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <SpotlightCard
                key={faq.q}
                className="p-6 cursor-pointer border-white/10 bg-slate-900/60"
                onClick={() => toggle(idx)}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {faq.q}
                  </h3>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-slate-400"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-white/5 mt-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
