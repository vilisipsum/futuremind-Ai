"use client";

import { useRef } from "react";
import { Check, X, ShieldAlert, Crown } from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { gsap, useGSAP } from "@/lib/gsap";

const comparisons = [
  {
    feature: "Learning Environment",
    others: "Crowded batch centers or passive recorded Zoom videos with 20+ kids",
    futureminds: "Dedicated private 1-on-1 mentor visiting your residence in Agra",
  },
  {
    feature: "Pace & Attention",
    others: "One-size-fits-all rote syllabus. Shy children get left behind",
    futureminds: "100% personalized roadmap adapted to your child's specific genius",
  },
  {
    feature: "AI Philosophy",
    others: "Generic copy-pasting or superficial toy block games",
    futureminds: "Engineering depth: Prompt architecture, logic loops, verified fact-checking",
  },
  {
    feature: "Student Output",
    others: "Meaningless completion certificates and paper printouts",
    futureminds: "Live deployed software & custom web portfolio on custom domain (.dev)",
  },
  {
    feature: "Parent Transparency",
    others: "Vague periodic marks without actionable insight",
    futureminds: "Bi-weekly video project demos and direct mentor consultation",
  },
];

export function ComparisonMatrix() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>(".matrix-row");
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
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
    <section ref={sectionRef} className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 md:pb-32 overflow-hidden scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
            <Crown className="h-3.5 w-3.5 text-amber-400" />
            The Elite Standard
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            How We Compare
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-sm sm:text-lg">
            A transparent contrast between traditional mass tuition and FutureMinds private mentorship.
          </p>
        </div>

        <div className="sm:hidden text-center text-[11px] font-mono text-cyan-400 mb-3 flex items-center justify-center gap-1.5">
          <span>👈 Swipe table horizontally to compare 👉</span>
        </div>

        <SpotlightCard className="p-0 sm:p-0 overflow-x-auto border-white/15 bg-slate-950/80 rounded-3xl shadow-2xl">
          <div className="min-w-[600px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="p-4 sm:p-6 text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider w-1/4">
                    Criterion
                  </th>
                  <th className="p-4 sm:p-6 text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider w-3/8">
                    <div className="flex items-center gap-2 text-rose-400">
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>Traditional Coding Classes</span>
                    </div>
                  </th>
                  <th className="p-4 sm:p-6 text-xs sm:text-sm font-semibold text-cyan-300 uppercase tracking-wider w-3/8 bg-indigo-500/10">
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>FutureMinds In-Home AI</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisons.map((c) => (
                  <tr key={c.feature} className="matrix-row hover:bg-white/[0.02] transition">
                    <td className="p-4 sm:p-6 text-xs sm:text-sm font-bold text-white">
                      {c.feature}
                    </td>
                    <td className="p-4 sm:p-6 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      <div className="flex items-start gap-2">
                        <X className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{c.others}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-xs sm:text-sm text-slate-100 font-medium leading-relaxed bg-indigo-500/5">
                      <div className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{c.futureminds}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
