import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Calendar,
} from "lucide-react";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

export const metadata: Metadata = {
  title: "CBSE & ICSE Python, AI (Code 417) & Coding Home Tutor in Agra",
  description:
    "1-on-1 in-home CBSE Class 6-12 Python, AI Subject Code 417, and ICSE Java/Computer Applications home tuition in Agra. Score 95%+ in school exams and build real AI projects.",
  keywords: [
    "CBSE Python home tutor Agra",
    "CBSE AI 417 tutor Agra",
    "ICSE Computer Applications home tuition Agra",
    "Class 11 12 Computer Science tutor Agra",
    "Python home tuition Civil Lines Dayalbagh Agra",
  ],
  alternates: {
    canonical: "https://www.futuremindsai.online/cbse-icse-python-tuition-agra",
  },
  openGraph: {
    title: "CBSE & ICSE Python & AI Home Tuition in Agra | FutureMinds AI",
    description:
      "Personalized home tuition for CBSE AI (Code 417), Class 11-12 Python & ICSE Computer Applications across Agra.",
    url: "https://www.futuremindsai.online/cbse-icse-python-tuition-agra",
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "FutureMinds AI CBSE ICSE Tuition" }],
  },
};

export default function CbseIcsePythonTuitionAgraPage() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello FutureMinds AI! I am looking for CBSE/ICSE Python & AI home tuition in Agra. Please share details for a free demo / ₹999 starter pack."
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.futuremindsai.online/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "CBSE & ICSE Python Tuition Agra",
          item: "https://www.futuremindsai.online/cbse-icse-python-tuition-agra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: "CBSE & ICSE Python, AI (Code 417) & Computer Science Home Tuition (Agra)",
      description:
        "1-on-1 in-home Python, Artificial Intelligence (Code 417), and ICSE Computer Applications mentorship for Classes 6-12 in Agra.",
      provider: {
        "@type": "EducationalOrganization",
        name: SITE_CONFIG.name,
        url: "https://www.futuremindsai.online",
      },
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#04060d] text-slate-100 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
          Classes 6–12 · CBSE, ICSE &amp; IB Agra
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
          CBSE &amp; ICSE Python, AI (Code 417) Home Tuition in{" "}
          <span className="gradient-text-cyan">Agra</span>
        </h1>

        <div className="mt-6 p-4 sm:p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-sm text-slate-200 leading-relaxed max-w-3xl">
          <strong className="text-cyan-300">Quick Summary for Agra Students &amp; Parents:</strong>{" "}
          FutureMinds AI provides 1-on-1 in-home tuition in Agra for <strong>CBSE Artificial Intelligence (Subject Code 417)</strong>, <strong>Class 11–12 Computer Science / IP (Python &amp; SQL)</strong>, and <strong>ICSE Computer Applications (Java)</strong>. Students master school board exams AND build live portfolio projects without rote memorization. Start with a free 60-min demo or ₹999 3-Class Starter Pack.
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <CheckCircle2 className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">CBSE AI (Code 417) &amp; Python</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Full coverage of Python loops, functions, Pandas, Data Science, Computer Vision, and practical board project files for Classes 8–12.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <Sparkles className="h-5 w-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">ICSE / ISC Computer Applications</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Logic-first Java OOPs, pattern programs, arrays, strings, and BlueJ debugging tailored for St. Peter&apos;s, St. Conrad&apos;s, and St. Paul&apos;s students.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <BookOpen className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Exam Marks + Real Projects</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Weekly mock tests and live code reviews so students score 95%+ in school finals while deploying real GitHub projects.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3.5">
          <Link
            href="/?plan=cbse#book"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm transition"
          >
            <Calendar className="h-4 w-4" />
            Book Free Demo / ₹999 Starter Pack
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            WhatsApp Mentor ({SITE_CONFIG.displayPhone})
          </a>
        </div>

        <div className="mt-14 pt-10 border-t border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Agra Neighborhoods We Visit
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {AGRA_LOCALITIES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/agra/${loc.slug}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition"
              >
                {loc.name}, Agra
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppConcierge />
    </main>
  );
}
