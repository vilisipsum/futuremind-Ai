"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Award,
  MonitorCheck,
  Target,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { gsap, useGSAP } from "@/lib/gsap";

const approachItems = [
  {
    icon: Target,
    title: "Learning by doing",
    short: "Every session ends with something that works — a web page, a game level, or an AI tool.",
    detail: "Children don't sit through long lectures. Within the first 15 minutes of every home class, they write code and see immediate visual output on their screen.",
  },
  {
    icon: Compass,
    title: "Curiosity first",
    short: "We start from what your child already loves: cricket, art, YouTube, or gaming.",
    detail: "Instead of abstract textbook exercises, we customize projects around their personal passions. An art lover builds an AI drawing assistant; a cricket fan builds a live stats calculator.",
  },
  {
    icon: Award,
    title: "Confidence, not marks",
    short: "Children explain their own project out loud. That is the real exam.",
    detail: "We replace written tests with bi-weekly demo presentations. Children learn to explain their code structure, logic decisions, and bugs confidently to mentors and parents.",
  },
  {
    icon: MonitorCheck,
    title: "Screens with purpose",
    short: "Time online turns from passive consumption to creative production.",
    detail: "We transform screen time from mindless scrolling into active engineering. Your child becomes a creator who understands how the digital world is built.",
  },
];

export function ApproachSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".approach-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative pt-16 sm:pt-24 pb-12 sm:pb-20 bg-[#02040a] overflow-hidden scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
            Our Mentorship Pedagogy
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight break-words">
            No Theory. No Rote Learning. <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Only Hands-On Building.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            How we transform complex computer science and AI into an engaging, empowering experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left Column: Photo Card */}
          <div className="lg:col-span-5 approach-card">
            <SpotlightCard className="p-2 bg-slate-900/80 border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/approach-mentor.jpg"
                  alt="FutureMinds AI In-Home Mentor with Student in Agra"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-xs">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>In-Home Mentorship · Agra</span>
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5 font-medium">
                    1-on-1 personalized pace right at your residence.
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4 approach-card">
            {approachItems.map((item, idx) => {
              const isOpen = openIdx === idx;
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  className={`border-white/10 transition-all duration-300 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer ${
                    isOpen ? "bg-slate-900/90 border-indigo-500/40 shadow-xl" : "bg-slate-950/60"
                  }`}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-6 text-left flex items-start justify-between gap-3 sm:gap-4"
                  >
                    <div className="flex items-start gap-3 sm:gap-3.5">
                      <div className={`p-2 sm:p-2.5 rounded-xl shrink-0 ${isOpen ? "bg-indigo-500/20 text-cyan-300" : "bg-white/5 text-slate-400"}`}>
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-lg font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                          {item.short}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 sm:h-5 sm:w-5 text-indigo-400 shrink-0 transition-transform duration-300 mt-1 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-white/5 mt-1.5 pt-2.5">
                          {item.detail}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
