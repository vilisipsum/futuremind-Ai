import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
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
  title: "Coding Classes for Kids in Agra: Parent Guide",
  description:
    "Compare home tutoring, local coding centres and live online classes for kids in Agra. See what to ask before booking an AI or Python class.",
  alternates: {
    canonical: "https://www.futuremindsai.online/best-coding-classes-agra",
  },
  openGraph: {
    title: "Coding Classes for Kids in Agra: Parent Guide | FutureMinds AI",
    description:
      "Honest comparison of 1-on-1 in-home AI mentorship, local coaching centers, and online classes for children aged 8-17 in Agra.",
    url: "https://www.futuremindsai.online/best-coding-classes-agra",
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "FutureMinds AI Agra Guide" }],
  },
};

export default function BestCodingClassesAgraPage() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello FutureMinds AI! I read your Agra coding guide and want to book the Free 60-Min Demo / ₹999 3-Class Starter Pack."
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
          name: "Best Coding Classes in Agra",
          item: "https://www.futuremindsai.online/best-coding-classes-agra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which is better for kids in Agra: 1-on-1 home coding tuition or a coaching center?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For children aged 8-17, 1-on-1 in-home mentorship eliminates Agra traffic commute and crowded 25-student batches, allowing the mentor to adapt directly to your child's school board (CBSE/ICSE) and pace.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best age to start AI and Python coding classes in Agra?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Students aged 8-10 start with visual logic and Scratch AI storytelling, ages 11-13 transition to Python and web apps, and ages 14-17 build computer vision, APIs, and CBSE/ICSE board projects.",
          },
        },
        {
          "@type": "Question",
          name: "Can parents try FutureMinds AI before paying for a full quarter?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every family in Agra can start with a free 60-minute in-home discovery class or book the ₹999 3-Class Home Starter Pack.",
          },
        },
      ],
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          2026 Agra Parent Buyer&apos;s Guide
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
          Choosing Coding &amp; AI Classes for Kids in{" "}
          <span className="gradient-text-cyan">Agra</span>
        </h1>

        <div className="mt-6 p-4 sm:p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-sm text-slate-200 leading-relaxed max-w-3xl">
          <strong className="text-cyan-300">Quick Answer for Agra Parents:</strong>{" "}
          Choose in-home tuition if you want a mentor to visit, a local centre if your child prefers a group setting, or live online if travel is difficult. FutureMinds AI offers a <strong>free 60-minute in-home discovery class</strong> in selected Agra neighbourhoods. Families outside those areas can <Link href="/online-coding-classes-for-kids" className="font-semibold text-cyan-200 underline underline-offset-4">ask about live online classes</Link>.
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-slate-300">
                <th className="p-4 font-bold">Criteria</th>
                <th className="p-4 font-bold text-cyan-300">FutureMinds AI (In-Home)</th>
                <th className="p-4 font-bold">Local Coaching Centers</th>
                <th className="p-4 font-bold">Online Classes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr>
                <td className="p-4 font-semibold text-white">Attention</td>
                <td className="p-4 text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0" /> 1-on-1 at your home
                </td>
                <td className="p-4 text-slate-400">Ask about group size</td>
                <td className="p-4 text-slate-400">Ask whether it’s one-to-one or group</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Agra Traffic Commute</td>
                <td className="p-4 text-emerald-300">Zero commute (mentor visits)</td>
                <td className="p-4 text-rose-300 flex items-center gap-1.5">
                  <XCircle className="h-4 w-4 shrink-0" /> Travel to the centre
                </td>
                <td className="p-4 text-slate-400">Zero commute</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Projects &amp; AI Depth</td>
                <td className="p-4 text-emerald-300">Python, AI Agents, OpenCV, Web</td>
                <td className="p-4 text-slate-400">Ask for a sample project</td>
                <td className="p-4 text-slate-400">Check whether lessons are live or recorded</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Low-Risk Trial</td>
                <td className="p-4 text-emerald-300">Free 60-min demo + ₹999 3-class pack</td>
                <td className="p-4 text-slate-400">Ask about trial and term fees</td>
                <td className="p-4 text-slate-400">Ask about a demo and cancellation terms</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3.5">
          <Link
            href="/?plan=starter#book"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
          >
            <Calendar className="h-4 w-4" />
            Book ₹999 3-Class Starter Pack
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            WhatsApp Agra Mentor ({SITE_CONFIG.displayPhone})
          </a>
        </div>

        <div className="mt-14 pt-10 border-t border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Explore Localities in Agra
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
