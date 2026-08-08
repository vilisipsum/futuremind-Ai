"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Code,
  Brain,
  Rocket,
} from "lucide-react";
import { ThreeDTilt } from "./ui/ThreeDTilt";

const levelsData = [
  {
    id: "1",
    level: "LEVEL 01",
    badge: "Ages 8–10",
    title: "Digital Explorers & AI Logic",
    tagline: "From screen addiction to computational intuition & creative storytelling.",
    color: "from-emerald-400 to-teal-500",
    glow: "rgba(52, 211, 153, 0.2)",
    icon: Sparkles,
    topics: [
      "Computational Thinking & Algorithmic Loops",
      "Demystifying AI: How do Machines Actually Learn?",
      "Creative Prompt Engineering & Visual Story Generation",
      "Interactive Game Logic & Animation with Scratch",
      "Digital Hygiene, Safe Browsing & Anti-Cyberbullying",
    ],
    capstone: "Interactive Animated Storybook with Custom AI Voiceover",
    tools: ["Scratch 3.0", "Claude/GPT Kids Safe", "Canva Magic", "Blockly"],
  },
  {
    id: "2",
    level: "LEVEL 02",
    badge: "Ages 11–13",
    title: "AI Creators & Coding Apprentices",
    tagline: "Bridging visual programming to authentic Python and web development.",
    color: "from-sky-400 to-indigo-500",
    glow: "rgba(56, 189, 248, 0.2)",
    icon: Code,
    topics: [
      "Introduction to Python Syntax, Functions & Variables",
      "AI-Assisted Code Generation & Live Debugging",
      "Modern Web Fundamentals (HTML5, Modern CSS, Responsive Layouts)",
      "Generative Video & Sound Synthesizers",
      "Fact-Checking AI Hallucinations & Source Verification",
    ],
    capstone: "Personalized Agra Tourism Web Portal with AI Chatbot",
    tools: ["Python 3", "VS Code", "HTML5/CSS3", "HuggingFace Demos"],
  },
  {
    id: "3",
    level: "LEVEL 03",
    badge: "Ages 14–16",
    title: "Young AI Engineers & Data Architects",
    tagline: "Mastering real-world APIs, computer vision, and machine learning models.",
    color: "from-indigo-400 to-purple-500",
    glow: "rgba(99, 102, 241, 0.2)",
    icon: Brain,
    topics: [
      "Advanced Object-Oriented Python & Automation Scripts",
      "Building Custom REST APIs & Connecting Cloud Endpoints",
      "Computer Vision Basics (OpenCV & Gesture Tracking)",
      "Data Manipulation with Pandas & Real-World Datasets",
      "Git, GitHub Collaboration & Public Open-Source Portfolios",
    ],
    capstone: "Autonomous Computer Vision Hand Gesture Controller",
    tools: ["Python", "OpenCV", "FastAPI", "GitHub", "Pandas"],
  },
  {
    id: "4",
    level: "LEVEL 04",
    badge: "Ages 16–18",
    title: "Future Innovators & Product Founders",
    tagline: "Building production-grade AI micro-SaaS and university-ready capstone systems.",
    color: "from-amber-400 to-rose-500",
    glow: "rgba(251, 146, 60, 0.2)",
    icon: Rocket,
    topics: [
      "Autonomous Multi-Agent AI Frameworks",
      "Full-Stack Web Apps with Database Persistence",
      "Fine-Tuning Domain-Specific Small Language Models",
      "Product Strategy, UX Architecture & Lean Prototyping",
      "Global Hackathon Preparation & College Portfolio Curation",
    ],
    capstone: "Full-Stack AI Productivity SaaS Deployed on Custom Domain",
    tools: ["Next.js", "Python FastAPI", "Supabase", "Ollama/Local LLM", "Vercel"],
  },
];

export function CurriculumSection() {
  const [selectedId, setSelectedId] = useState("2");
  const activeLevel = levelsData.find((l) => l.id === selectedId) || levelsData[1];

  return (
    <section id="curriculum" className="relative py-32 bg-[#030611]/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Layers className="h-3.5 w-3.5" />
            Structured Excellence
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Four Levels of Mastery. <br />
            <span className="gradient-text-hero">Zero Fluff.</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            A continuous, rigorous pathway that grows alongside your child—from elementary logic to full-stack AI engineering.
          </p>
        </div>

        {/* Level Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {levelsData.map((lvl) => {
            const isSelected = lvl.id === selectedId;
            const Icon = lvl.icon;
            return (
              <button
                key={lvl.id}
                onClick={() => setSelectedId(lvl.id)}
                className={`relative p-5 rounded-2xl text-left border transition-all duration-300 ${
                  isSelected
                    ? "bg-slate-900 border-indigo-500/60 shadow-xl shadow-indigo-500/15"
                    : "bg-slate-950/60 border-white/5 hover:border-white/20 hover:bg-slate-900/40"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="level-glow-indicator"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/15 to-cyan-500/15 -z-10"
                  />
                )}
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-bold font-mono uppercase bg-gradient-to-r ${lvl.color} bg-clip-text text-transparent`}>
                    {lvl.level}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium px-2 py-0.5 rounded-md bg-white/5">
                    {lvl.badge}
                  </span>
                </div>
                <div className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
                  <Icon className="h-4 w-4 text-slate-300" />
                  {lvl.title.split("&")[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Deep-Dive Detail (3D Card) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLevel.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <ThreeDTilt intensity={6}>
              <div className="relative rounded-3xl border border-white/15 bg-slate-900/80 p-8 sm:p-12 backdrop-blur-2xl shadow-2xl overflow-hidden">
                {/* Glow accent */}
                <div
                  className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-40"
                  style={{ background: activeLevel.glow }}
                />

                <div className="grid md:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Overview & Syllabus */}
                  <div className="md:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-300">
                      <span>{activeLevel.level}</span>
                      <span>·</span>
                      <span>{activeLevel.badge}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                      {activeLevel.title}
                    </h3>
                    <p className="text-slate-300 text-base leading-relaxed">
                      {activeLevel.tagline}
                    </p>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Curriculum Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {activeLevel.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-3 text-slate-200 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Capstone & Tools */}
                  <div className="md:col-span-5 space-y-6">
                    {/* Capstone Box */}
                    <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6">
                      <div className="text-xs font-mono uppercase tracking-wider text-indigo-300 mb-2 flex items-center gap-1.5 font-bold">
                        <Sparkles className="h-4 w-4 text-indigo-400" />
                        Signature Capstone Project
                      </div>
                      <div className="text-lg font-bold text-white mb-2">
                        {activeLevel.capstone}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Presented live at the monthly parent showcase. Shipped to student&apos;s custom public portfolio.
                      </p>
                    </div>

                    {/* Tools Mastered */}
                    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Technologies &amp; Tooling
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeLevel.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-medium text-slate-200"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href="#book"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition hover:scale-[1.02]"
                    >
                      Enquire for this Age Group
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </ThreeDTilt>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
