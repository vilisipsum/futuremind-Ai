import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Cookie, ShieldCheck, Check, Settings } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie usage policy, digital hygiene, and preference management for FutureMinds AI.",
  alternates: {
    canonical: "https://www.futuremindsai.online/cookies",
  },
  openGraph: {
    title: "Cookie Policy | FutureMinds AI",
    description: "Cookie usage policy, digital hygiene, and preference management for FutureMinds AI.",
    url: "https://www.futuremindsai.online/cookies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | FutureMinds AI",
    description: "Cookie usage policy, digital hygiene, and preference management for FutureMinds AI.",
  },
};

export default function CookiesPage() {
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-4">
            <Cookie className="h-3.5 w-3.5" />
            Transparent Data Hygiene
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Cookie Policy
          </h1>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Effective Date: March 2026 · FutureMinds AI ({SITE_CONFIG.city}, India)
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-10 text-sm sm:text-base leading-relaxed text-slate-300">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" /> 1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files placed on your device by web browsers. They help websites remember preferences, understand how users navigate pages, and ensure smooth interactive performance.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Cookie className="h-5 w-5 text-cyan-400" /> 2. Cookies We Use
            </h2>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="flex items-center gap-2 font-bold text-white text-base mb-1">
                  <Check className="h-4 w-4 text-emerald-400" /> Essential &amp; Security Cookies (Strictly Required)
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Required for page rendering, SSL authentication, security against automated spam attacks on booking forms, and remembering cookie consent status.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="flex items-center gap-2 font-bold text-white text-base mb-1">
                  <Check className="h-4 w-4 text-cyan-400" /> Preference &amp; Functionality Cookies
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Stores your selected curriculum level or neighborhood filters so you don&apos;t have to re-select them during your browsing session.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="flex items-center gap-2 font-bold text-white text-base mb-1">
                  <Check className="h-4 w-4 text-indigo-400" /> Anonymous Performance Analytics
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Aggregated, non-personally identifiable telemetry to measure load times, frame rates on interactive 3D elements, and server health.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Settings className="h-5 w-5 text-indigo-400" /> 3. Managing Your Cookie Preferences
            </h2>
            <p>
              You can control and manage cookies through your browser settings. You can delete existing cookies and block new ones at any time:
            </p>
            <ul className="space-y-1.5 list-disc pl-5 text-slate-300 text-xs sm:text-sm">
              <li>Google Chrome: Settings → Privacy &amp; Security → Cookies and other site data</li>
              <li>Apple Safari: Preferences → Privacy → Manage Website Data</li>
              <li>Mozilla Firefox: Settings → Privacy &amp; Security → Cookies &amp; Site Data</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">4. Contact Our Web Team</h2>
            <p>
              If you have questions regarding our digital hygiene and cookie practices, reach out to:
            </p>
            <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-xs sm:text-sm">
              <div><strong className="text-white">Email:</strong> {SITE_CONFIG.email}</div>
              <div><strong className="text-white">WhatsApp Concierge:</strong> {SITE_CONFIG.displayPhone}</div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
