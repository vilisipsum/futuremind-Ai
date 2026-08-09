"use client";

import { useRef } from "react";
import {
  ShieldCheck,
  Smartphone,
  MapPin,
  Laptop2,
  Video,
  Sparkles,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { SITE_CONFIG } from "@/lib/config";
import { gsap, useGSAP } from "@/lib/gsap";

const pillars = [
  {
    icon: Laptop2,
    title: "White-Glove Hardware & Lab Setup",
    desc: "Our mentors bring high-performance computing hardware, vision cameras, and robotics controllers directly to your study room in Agra.",
  },
  {
    icon: Video,
    title: "Bi-Weekly Video Showcase Reels",
    desc: "Parents receive a 60-second video of their child presenting their working code and explaining the underlying algorithmic logic.",
  },
  {
    icon: ShieldCheck,
    title: "Ethical & Safe AI Guardrails",
    desc: "Strict sandbox environments ensure children only interact with verified, child-safe educational models with zero inappropriate data exposure.",
  },
  {
    icon: Smartphone,
    title: "Dedicated Parent WhatsApp Concierge",
    desc: "Direct, high-priority communication with your child's lead instructor for scheduling flexibility, progress reviews, and advice.",
  },
];

export function ParentExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".pillar-card");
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
    <section ref={sectionRef} className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 overflow-hidden scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            The High-End Concierge
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Designed for Agra&apos;s <br className="hidden sm:inline" />
            <span className="gradient-text-cyan">Most Discerning Families</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            We treat your child&apos;s tech education like a private masterclass—seamless, respectful, and uncompromisingly high standard.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-12 sm:mb-16">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <SpotlightCard key={p.title} className="pillar-card p-6 sm:p-8 border-white/10 bg-slate-900/60 flex items-start gap-4 sm:gap-5 rounded-3xl">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-slate-400 text-xs sm:text-base leading-relaxed">{p.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Localities Banner */}
        <div className="p-6 sm:p-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-indigo-950/40 via-cyan-950/30 to-purple-950/40 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            <MapPin className="h-4 w-4" />
            Active In-Home Mentorship Localities ({SITE_CONFIG.city})
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {SITE_CONFIG.primaryLocalities.map((loc) => (
              <span
                key={loc}
                className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-200"
              >
                📍 {loc}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            Don&apos;t see your locality? We expand to select private gated colonies across Greater Agra upon request.
          </p>
        </div>
      </div>
    </section>
  );
}
