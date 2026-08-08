"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Home,
  Globe2,
  BrainCircuit,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function BentoGridSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            The High-Standard Advantage
          </motion.div>

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
          >
            Why Discerning Families in Agra <br />
            <span className="gradient-text-cyan">Choose FutureMinds AI</span>
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="mt-4 text-slate-400 text-base sm:text-lg"
          >
            Not another passive video course or crowded coaching center. An elite, tailored tech apprenticeship right at your doorstep.
          </motion.p>
        </div>

        {/* 21st.dev Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: 1-on-1 In-Home Mentorship (7 Cols) */}
          <SpotlightCard className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                  <Home className="h-6 w-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                  Agra Exclusive
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Private In-Home Tech Mentorship
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                Your child learns in the comfort and focus of their home. Our specialized mentors come equipped with individual tailored lesson plans, hardware kits, and one-on-one undivided attention.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-3 gap-4 text-center">
              <div className="p-3 rounded-xl bg-white/[0.03]">
                <div className="text-xl font-bold text-white">100%</div>
                <div className="text-xs text-slate-400 mt-1">Individual Pace</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03]">
                <div className="text-xl font-bold text-cyan-400">60-90m</div>
                <div className="text-xs text-slate-400 mt-1">Deep Sessions</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03]">
                <div className="text-xl font-bold text-indigo-400">Zero</div>
                <div className="text-xs text-slate-400 mt-1">Commute Hassle</div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Think -> Verify -> Create (5 Cols) */}
          <SpotlightCard
            className="md:col-span-5 flex flex-col justify-between"
            spotlightColor="rgba(6, 182, 212, 0.2)"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 mb-6">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                &quot;Think, Don&apos;t Just Copy&quot;
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                We ban mindless homework generation. Students master prompt architecture, debugging algorithms, and fact-checking hallucinated data.
              </p>
            </div>

            <div className="mt-6 space-y-2">
              {["Think First (Logic & Flowchart)", "Architect Prompt / Code", "Audit & Verify Output", "Iterate & Ship"].map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-cyan-500/5 border border-cyan-500/15 text-xs text-cyan-200"
                >
                  <span className="font-mono text-cyan-400 font-bold">0{idx + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 3: Live Student Portfolios (5 Cols) */}
          <SpotlightCard
            className="md:col-span-5 flex flex-col justify-between"
            spotlightColor="rgba(168, 85, 247, 0.2)"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-400 mb-6">
                <Globe2 className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Live Public Student Portfolios
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Instead of useless multiple-choice printouts, every student builds real web apps deployed on live domains to showcase to university admissions and competition juries.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-purple-500/30 flex items-center justify-center text-white font-bold text-xs">
                  JS
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">aarav-sharma.dev</div>
                  <div className="text-[11px] text-slate-400">6 Deployed AI Projects</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-purple-300" />
            </div>
          </SpotlightCard>

          {/* Card 4: Future Proof Skills for Top Careers (7 Cols) */}
          <SpotlightCard className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300">
                  Beyond School Curriculum
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Real Tech Stacks. No Toy Blocks.
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                We graduate students quickly from drag-and-drop concepts to authentic Python, Git version control, API integrations, and local LLM fine-tuning.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                "Python 3.12",
                "Prompt Architecture",
                "APIs & Webhooks",
                "Computer Vision",
                "Git & GitHub",
                "Next.js Basics",
                "Data & Analytics",
                "Ethical AI & Cybersecurity",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-300 hover:border-indigo-500/40 hover:text-white transition"
                >
                  {tag}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
