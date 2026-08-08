"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles, ArrowRight, Shield } from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";

export function PricingSection() {
  const [isQuarterly, setIsQuarterly] = useState(true);

  const tiers = [
    {
      name: "VIP In-Home 1-to-1",
      badge: "Signature Program",
      desc: "Dedicated private mentorship at your residence in Agra. Full individualized pace with dedicated instructor.",
      monthlyPrice: "₹6,999",
      quarterlyPrice: "₹5,949",
      period: "/month",
      billingNote: isQuarterly ? "Billed quarterly (₹17,847/qtr)" : "Billed monthly",
      highlight: false,
      features: [
        "2 private in-home sessions / week (60–75m)",
        "~8 high-focus sessions per month",
        "AI + Python + Algorithmic Logic roadmap",
        "1 tangible deployed project every month",
        "Bi-weekly video progress reports for parents",
        "Private Student Portfolio domain (.dev)",
        "In-home high-spec hardware kits provided during class",
      ],
    },
    {
      name: "Mastery & Hackathon Elite",
      badge: "Most Selected",
      desc: "For ambitious students targeting international science fairs, global hackathons, and top university portfolios.",
      monthlyPrice: "₹9,999",
      quarterlyPrice: "₹8,499",
      period: "/month",
      billingNote: isQuarterly ? "Billed quarterly (₹25,497/qtr)" : "Billed monthly",
      highlight: true,
      features: [
        "Everything in VIP 1-to-1 Program",
        "Extended 75–90 min deep architecture sessions",
        "Advanced Computer Vision, Neural Models & APIs",
        "Global Youth AI Hackathon submission guidance",
        "Priority 24/7 asynchronous WhatsApp mentor access",
        "Quarterly 1-on-1 Parent Strategy Consult",
        "Letter of Recommendation for international college admissions",
      ],
    },
    {
      name: "Boutique Sibling / Cohort",
      badge: "Great Value",
      desc: "For 2–3 friends or siblings learning together at one home location with peer dynamics.",
      monthlyPrice: "₹3,999",
      quarterlyPrice: "₹3,399",
      period: "/student/mo",
      billingNote: isQuarterly ? "Billed quarterly per student (₹10,197/qtr)" : "Billed monthly per student",
      highlight: false,
      features: [
        "2 interactive sessions / week at one residence",
        "Collaborative team projects & pair programming",
        "Multiplayer coding games & friendly challenges",
        "Individual student portfolios and reports",
        "Curriculum tailored to age-matched peer group",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative py-32 bg-[#030612]">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Transparent Investment
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            An Investment in Real Creation, <br />
            <span className="gradient-text-hero">Not Just Passive Tuition.</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Guaranteed high-standard private in-home mentorship in Agra. Zero hidden charges.
          </p>

          {/* Monthly / Quarterly Toggle */}
          <div className="mt-10 inline-flex items-center gap-3 p-1.5 rounded-full bg-slate-900 border border-white/10">
            <button
              onClick={() => setIsQuarterly(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                !isQuarterly
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsQuarterly(true)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                isQuarterly
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Quarterly Immersion
              <span className="px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-extrabold uppercase">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <SpotlightCard
              key={tier.name}
              className={`flex flex-col justify-between ${
                tier.highlight
                  ? "border-indigo-500/60 bg-gradient-to-b from-indigo-950/40 via-slate-900/80 to-slate-900/80 shadow-2xl shadow-indigo-500/20 md:-translate-y-2"
                  : "border-white/10 bg-slate-900/40"
              }`}
              spotlightColor={tier.highlight ? "rgba(99, 102, 241, 0.25)" : "rgba(6, 182, 212, 0.15)"}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono ${
                      tier.highlight
                        ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/40"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {tier.desc}
                </p>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                      {isQuarterly ? tier.quarterlyPrice : tier.monthlyPrice}
                    </span>
                    <span className="text-slate-400 text-sm">{tier.period}</span>
                  </div>
                  <div className="text-xs text-indigo-300 font-mono mt-2">
                    {tier.billingNote}
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    What&apos;s Included
                  </div>
                  {tier.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#book"
                className={`w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition hover:scale-[1.02] cursor-pointer ${
                  tier.highlight
                    ? "bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                Apply for Free Discovery Class
                <ArrowRight className="h-4 w-4" />
              </a>
            </SpotlightCard>
          ))}
        </div>

        {/* 100% Satisfaction Guarantee */}
        <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-2xl border border-white/10 bg-white/[0.02] flex items-center justify-center gap-4">
          <Shield className="h-8 w-8 text-cyan-400 shrink-0" />
          <div className="text-left text-xs sm:text-sm text-slate-300">
            <span className="font-bold text-white">Discovery Class Guarantee:</span> The 60-minute in-home discovery session is 100% complimentary and zero obligation. Experience the mentorship quality firsthand before enrolling.
          </div>
        </div>
      </div>
    </section>
  );
}
