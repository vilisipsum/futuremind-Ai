import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck, Heart, UserCheck, EyeOff, Sparkles, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Child Safety & AI Ethics Charter",
  description: "Our comprehensive safety protocol, verified mentor standards, and ethical AI curriculum for kids in Agra.",
  alternates: {
    canonical: "https://www.futuremindsai.online/child-safety",
  },
  openGraph: {
    title: "Child Safety & AI Ethics Charter | FutureMinds AI",
    description: "Our comprehensive safety protocol, verified mentor standards, and ethical AI curriculum for kids in Agra.",
    url: "https://www.futuremindsai.online/child-safety",
  },
  twitter: {
    card: "summary_large_image",
    title: "Child Safety & AI Ethics Charter | FutureMinds AI",
    description: "Our comprehensive safety protocol, verified mentor standards, and ethical AI curriculum for kids in Agra.",
  },
};

export default function ChildSafetyPage() {
  const safetyProtocols = [
    {
      icon: UserCheck,
      title: "1. Rigorous Mentor Vetting & Background Checks",
      desc: "Every mentor entering a student's home in Agra undergoes thorough identity verification, academic credential auditing, and strict child safety pedagogy training.",
    },
    {
      icon: ShieldCheck,
      title: "2. Filtered & Child-Safe AI Sandboxes",
      desc: "Students code using closed enterprise educational LLM accounts with strict safety guardrails, eliminating exposure to inappropriate content or unchecked internet feeds.",
    },
    {
      icon: Heart,
      title: "3. 'Think First, Audit Always' Anti-Cheating Charter",
      desc: "We strictly ban homework generation. Students are trained to use AI for Socratic questioning, logic verification, and understanding code architectures.",
    },
    {
      icon: EyeOff,
      title: "4. Zero Domestic Data or Video Harvesting",
      desc: "All computer vision, OpenCV camera experiments, and voice modules run strictly in local device volatile memory. No video or audio from the home is ever recorded or uploaded to the cloud.",
    },
    {
      icon: Sparkles,
      title: "5. Healthy Screen-Time Ergonomics",
      desc: "Classes alternate between active computational thinking on paper/flowcharts, hands-on hardware manipulation, and active coding—preventing passive screen fatigue.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#04060d] text-slate-200">
      <Navbar />

      <div className="mx-auto max-w-4xl px-5 pt-36 pb-24">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition" />
          Back to Homepage
        </Link>

        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-4">
            <ShieldCheck className="h-3.5 w-3.5" />
            Safety &amp; Ethics Charter
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Child Safety &amp; Responsible AI Protocol
          </h1>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            How we protect, nurture, and ethically empower young minds in {SITE_CONFIG.city}.
          </p>
        </div>

        {/* Protocols Grid */}
        <div className="space-y-6">
          {safetyProtocols.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-cyan-400">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Parents Welcome Notice */}
        <div className="mt-12 p-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-indigo-950/40 to-cyan-950/40">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            Open-Door Policy for Parents
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Parents in {SITE_CONFIG.city} are warmly welcomed and encouraged to observe any portion of our in-home sessions. Our mentors provide an open debrief after every class detailing exactly what concepts were explored and answered.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
