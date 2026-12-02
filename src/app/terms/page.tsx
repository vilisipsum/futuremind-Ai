import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BookOpen, Clock, ShieldCheck, Scale, Award } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Service & Enrollment Agreement",
  description: "Terms of service, in-home class policies, and student intellectual property rights for FutureMinds AI.",
  alternates: {
    canonical: "https://www.futuremindsai.online/terms",
  },
  openGraph: {
    title: "Terms of Service & Enrollment Agreement | FutureMinds AI",
    description: "Terms of service, in-home class policies, and student intellectual property rights for FutureMinds AI.",
    url: "https://www.futuremindsai.online/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service & Enrollment Agreement | FutureMinds AI",
    description: "Terms of service, in-home class policies, and student intellectual property rights for FutureMinds AI.",
  },
};

export default function TermsPage() {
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Scale className="h-3.5 w-3.5" />
            Clear &amp; Transparent Standards
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Terms of Service &amp; Enrollment Agreement
          </h1>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Effective Date: March 2026 · FutureMinds AI ({SITE_CONFIG.city}, India)
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-10 text-sm sm:text-base leading-relaxed text-slate-300">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyan-400" /> 1. Mentorship Framework &amp; Home Sessions
            </h2>
            <p>
              {SITE_CONFIG.name} provides personalized, in-home instruction in artificial intelligence, computer science, and algorithmic problem-solving for children aged 8–17 within designated localities in {SITE_CONFIG.city}.
            </p>
            <p>
              Each enrollment includes scheduled weekly sessions (typically 60 to 90 minutes), dedicated instructor visits, custom learning software, and monthly project capstone reviews.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-indigo-400" /> 2. 24-Hour Rescheduling &amp; Exam Banking Policy
            </h2>
            <p>
              We understand school test schedules and family travel happen. We operate a fair, flexible attendance system:
            </p>
            <ul className="space-y-2 list-disc pl-5 text-slate-300">
              <li>
                <strong className="text-white">Advance Notice:</strong> Classes rescheduled with at least 24 hours&apos; notice via the WhatsApp concierge will be banked and rescheduled without penalty.
              </li>
              <li>
                <strong className="text-white">Exam Freeze:</strong> Families may freeze their mentorship plan for up to 3 consecutive weeks during official school term examinations.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-400" /> 3. Intellectual Property (Students Own 100%)
            </h2>
            <p>
              <strong className="text-white">Every line of code, game, application, and artwork created by the student belongs 100% to the student and their family.</strong> {SITE_CONFIG.name} claims zero ownership or patent rights over student creations.
            </p>
            <p>
              We may feature screenshots or video project demonstrations in promotional showcases only upon receiving express written parental approval.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" /> 4. In-Home Safety &amp; Code of Conduct
            </h2>
            <p>
              All {SITE_CONFIG.name} mentors undergo comprehensive background checks and identity verification. An adult family member or guardian is encouraged to be present in the residence during instructional sessions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">5. Fees, Subscriptions &amp; Cancellations</h2>
            <p>
              Tuition fees are billed monthly or quarterly as chosen upon enrollment. Monthly enrollments may be cancelled at the end of any billing cycle with 7 days&apos; advance notice. Quarterly immersion packages carry a 15% discount and are non-refundable once the third week of instruction has commenced.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">6. Questions &amp; Support</h2>
            <p>
              For inquiries regarding enrollment terms or schedule coordination, please contact:
            </p>
            <div className="p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-xs sm:text-sm">
              <div><strong className="text-white">Email:</strong> {SITE_CONFIG.email}</div>
              <div><strong className="text-white">WhatsApp Desk:</strong> {SITE_CONFIG.displayPhone}</div>
              <div><strong className="text-white">Operational Jurisdiction:</strong> {SITE_CONFIG.city}, Uttar Pradesh, India</div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
