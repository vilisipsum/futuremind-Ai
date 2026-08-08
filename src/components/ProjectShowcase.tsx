"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareCode,
  BookOpen,
  Gamepad2,
  Globe2,
  BrainCircuit,
  Rocket,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";

const showcaseProjects = [
  {
    month: "Month 01",
    title: "Personalized AI Study Partner",
    category: "Prompt Architecture & Logic",
    desc: "Students program an interactive AI tutor trained on their actual school syllabus that quizzed them and explains difficult concepts with analogies.",
    icon: MessageSquareCode,
    skills: ["System Prompts", "Fact Grounding", "Conditional Logic"],
    previewText: "Quiz Mode: Generating 5 custom math puzzles with step-by-step hints.",
    accent: "from-blue-500 to-indigo-500",
  },
  {
    month: "Month 02",
    title: "Interactive AI Graphic Novel",
    category: "Generative Media & Story Branching",
    desc: "A multimodal choose-your-own-adventure digital comic book featuring AI-generated illustrations, dynamic sound effects, and branching storylines.",
    icon: BookOpen,
    skills: ["Image Diffusion", "Audio Synthesis", "Narrative Tree"],
    previewText: "Chapter 4: 'If you choose to explore the Martian canyon, turn to Page 14.'",
    accent: "from-purple-500 to-pink-500",
  },
  {
    month: "Month 03",
    title: "Custom 2D/3D Arcade Game",
    category: "Game Physics & Algorithmic Loops",
    desc: "A fully playable space combat or physics obstacle game with particle effects, score counters, collision detection, and boss difficulty curves.",
    icon: Gamepad2,
    skills: ["Event Loops", "Collision Physics", "Audio FX"],
    previewText: "Player Score: 4,820 · High Score Sync Active · 60 FPS",
    accent: "from-cyan-500 to-teal-500",
  },
  {
    month: "Month 04",
    title: "Live Cloud Web Application",
    category: "Full-Stack Development",
    desc: "A custom web application built with modern HTML/CSS/JavaScript and deployed to a public URL that family and friends across the globe can interact with.",
    icon: Globe2,
    skills: ["Responsive UI", "DOM Manipulation", "Cloud Hosting"],
    previewText: "Deployed to https://agra-heritage-explorer.vercel.app",
    accent: "from-emerald-500 to-cyan-500",
  },
  {
    month: "Month 05",
    title: "Intelligent Neural Chatbot",
    category: "RAG & Vector Knowledge",
    desc: "A custom chatbot connected to private PDFs and documents that answers questions strictly from verified sources without hallucinations.",
    icon: BrainCircuit,
    skills: ["Document Ingestion", "Embeddings", "Safety Guardrails"],
    previewText: "Document 'Solar_System_Encyclopedia.pdf' indexed (142 chunks).",
    accent: "from-indigo-500 to-purple-500",
  },
  {
    month: "Month 06",
    title: "Autonomous Agent Capstone",
    category: "Production AI Showcase",
    desc: "The final magnum opus presented live at the Parents Demo Day: an autonomous multi-step software system published on the student's personal portfolio.",
    icon: Rocket,
    skills: ["Multi-Agent Orchestration", "API Webhooks", "Public Showcase"],
    previewText: "Final Demo Rating: 99.5% · Ready for Global Hackathon Entry",
    accent: "from-amber-500 to-rose-500",
  },
];

export function ProjectShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = showcaseProjects[activeIdx];

  return (
    <section id="projects" className="relative py-32 bg-[#02050f]">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Flagship 6-Month Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            One Shipped Masterpiece <br />
            <span className="gradient-text-gold">Every Single Month.</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            No endless theory worksheets. Every 4 weeks culminates in a working, tangible product you can test on your phone.
          </p>
        </div>

        {/* Timeline Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {showcaseProjects.map((p, idx) => {
            const isSelected = idx === activeIdx;
            const ItemIcon = p.icon;
            return (
              <button
                key={p.month}
                onClick={() => setActiveIdx(idx)}
                className={`p-4 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "bg-slate-900 border-indigo-500/60 shadow-lg shadow-indigo-500/20"
                    : "bg-slate-950/60 border-white/5 hover:border-white/20 hover:bg-slate-900/40"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-indigo-400">
                    {p.month}
                  </span>
                  <ItemIcon className={`h-4 w-4 ${isSelected ? "text-cyan-400" : "text-slate-500"}`} />
                </div>
                <div className="text-xs font-bold text-white line-clamp-2">
                  {p.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Showcase Feature Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.month}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <SpotlightCard className="p-8 sm:p-12 border-white/15 bg-slate-900/70">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold">
                      {current.month}
                    </span>
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      {current.category}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                    {current.title}
                  </h3>

                  <p className="text-slate-300 text-base leading-relaxed">
                    {current.desc}
                  </p>

                  <div className="pt-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      Skills Compounded
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {current.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-white/15 bg-black/60 p-6 space-y-4 shadow-2xl">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                        <span className="font-mono text-xs text-slate-300">Live Simulation</span>
                      </div>
                      <span className="text-[11px] text-indigo-400 font-mono">Build v1.4</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/90 border border-white/5 font-mono text-xs text-slate-300 leading-relaxed min-h-[100px] flex items-center">
                      {current.previewText}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                      <span>Showcase Ready</span>
                      <span className="text-cyan-400 flex items-center gap-1">
                        Parents Demo Day <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
