"use client";

import { useRef } from "react";
import {
  Sparkles,
  MapPin,
  ArrowRight,
  Users,
  ShieldCheck,
  Award,
  Layers,
} from "lucide-react";
import { HeroConsole } from "./HeroConsole";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Smooth GSAP entrance sequence optimized for mobile & desktop
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(badgeRef.current, {
        y: -15,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          headlineRef.current,
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-subtitle",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.5"
        )
        .from(
          ctaRef.current,
          {
            y: 15,
            opacity: 0,
            scale: 0.96,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".hero-trust-badge",
          {
            opacity: 0,
            y: 10,
            stagger: 0.1,
            duration: 0.5,
          },
          "-=0.3"
        );

      // Ambient GSAP pulse on background glow
      gsap.to(".aurora-glow-orb", {
        scale: 1.15,
        opacity: 0.75,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-center items-center pt-24 sm:pt-32 pb-12 sm:pb-20 overflow-hidden aurora-bg"
    >
      {/* Cyber Grid Texture Overlay */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />

      {/* Floating Aurora Glow Orbs */}
      <div className="aurora-glow-orb absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] md:w-[700px] h-[250px] sm:h-[400px] bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-purple-500/20 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 text-center w-full">
        {/* Top Floating Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-purple-500/10 px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm text-indigo-200 backdrop-blur-xl shadow-lg shadow-indigo-500/10 mb-5 sm:mb-8 max-w-full text-left sm:text-center"
        >
          <span className="flex h-2 w-2 shrink-0 rounded-full bg-cyan-400 animate-ping" />
          <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
          <span className="font-semibold text-white truncate sm:overflow-visible">Agra Exclusive</span>
          <span className="hidden xs:inline">· In-Home Private Mentorship (Ages 8–17)</span>
        </div>

        {/* Cinematic Headline */}
        <h1
          ref={headlineRef}
          className="mx-auto max-w-5xl text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.12] sm:leading-[1.1]"
        >
          Don&apos;t just let your child{" "}
          <span className="text-slate-400 font-light">consume</span> AI. <br className="hidden sm:inline" />
          Teach them to{" "}
          <span className="gradient-text-cyan text-glow">architect</span> it.
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
          Bespoke 1-on-1 AI engineering, Python programming, and computational thinking delivered directly to your residence in Agra.
        </p>

        {/* CTA Button Group */}
        <div
          ref={ctaRef}
          className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none mx-auto"
        >
          <a
            href="#book"
            className="w-full sm:w-auto group flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Book Free In-Home Discovery Class
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
          </a>
          <a
            href="#curriculum"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-slate-200 hover:bg-white/10 backdrop-blur-md transition hover:scale-[1.01] cursor-pointer"
          >
            <Layers className="h-4 w-4 text-cyan-400" />
            Explore Curriculum
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 sm:mt-12 mb-8 sm:mb-16 flex flex-wrap items-center justify-center gap-4 sm:gap-10 text-xs sm:text-sm font-medium text-slate-400">
          <div className="hero-trust-badge flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>100% In-Home &amp; Safe</span>
          </div>
          <div className="hero-trust-badge flex items-center gap-2">
            <Users className="h-4 w-4 text-cyan-400 shrink-0" />
            <span>1:1 Dedicated Mentor</span>
          </div>
          <div className="hero-trust-badge flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Real Shipped Software</span>
          </div>
        </div>

        {/* 3D Interactive Console */}
        <div className="w-full mt-2 sm:mt-4">
          <HeroConsole />
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 inset-x-0 h-20 sm:h-32 bg-gradient-to-t from-[#04060d] to-transparent pointer-events-none" />
    </section>
  );
}
