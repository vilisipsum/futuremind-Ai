"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  UserCheck,
  Flame,
} from "lucide-react";
import { HeroConsole } from "./HeroConsole";
import { QuickCallbackBar } from "./QuickCallbackBar";
import { SpotlightCard } from "./ui/SpotlightCard";
import { SITE_CONFIG } from "@/lib/config";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Keep opacity: 1 at all times so LCP (H1, hero-kids.jpg, HeroConsole) paints immediately
      gsap.fromTo(
        ".hero-animate",
        { y: 14 },
        {
          y: 0,
          stagger: 0.06,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="relative pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-20 overflow-hidden bg-[#02040a]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[650px] md:w-[800px] h-[300px] sm:h-[500px] bg-gradient-to-tr from-indigo-600/20 via-cyan-500/20 to-purple-600/20 rounded-full blur-[100px] sm:blur-[160px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Announcement Banner */}
        <div className="hero-animate text-center mb-5 sm:mb-8">
          <Link
            href="/winter-bootcamp"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-[11px] sm:text-xs font-semibold hover:bg-amber-500/20 transition cursor-pointer text-center"
          >
            <Flame className="h-3.5 w-3.5 text-amber-400 animate-bounce shrink-0" />
            <span className="truncate max-w-[260px] xs:max-w-none">
              Dec 2026 Winter AI Bootcamp &amp; 1-on-1 Slots Open in Agra!
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 md:gap-12 items-center mb-10 sm:mb-16">
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
            <div className="hero-animate inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-[11px] sm:text-xs font-mono uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              <span>📍 {SITE_CONFIG.city} · Ages 8–17</span>
            </div>

            <h1 className="hero-animate text-2.5xl xs:text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] break-words">
              Your child stops scrolling and <br className="hidden sm:inline" />
              <span className="gradient-text-cyan">starts building with AI.</span>
            </h1>

            <p className="hero-animate text-slate-300 text-sm sm:text-lg md:text-xl leading-relaxed max-w-2xl font-normal">
              Hands-on AI, Python and coding classes for kids. Learn at home in selected Agra neighbourhoods or join live online from your city.
            </p>

            {/* Buttons */}
            <div className="hero-animate flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <a
                href="#book"
                className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-500 text-white font-bold text-xs sm:text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                Free in-home demo in Agra <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <Link
                href="/online-coding-classes-for-kids"
                className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs sm:text-base transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore live online classes
              </Link>
            </div>

            {/* Quick Starter & Browser CodeLabs Links */}
            <div className="hero-animate flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-300">
              <Link
                href="/?plan=starter#book"
                className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold underline underline-offset-4 transition"
              >
                ₹999 3-Class Trial <ArrowRight className="h-3 w-3" />
              </Link>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <a
                href="/codelabs"
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 font-medium underline underline-offset-4 transition"
              >
                Try Free Browser CodeLabs <ArrowRight className="h-3 w-3" />
              </a>
            </div>

            {/* Quick Badges Row */}
            <div className="hero-animate pt-3 sm:pt-4 grid grid-cols-3 gap-2 sm:gap-3 border-t border-white/10 max-w-lg">
              <div className="p-2 sm:p-3 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                <UserCheck className="h-4 w-4 text-cyan-400 mx-auto mb-1" />
                <div className="text-[11px] sm:text-xs font-bold text-white">1-on-1</div>
                <div className="text-[9px] sm:text-[10px] text-slate-400 truncate">Personalized</div>
              </div>
              <div className="p-2 sm:p-3 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                <Clock className="h-4 w-4 text-emerald-400 mx-auto mb-1" />
                <div className="text-[11px] sm:text-xs font-bold text-white">60 min</div>
                <div className="text-[9px] sm:text-[10px] text-slate-400 truncate">Free demo</div>
              </div>
              <div className="p-2 sm:p-3 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                <ShieldCheck className="h-4 w-4 text-indigo-400 mx-auto mb-1" />
                <div className="text-[11px] sm:text-xs font-bold text-white">8–17</div>
                <div className="text-[9px] sm:text-[10px] text-slate-400 truncate">Age-based</div>
              </div>
            </div>

            {/* 5-Second Local Callback Lead Capture */}
            <QuickCallbackBar />
          </div>

          {/* Right Column: Real Hero Photo Card */}
          <div className="lg:col-span-5 hero-animate">
            <SpotlightCard className="p-2 sm:p-2.5 bg-slate-900/80 border-white/15 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/hero-kids.jpg"
                  alt="Children learning AI coding at home in Agra"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                {/* Floating Project Badge Overlay */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/15 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">Project #1: Arcade Game</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                      Built in week one by student
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0 ml-2">
                    Live App
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Marquee Ticker Bar */}
        <div className="hero-animate py-3 px-3.5 rounded-2xl bg-slate-950/80 border border-white/10 overflow-hidden mb-10 sm:mb-12">
          <div className="flex items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono text-slate-300 overflow-x-auto scrollbar-none whitespace-nowrap">
            <span className="flex items-center gap-1.5 text-cyan-300 font-semibold">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              PROJECT-BASED LEARNING
            </span>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              PARENT PROGRESS UPDATES
            </span>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              FOUNDING-STUDENT PLACES
            </span>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1.5 text-indigo-300 font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
              FREE 60-MIN DISCOVERY CLASS
            </span>
          </div>
        </div>

        {/* Interactive Python Console Simulator */}
        <div className="hero-animate pt-2 sm:pt-4">
          <div className="text-center mb-4 sm:mb-6">
            <span className="text-[11px] sm:text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
              ⚡ Try The Student Interactive Console Below
            </span>
          </div>
          <HeroConsole />
        </div>
      </div>
    </section>
  );
}
