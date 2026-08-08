"use client";

import {
  ShieldCheck,
  Smartphone,
  MapPin,
  Laptop2,
  Video,
  Sparkles,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";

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

const neighborhoods = [
  "Civil Lines",
  "Dayalbagh",
  "Fatehabad Road",
  "Kamla Nagar",
  "Khandari",
  "Sanjay Place",
  "Shastripuram",
  "Tajganj",
  "Sikandra",
];

export function ParentExperience() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            The High-End Concierge
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Designed for Agra&apos;s <br />
            <span className="gradient-text-cyan">Most Discerning Families</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            We treat your child&apos;s tech education like a private masterclass—seamless, respectful, and uncompromisingly high standard.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <SpotlightCard key={p.title} className="p-8 border-white/10 bg-slate-900/60 flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{p.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Agra Neighborhood Banner */}
        <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-cyan-950/40 p-8 sm:p-10 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono font-bold uppercase tracking-wider mb-2">
                <MapPin className="h-4 w-4" />
                Prime Service Localities in Agra
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">
                Currently Scheduling In-Home Sessions Across:
              </h4>
              <p className="text-slate-400 text-sm">
                Strict limit of 6 active 1-on-1 student slots per neighborhood to ensure instructor focus and punctuality.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 max-w-md">
              {neighborhoods.map((n) => (
                <span
                  key={n}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-slate-200"
                >
                  📍 {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
