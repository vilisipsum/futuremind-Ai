"use client";

import { Check, X, Sparkles, ShieldAlert, Crown } from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";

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
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Crown className="h-3.5 w-3.5 text-amber-400" />
            The Elite Standard
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            How We Compare
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            A transparent contrast between traditional mass tuition and FutureMinds private mentorship.
          </p>
        </div>

        <SpotlightCard className="p-0 sm:p-0 overflow-x-auto border-white/15 bg-slate-950/80">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="p-6 text-sm font-semibold text-slate-400 uppercase tracking-wider w-1/4">
                  Criterion
                </th>
                <th className="p-6 text-sm font-semibold text-slate-400 uppercase tracking-wider w-3/8">
                  <div className="flex items-center gap-2 text-rose-400">
                    <ShieldAlert className="h-4 w-4" />
                    Standard Tuition / Online Courses
                  </div>
                </th>
                <th className="p-6 text-sm font-semibold text-indigo-300 uppercase tracking-wider w-3/8 bg-indigo-500/10 border-l border-r border-indigo-500/20">
                  <div className="flex items-center gap-2 text-cyan-300">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    FutureMinds AI Private Mentorship
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {comparisons.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02] transition">
                  <td className="p-6 font-semibold text-white align-top">
                    {row.feature}
                  </td>
                  <td className="p-6 text-slate-400 align-top">
                    <div className="flex items-start gap-3">
                      <X className="h-4 w-4 text-rose-400 shrink-0 mt-1" />
                      <span>{row.others}</span>
                    </div>
                  </td>
                  <td className="p-6 text-slate-100 align-top bg-indigo-500/[0.04] border-l border-r border-indigo-500/20">
                    <div className="flex items-start gap-3 font-medium">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{row.futureminds}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SpotlightCard>
      </div>
    </section>
  );
}
