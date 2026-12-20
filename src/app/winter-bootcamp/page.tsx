import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Calendar,
  MapPin,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Users,
} from "lucide-react";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

export const metadata: Metadata = {
  title: "Winter AI & Python Bootcamp Agra 2026",
  description:
    "2-Week Dec 2026 Winter AI & Python Bootcamp in Agra (₹4,999). Small batches in Civil Lines, Dayalbagh & Tajganj. Build & deploy a live AI project.",
  keywords: [
    "winter coding camp Agra 2026",
    "AI winter bootcamp Agra",
    "December coding classes kids Agra",
    "Python workshop Agra school students",
    "FutureMinds AI winter camp",
  ],
  alternates: {
    canonical: "https://www.futuremindsai.online/winter-bootcamp",
  },
  openGraph: {
    title: "Winter AI & Python Bootcamp Agra 2026 | FutureMinds AI",
    description:
      "2-Week Winter AI & Python Bootcamp for Agra students aged 8–17 (₹4,999). Build a live AI project this December.",
    url: "https://www.futuremindsai.online/winter-bootcamp",
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "FutureMinds AI Winter Bootcamp" }],
  },
};

export default function WinterBootcampPage() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello FutureMinds AI! I want to reserve a seat in the December 2026 Winter AI & Python Bootcamp (₹4,999) in Agra."
  )}`;

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "December 2026 Winter AI & Python Bootcamp (Agra)",
    description:
      "2-Week hands-on AI, Python, and Web App Bootcamp for Agra students aged 8–17 in small neighborhood cohorts.",
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_CONFIG.name,
      url: "https://www.futuremindsai.online",
      telephone: SITE_CONFIG.displayPhone.replace(/\s+/g, ""),
    },
    offers: {
      "@type": "Offer",
      name: "2-Week Winter AI & Python Bootcamp",
      price: "4999",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: "https://www.futuremindsai.online/winter-bootcamp",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: {
        "@type": "Place",
        name: "Agra Neighborhood Cohorts (Civil Lines, Dayalbagh, Tajganj)",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Agra",
          addressRegion: "UP",
          addressCountry: "IN",
        },
      },
    },
  };

  return (
    <main className="relative min-h-screen bg-[#04060d] text-slate-100 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <Navbar />

      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          December 2026 Winter Break · Limited Agra Seats
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
          2-Week Winter AI &amp; Python Bootcamp in{" "}
          <span className="gradient-text-cyan">Agra (₹4,999)</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
          Turn December winter break into a career-defining milestone. In just 2 weeks, students aged 8–17 in Agra go from zero experience to deploying their own working AI chatbot or Python web app.
        </p>

        <div className="mt-6 p-4 sm:p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-sm text-slate-200 leading-relaxed max-w-3xl">
          <strong className="text-cyan-300">Bootcamp Quick Summary:</strong>{" "}
          The FutureMinds AI December 2026 Winter Bootcamp is a 2-week hands-on AI &amp; Python program for Agra students aged 8–17 priced at ₹4,999 per student (or ₹3,999 each when enrolling with a friend). Batches run in Civil Lines, Dayalbagh, and Tajganj. Call or WhatsApp {SITE_CONFIG.displayPhone}.
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
          <Link
            href="/?plan=winter#book"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-amber-500/25"
          >
            <Calendar className="h-4 w-4" />
            Reserve Winter Seat (₹4,999)
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 hover:bg-emerald-500/25 text-emerald-300 font-semibold text-sm transition"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            WhatsApp for Batch Timings ({SITE_CONFIG.displayPhone})
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <Users className="h-5 w-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">5–8 Students Per Batch</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Small neighborhood cohorts in Civil Lines, Dayalbagh, and Tajganj so every student gets 1-on-1 debugging help.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <CheckCircle2 className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">Live Project Before Jan 1</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Week 1: Python logic &amp; prompt architecture. Week 2: Build, deploy &amp; demo a custom AI project to parents.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <MapPin className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Bring 1 Friend = ₹1,000 Off</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Enroll with a classmate or sibling from Agra and save ₹1,000 each on your December Winter Bootcamp fee.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Neighborhoods Covered in Agra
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
