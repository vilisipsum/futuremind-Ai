"use client";

import { motion } from "framer-motion";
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

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center pt-32 pb-20 overflow-hidden aurora-bg">
      {/* Cyber Grid Texture Overlay */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Floating Aurora Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-purple-500/20 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-subtle" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center">
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-purple-500/10 px-4 py-1.5 text-xs sm:text-sm text-indigo-200 backdrop-blur-xl shadow-lg shadow-indigo-500/10 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <MapPin className="h-3.5 w-3.5 text-cyan-400" />
          <span className="font-semibold text-white">Agra Exclusive</span> · In-Home Private Mentorship for Ages 8–17
        </motion.div>

        {/* Cinematic Headline */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={1}
          className="mx-auto max-w-5xl text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
        >
          Don&apos;t just let your child{" "}
          <span className="text-slate-400 font-light">consume</span> AI. <br />
          Teach them to{" "}
          <span className="gradient-text-cyan text-glow">architect</span> it.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={2}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-xl text-slate-300 font-normal leading-relaxed"
        >
          Bespoke 1-on-1 AI engineering, Python programming, and computational thinking delivered directly to your residence in Agra.
        </motion.p>

        {/* CTA Button Group */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={3}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#book"
            className="w-full sm:w-auto group flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:scale-[1.03] active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            Book Free In-Home Discovery Class
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
          </a>
          <a
            href="#curriculum"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-8 py-4 text-base font-semibold text-slate-200 hover:bg-white/10 backdrop-blur-md transition hover:scale-[1.02]"
          >
            <Layers className="h-4 w-4 text-cyan-400" />
            Explore Curriculum
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12 mb-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-medium text-slate-400"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>100% In-Home &amp; Safe</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-cyan-400" />
            <span>1:1 Dedicated Mentor</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-400" />
            <span>Real Shipped Software</span>
          </div>
        </motion.div>

        {/* 3D Interactive Console */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-4"
        >
          <HeroConsole />
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#04060d] to-transparent pointer-events-none" />
    </section>
  );
}
