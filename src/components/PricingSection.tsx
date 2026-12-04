"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { CheckCircle2, Sparkles, ArrowRight, Shield } from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { gsap, useGSAP } from "@/lib/gsap";

export function PricingSection() {
  const [isQuarterly, setIsQuarterly] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".pricing-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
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
        "Full AI & Python masterclass curriculum",
        "Peer hackathon challenges & multiplayer games",
        "Monthly parent progress updates",
        "All hardware & software tools provided",
      ],
    },
  ];

  return (
    <section ref={sectionRef} id="pricing" className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 bg-[#030612] scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            Transparent Investment in Your Child&apos;s Future
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Select Your Preferred Mentorship Tier
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            All plans include 100% in-home instruction in Agra, all hardware lab modules, and guaranteed deployed monthly projects.
          </p>

          {/* Quarterly / Monthly Toggle */}
          <div className="mt-6 sm:mt-8 inline-flex items-center gap-3 p-1.5 rounded-full bg-slate-950 border border-white/10 text-xs font-medium">
            <button
              onClick={() => setIsQuarterly(false)}
              className={`px-4 py-2 rounded-full transition cursor-pointer ${
                !isQuarterly ? "bg-indigo-600 text-white font-bold shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsQuarterly(true)}
              className={`px-4 py-2 rounded-full transition flex items-center gap-1.5 cursor-pointer ${
                isQuarterly ? "bg-indigo-600 text-white font-bold shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Quarterly Term</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* December 2026 Tuition Offers: Winter Bootcamp + ₹999 Starter Pack */}
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-cyan-500/10 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> December 2026 Winter Break Special
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                2-Week Winter AI &amp; Python Bootcamp — ₹4,999
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Small batches (5–8 kids) in Civil Lines, Dayalbagh &amp; Tajganj. Bring 1 friend = ₹1,000 off both!
              </p>
            </div>
            <Link
              href="/?plan=winter#book"
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-amber-500/20"
            >
              Claim Winter Seat <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-slate-900 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" /> Zero-Risk Trial Offer (Agra)
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                3-Class In-Home Starter Pack — ₹999
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Try 3 private 1-on-1 home sessions (Python, AI, or CBSE/ICSE Coding) before choosing a monthly/quarterly plan.
              </p>
            </div>
            <Link
              href="/?plan=starter#book"
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20"
            >
              Book ₹999 Starter Pack <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {tiers.map((tier) => (
            <SpotlightCard
              key={tier.name}
              className={`pricing-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative transition-all duration-300 ${
                tier.highlight
                  ? "bg-slate-900/90 border-cyan-500/50 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-500/30"
                  : "bg-slate-950/60 border-white/10"
              }`}
            >
              <div className="space-y-6">
                <div>
                  {/* Badge Header Row */}
                  <div className="mb-3">
                    {tier.highlight ? (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-cyan-500/20 border border-cyan-500/50 text-cyan-300 font-bold text-xs uppercase tracking-wider shadow-md shadow-cyan-500/10">
                        <Sparkles className="h-3.5 w-3.5 text-cyan-400 fill-current" />
                        <span>Most Selected</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 font-mono text-[11px] font-semibold">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  {/* Course Title */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {tier.desc}
                  </p>
                </div>

                <div className="border-y border-white/10 py-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {isQuarterly ? tier.quarterlyPrice : tier.monthlyPrice}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{tier.period}</span>
                  </div>
                  <div className="text-[11px] text-indigo-300 font-mono mt-1">
                    {tier.billingNote}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Included in Mentorship:
                  </span>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="#book"
                  className={`w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg cursor-pointer ${
                    tier.highlight
                      ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-500 text-white shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-[1.02]"
                      : "bg-white/10 hover:bg-white/15 text-white border border-white/15"
                  }`}
                >
                  Book Free In-Home Discovery Class <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Bottom Trust Guarantee */}
        <div className="mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-emerald-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">100% Satisfaction Guarantee</div>
              <div className="text-xs text-slate-400">
                If after your first discovery class you feel our mentorship isn&apos;t the perfect fit, pay absolutely zero.
              </div>
            </div>
          </div>
          <a
            href="#book"
            className="px-6 py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/20 transition whitespace-nowrap"
          >
            Claim Free Discovery Class
          </a>
        </div>
      </div>
    </section>
  );
}
