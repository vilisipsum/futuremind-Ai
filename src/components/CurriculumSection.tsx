"use client";

import React, { useState, useRef } from "react";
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
import { gsap, useGSAP } from "@/lib/gsap";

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
    glow: "rgba(245, 158, 11, 0.2)",
    icon: Rocket,
    topics: [
      "Building & Deploying Next.js / React Web Applications",
      "RAG Systems & Vector Database Integration (Pinecone/Chroma)",
      "Fine-Tuning Open-Source LLMs for Domain Specific Use Cases",
      "Ethical AI Governance, Data Privacy & Model Evaluation",
      "Product Strategy, Pitch Deck Creation & Live Vercel Deployment",
    ],
    capstone: "Deployed Full-Stack AI Micro-SaaS App with Payment Mock",
    tools: ["Next.js", "React", "Tailwind CSS", "Vercel", "OpenAI API"],
  },
];

export function CurriculumSection() {
  const [activeLevel, setActiveLevel] = useState("1");
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tabs = gsap.utils.toArray<HTMLElement>(".curriculum-tab");
      tabs.forEach((tab) => {
        gsap.fromTo(
          tab,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: tab,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  const currentLevel = levelsData.find((l) => l.id === activeLevel) || levelsData[0];
  const IconComponent = currentLevel.icon;

  return (
    <section ref={sectionRef} id="curriculum" className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 bg-[#020409] scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            Comprehensive Progressive Roadmap
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            4-Level Masterclass Roadmap <br className="hidden sm:inline" />
            <span className="gradient-text-cyan">Tailored to Your Child&apos;s Age</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            From first logic loops to deploying production AI micro-apps. Select a level to explore the curriculum.
          </p>
        </div>

        {/* Level Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-4xl mx-auto mb-8 sm:mb-12">
          {levelsData.map((l) => {
            const isActive = activeLevel === l.id;
            return (
              <button
                key={l.id}
                onClick={() => setActiveLevel(l.id)}
                className={`curriculum-tab p-3 sm:p-4 rounded-2xl border text-left transition-all duration-300 relative cursor-pointer ${
                  isActive
                    ? "bg-slate-900 border-cyan-500/50 shadow-xl shadow-cyan-500/10 text-white"
                    : "bg-slate-950/60 border-white/5 text-slate-400 hover:border-white/20 hover:bg-slate-900/50"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono mb-1">
                  <span className={isActive ? "text-cyan-400 font-bold" : "text-slate-500"}>
                    {l.level}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-white/5 text-slate-300">
                    {l.badge}
                  </span>
                </div>
                <div className="font-bold text-xs sm:text-base tracking-tight truncate">
                  {l.title.split("&")[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Detail Display */}
        <ThreeDTilt className="max-w-4xl mx-auto">
          <div className="p-6 sm:p-10 md:p-12 rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl relative overflow-hidden shadow-2xl">
            {/* Ambient Top Glow */}
            <div
              className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none -z-10 transition-all duration-700"
              style={{ background: currentLevel.glow }}
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left Column: Details */}
              <div className="md:col-span-7 space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r ${currentLevel.color} text-slate-950 font-bold`}>
                    <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                      {currentLevel.level} ({currentLevel.badge})
                    </span>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
                      {currentLevel.title}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-300 text-xs sm:text-base leading-relaxed italic border-l-2 border-cyan-500/40 pl-3 sm:pl-4">
                  &ldquo;{currentLevel.tagline}&rdquo;
                </p>

                <div className="space-y-2.5 sm:space-y-3">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Core Learning Modules
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {currentLevel.topics.map((topic, i) => (
                      <li key={i} className="flex items-start gap-2 sm:gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Capstone & Tools */}
              <div className="md:col-span-5 space-y-5 sm:space-y-6 flex flex-col justify-between h-full border-t md:border-t-0 md:border-l border-white/10 pt-5 md:pt-0 md:pl-8">
                <div className="p-4 sm:p-6 rounded-2xl bg-slate-950/80 border border-white/10 space-y-2.5 sm:space-y-3">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                    <Rocket className="h-3.5 w-3.5" /> Flagship Capstone
                  </span>
                  <div className="text-sm sm:text-base font-bold text-white leading-snug">
                    {currentLevel.capstone}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                    Shipped and presented to parents during the final graduation showcase.
                  </p>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Stack &amp; Developer Tools
                  </h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {currentLevel.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono text-cyan-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#book"
                  className="w-full py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/20 transition cursor-pointer"
                >
                  Enroll in {currentLevel.level} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </ThreeDTilt>
      </div>
    </section>
  );
}
