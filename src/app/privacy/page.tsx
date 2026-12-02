import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Child data protection, parent confidentiality, and privacy policy for FutureMinds AI.",
  alternates: {
    canonical: "https://www.futuremindsai.online/privacy",
  },
  openGraph: {
    title: "Privacy Policy | FutureMinds AI",
    description: "Child data protection, parent confidentiality, and privacy policy for FutureMinds AI.",
    url: "https://www.futuremindsai.online/privacy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | FutureMinds AI",
    description: "Child data protection, parent confidentiality, and privacy policy for FutureMinds AI.",
  },
};

export default function PrivacyPolicyPage() {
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono mb-4">
            <ShieldCheck className="h-3.5 w-3.5" />
            DPDP Act &amp; Child Privacy Compliant
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Privacy Policy &amp; Child Data Protection
          </h1>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Last Updated: March 2026 · FutureMinds AI ({SITE_CONFIG.city}, India)
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-10 text-sm sm:text-base leading-relaxed text-slate-300">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="h-5 w-5 text-cyan-400" /> 1. Our Ironclad Commitment to Minors
            </h2>
            <p>
              At {SITE_CONFIG.name}, protecting the privacy of children (aged 8–17) and their families is our highest priority. We comply strictly with the provisions of the Digital Personal Data Protection Act (DPDP Act, India) and international children&apos;s digital safety benchmarks.
            </p>
            <p>
              We <strong className="text-white">never sell, rent, or commercialize</strong> personal data or project work created by students to any third party or marketing network.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Eye className="h-5 w-5 text-indigo-400" /> 2. Information We Collect
            </h2>
            <p>
              We collect only the minimum necessary information to administer personalized in-home mentorship:
            </p>
            <ul className="space-y-2.5 list-disc pl-5 text-slate-300">
              <li>
                <strong className="text-white">Parent / Guardian Information:</strong> Full name, WhatsApp phone number, residential locality in {SITE_CONFIG.city}, and billing records.
              </li>
              <li>
                <strong className="text-white">Student Information:</strong> First name, age group, existing coding proficiency, and learning milestones.
              </li>
              <li>
                <strong className="text-white">Project Submissions:</strong> Code scripts, digital art, games, and web projects developed during instructional sessions.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-purple-400" /> 3. In-Home Mentorship &amp; AI Sandboxes
            </h2>
            <p>
              During in-home classes in {SITE_CONFIG.city}:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="font-bold text-white text-sm mb-1">Grounded Child-Safe LLMs</div>
                <p className="text-xs text-slate-400">
                  AI tools used in classes are restricted to educationally filtered sandbox accounts with zero training on student prompts.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="font-bold text-white text-sm mb-1">Local Computer Vision Processing</div>
                <p className="text-xs text-slate-400">
                  Video feeds for gesture detection or OpenCV modules run 100% locally on device memory and are never uploaded or recorded to cloud servers.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" /> 4. Student Portfolios &amp; Parental Consent
            </h2>
            <p>
              Student project websites or demo reels are published publicly under custom domain portfolios (e.g. <code>student.dev</code>) <strong className="text-white">only with written consent</strong> from the parent or legal guardian. Parents maintain the permanent right to request that any project be removed or made private at any time.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">5. Your Data Rights &amp; Contact</h2>
            <p>
              Parents have the right to inspect, update, or permanently delete all stored records concerning their child. For data requests or privacy inquiries, contact our data protection coordinator directly:
            </p>
            <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-xs sm:text-sm">
              <div><strong className="text-white">Email:</strong> {SITE_CONFIG.email}</div>
              <div><strong className="text-white">WhatsApp Desk:</strong> {SITE_CONFIG.displayPhone}</div>
              <div><strong className="text-white">Headquarters:</strong> {SITE_CONFIG.city}, Uttar Pradesh, India</div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
