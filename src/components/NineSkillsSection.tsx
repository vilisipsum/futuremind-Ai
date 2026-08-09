"use client";

import { useRef } from "react";
import {
  Brain,
  MessageSquareCode,
  Palette,
  Code2,
  Gamepad2,
  Smartphone,
  ShieldCheck,
  Cpu,
  Presentation,
  Sparkles,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { gsap, useGSAP } from "@/lib/gsap";

const skillsData = [
  {
    icon: Brain,
    title: "Artificial Intelligence & AI Tools",
    desc: "How AI actually works, neural foundations, and using industry tools to build real applications.",
    tag: "Core AI",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
  },
  {
    icon: MessageSquareCode,
    title: "Prompting & Problem-Solving",
    desc: "Ask better questions, break complex problems into small steps, and direct AI like a senior lead engineer.",
    tag: "Socratic Logic",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
  },
  {
    icon: Palette,
    title: "AI Creativity & Design",
    desc: "Generate images, vector graphics, digital stories, and UI assets with generative diffusion models.",
    tag: "Generative Media",
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/30",
  },
  {
    icon: Code2,
    title: "Coding & Website Building",
    desc: "From first Python logic loops to full HTML/CSS/JavaScript web applications deployed live on the web.",
    tag: "Full-Stack",
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/30",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    desc: "Design vector physics, character rules, collision detection, and high-score leaderboards.",
    tag: "3D & Arcade",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  },
  {
    icon: Smartphone,
    title: "App & Project Creation",
    desc: "Turn an idea into a working micro-app or AI chatbot that friends and family can use.",
    tag: "Product Studio",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Internet Safety & Responsible AI",
    desc: "Privacy protection, digital hygiene, fact-checking AI output, and ethical technology habits.",
    tag: "Safety Charter",
    accent: "text-rose-400 bg-rose-500/10 border-rose-500/30",
  },
  {
    icon: Cpu,
    title: "AI-Powered Hardware Projects",
    desc: "Connect vision cameras, sensors, and robotics controllers to interactive Python scripts.",
    tag: "Computer Vision",
    accent: "text-teal-400 bg-teal-500/10 border-teal-500/30",
  },
  {
    icon: Presentation,
    title: "Presentation & Communication",
    desc: "Demo day presentation skills: explaining code out loud with confidence to mentors and parents.",
    tag: "Soft Skills",
    accent: "text-indigo-300 bg-indigo-500/10 border-indigo-500/30",
  },
];

export function NineSkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".skill-card");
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
    <section ref={sectionRef} className="relative pt-16 sm:pt-24 pb-12 sm:pb-20 bg-[#030611] overflow-hidden scroll-mt-28">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] md:w-[700px] h-[280px] sm:h-[450px] bg-indigo-600/10 rounded-full blur-[90px] sm:blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            What Children Learn
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight break-words">
            Nine Skills That Shape <br className="hidden sm:inline" />
            <span className="gradient-text-cyan">The Next Ten Years.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            A balanced 360° foundation combining technical engineering, creative generative tools, ethical safety, and presentation confidence.
          </p>
        </div>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillsData.map((skill) => {
            const Icon = skill.icon;
            return (
              <SpotlightCard
                key={skill.title}
                className="skill-card p-5 sm:p-7 rounded-3xl border-white/10 bg-slate-950/70 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <div className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border ${skill.accent}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                      {skill.tag}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {skill.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
