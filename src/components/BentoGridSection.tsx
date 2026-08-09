"use client";

import { useRef } from "react";
import {
  Sparkles,
  Home,
  Globe2,
  BrainCircuit,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { gsap, useGSAP } from "@/lib/gsap";

export function BentoGridSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".bento-card");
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
    <section ref={sectionRef} className="relative pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-24 overflow-hidden scroll-mt-28">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] md:w-[800px] h-[280px] sm:h-[500px] bg-indigo-600/10 rounded-full blur-[90px] sm:blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
            The High-Standard Advantage
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight break-words">
            Why Discerning Families in Agra <br className="hidden sm:inline" />
            <span className="gradient-text-cyan">Choose FutureMinds AI</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            Not another passive video course or crowded coaching center. An elite, tailored tech apprenticeship right at your doorstep.
          </p>
        </div>

        {/* 21st.dev Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {/* Card 1: 1-on-1 In-Home Mentorship (7 Cols) */}
          <SpotlightCard className="bento-card md:col-span-7 flex flex-col justify-between p-5 sm:p-8">
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                  <Home className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                  Agra Exclusive
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                Private In-Home Tech Mentorship
              </h3>
              <p className="text-slate-400 leading-relaxed text-xs sm:text-base">
                Your child learns in the comfort and focus of their home. Our specialized mentors come equipped with individual tailored lesson plans, hardware kits, and one-on-one undivided attention.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/5 grid grid-cols-3 gap-1.5 sm:gap-4 text-center">
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03]">
                <div className="text-sm sm:text-xl font-bold text-white">100%</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Individual Pace</div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03]">
                <div className="text-sm sm:text-xl font-bold text-cyan-400">60-90m</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Deep Sessions</div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03]">
                <div className="text-sm sm:text-xl font-bold text-indigo-400">Zero</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Commute Hassle</div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: AI Engineering & Neural Models (5 Cols) */}
          <SpotlightCard className="bento-card md:col-span-5 flex flex-col justify-between p-5 sm:p-8">
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                  <BrainCircuit className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  Production Stack
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                Beyond Basic Blocks: Real AI &amp; Python
              </h3>
              <p className="text-slate-400 leading-relaxed text-xs sm:text-base">
                We move beyond drag-and-drop Scratch. Students construct real Python applications, prompt engineering pipelines, LLM agents, and computer vision models.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-500/20">
              <div className="flex items-center gap-2 sm:gap-3">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 shrink-0" />
                <span className="text-xs font-medium text-slate-200 truncate">
                  Future-proof career readiness
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-cyan-400 shrink-0" />
            </div>
          </SpotlightCard>

          {/* Card 3: Project-First Portfolio (5 Cols) */}
          <SpotlightCard className="bento-card md:col-span-5 flex flex-col justify-between p-5 sm:p-8">
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                  <Globe2 className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  Shipped Software
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                Deploy Live Apps to Vercel &amp; GitHub
              </h3>
              <p className="text-slate-400 leading-relaxed text-xs sm:text-base">
                Every student completes a custom portfolio website and live web apps. By age 14, our students have GitHub profiles and active URLs to showcase to top global universities.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 font-mono text-[11px] sm:text-xs p-3 rounded-xl bg-slate-950 border border-white/10 text-slate-300 flex items-center justify-between">
              <span className="text-indigo-400">$ vercel --prod</span>
              <span className="text-emerald-400">● Deployed Live</span>
            </div>
          </SpotlightCard>

          {/* Card 4: Socratic AI & Child Safety (7 Cols) */}
          <SpotlightCard className="bento-card md:col-span-7 flex flex-col justify-between p-5 sm:p-8">
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  Ethical Charter
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                Socratic AI Tutoring &amp; Guardrails
              </h3>
              <p className="text-slate-400 leading-relaxed text-xs sm:text-base">
                We teach kids to use AI as a Socratic thinking partner, not a homework shortcut. Closed educational LLMs with strict safety guardrails ensure a focused, age-appropriate environment.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/5 flex flex-wrap gap-1.5 sm:gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[11px] sm:text-xs font-medium">
                🛡️ Enterprise Sandboxes
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] sm:text-xs font-medium">
                🧠 Socratic Problem Solving
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[11px] sm:text-xs font-medium">
                🚫 Anti-Cheating Protocol
              </span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
