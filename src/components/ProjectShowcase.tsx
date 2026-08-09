"use client";

import React, { useState, useRef } from "react";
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
import { gsap, useGSAP } from "@/lib/gsap";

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
    category: "API Integration & NLP",
    desc: "A conversational assistant connected to live web APIs that answers real-time weather, news, or specialized academic queries with citations.",
    icon: BrainCircuit,
    skills: ["REST APIs", "JSON Parsing", "Async Functions"],
    previewText: "User: 'What is the AQI in Agra right now?' → Chatbot: '142 PM2.5 (Moderate)'",
    accent: "from-indigo-500 to-purple-500",
  },
  {
    month: "Month 06",
    title: "Autonomous Hardware / Vision System",
    category: "Computer Vision & IoT",
    desc: "Capstones vary by student interest: gesture-driven game controllers, webcam face mask detectors, or voice-activated home automation prototypes.",
    icon: Rocket,
    skills: ["OpenCV", "MediaPipe", "Hardware Serial"],
    previewText: "MediaPipe Landmarks: 21 points detected · Latency 14ms",
    accent: "from-amber-500 to-rose-500",
  },
];

export function ProjectShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = showcaseProjects[activeIdx];
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const btns = gsap.utils.toArray<HTMLElement>(".showcase-month-btn");
      btns.forEach((btn) => {
        gsap.fromTo(
          btn,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: btn,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="projects" className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 bg-[#02050f] scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Flagship 6-Month Roadmap
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            One Shipped Masterpiece <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Every Single Month.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            No endless theory worksheets. Every 4 weeks culminates in a working, tangible product you can test on your phone.
          </p>
        </div>

        {/* Timeline Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          {showcaseProjects.map((p, idx) => {
            const isSelected = idx === activeIdx;
            const ItemIcon = p.icon;
            return (
              <button
                key={p.month}
                onClick={() => setActiveIdx(idx)}
                className={`showcase-month-btn p-3 sm:p-4 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 border-indigo-500/50 shadow-lg shadow-indigo-500/20 text-white"
                    : "bg-slate-950/60 border-white/5 text-slate-400 hover:border-white/20 hover:bg-slate-900/50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] sm:text-xs font-mono ${isSelected ? "text-cyan-400 font-bold" : "text-slate-500"}`}>
                    {p.month}
                  </span>
                  <ItemIcon className={`h-4 w-4 ${isSelected ? "text-cyan-400" : "text-slate-500"}`} />
                </div>
                <div className="font-bold text-xs sm:text-sm tracking-tight truncate">
                  {p.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Project Highlight Card */}
        <SpotlightCard className="p-6 sm:p-10 rounded-3xl bg-slate-900/80 border border-white/10 max-w-4xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-mono">
                <span>{current.month}</span> · <span>{current.category}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {current.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
                {current.desc}
              </p>

              <div className="space-y-2 pt-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Key Engineering Concepts Mastered:
                </span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {current.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[11px] sm:text-xs font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-slate-950 border border-white/10 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-3 text-[11px]">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  LIVE DEMO PREVIEW
                </span>
                <span>VERCEL HOSTED</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 text-slate-300 text-xs leading-relaxed italic">
                &ldquo;{current.previewText}&rdquo;
              </div>

              <a
                href="#book"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 hover:shadow-lg transition cursor-pointer"
              >
                Reserve Month 1 Seat <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
