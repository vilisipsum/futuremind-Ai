import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Calendar,
  Phone,
} from "lucide-react";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

interface LocalityPageProps {
  params: Promise<{ locality: string }>;
}

export async function generateStaticParams() {
  return AGRA_LOCALITIES.map((loc) => ({ locality: loc.slug }));
}

export async function generateMetadata({ params }: LocalityPageProps): Promise<Metadata> {
  const { locality } = await params;
  const info = AGRA_LOCALITIES.find((l) => l.slug === locality);
  if (!info) return {};

  const url = `https://www.futuremindsai.online/agra/${info.slug}`;
  const title = `1-on-1 AI & Coding Home Tuition in ${info.name}, Agra (${info.pinCode}) | Free Demo`;
  const description = `Private in-home AI, Python & CBSE/ICSE coding classes in ${info.name}, Agra (${info.landmarks}). Ages 8-17. Free 60-min demo or ₹999 3-class starter pack. Call +91 70178 13285.`;

  return {
    title,
    description,
    keywords: [
      `AI classes for kids ${info.name} Agra`,
      `coding home tuition ${info.name} Agra`,
      `Python tutor ${info.name} Agra`,
      `robotics coding classes ${info.name} Agra`,
      `FutureMinds AI ${info.name}`,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | FutureMinds AI`,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/logo.png", width: 800, height: 800, alt: `${SITE_CONFIG.name} ${info.name}` }],
    },
  };
}

export default async function AgraLocalityPage({ params }: LocalityPageProps) {
  const { locality } = await params;
  const info = AGRA_LOCALITIES.find((l) => l.slug === locality);

  if (!info) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello FutureMinds AI! I live in ${info.name}, Agra and would like to book a Free 60-Min In-Home Discovery Class / December Winter AI Bootcamp.`
  )}`;

  const localJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `https://www.futuremindsai.online/agra/${info.slug}#business`,
      name: `${SITE_CONFIG.name} - ${info.name}, Agra`,
      url: `https://www.futuremindsai.online/agra/${info.slug}`,
      image: "https://www.futuremindsai.online/logo.png",
      telephone: SITE_CONFIG.displayPhone.replace(/\s+/g, ""),
      priceRange: "₹3,399 - ₹9,999",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${info.name}`,
        addressLocality: "Agra",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: `${info.name}, Agra, Uttar Pradesh`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.futuremindsai.online/" },
        {
          "@type": "ListItem",
          position: 2,
          name: `${info.name}, Agra`,
          item: `https://www.futuremindsai.online/agra/${info.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `How much do 1-on-1 AI and coding home tuition classes cost in ${info.name}, Agra?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `In ${info.name}, Agra, FutureMinds AI starts with a free 60-minute in-home discovery class. Ongoing plans are ₹3,399/month for sibling cohorts, ₹5,949/month for VIP 1-on-1 in-home mentorship (billed quarterly), or ₹4,999 for the 2-week December Winter AI Bootcamp.`,
          },
        },
        {
          "@type": "Question",
          name: `Do mentors visit homes near ${info.landmarks} in ${info.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. Our vetted AI and Python mentors travel directly to residences across ${info.name} (${info.landmarks}) twice a week with all required coding roadmaps and hardware kits.`,
          },
        },
        {
          "@type": "Question",
          name: `Which age groups and school boards are supported in ${info.name}, Agra?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `We teach students aged 8 to 17 (Classes 3 to 12 across CBSE, ICSE, and IB schools such as ${info.schools}) with zero prior coding experience required.`,
          },
        },
      ],
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#04060d] text-slate-100 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localJsonLd) }}
      />
      <Navbar />

      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <MapPin className="h-3.5 w-3.5 text-cyan-400" />
          Serving {info.name}, Agra ({info.landmarks})
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
          1-on-1 AI &amp; Coding Home Tuition in{" "}
          <span className="gradient-text-cyan">{info.name}, Agra</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
          Dedicated private AI, Python, and app-building mentorship delivered right at your home in{" "}
          <strong className="text-white">{info.name}</strong>. Ideal for students aged 8–17 from{" "}
          <span className="text-cyan-300">{info.schools}</span> who want to build real AI projects instead of passive screen time.
        </p>

        {/* GEO Quick Answer Block (Front-Loaded for AI Overviews & Parents) */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-sm text-slate-200 leading-relaxed max-w-3xl space-y-2">
          <p>
            <strong className="text-cyan-300">Quick Summary for {info.name} ({info.pinCode}) Parents:</strong>{" "}
            FutureMinds AI sends a vetted 1-on-1 AI and Python mentor directly to your home in {info.name}, Agra ({info.landmarks}) for students aged 8–17. Every new family starts with a{" "}
            <strong>free 60-minute in-home demo class</strong> or our <strong>₹999 3-Class Starter Pack</strong>. Quarterly 1-on-1 plans start at ₹5,949/month, sibling cohorts at ₹3,399/month, and the 2-week December Winter AI Bootcamp is ₹4,999.
          </p>
          <p className="text-slate-300">{info.areaProfile}</p>
          <p className="text-xs text-amber-300 font-semibold">
            Most Popular in {info.name}: {info.popularTrack}
          </p>
        </div>

        {/* December Winter Bootcamp Callout */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" /> December 2026 Founding Cohort
            </div>
            <p className="text-sm sm:text-base font-semibold text-white">
              {info.winterNote}
            </p>
            <p className="text-xs text-slate-300">
              2-Week Winter AI Bootcamp (₹4,999/student) or Quarterly 1-on-1 Mentorship (from ₹5,949/mo).
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs sm:text-sm font-bold transition shadow-lg shadow-emerald-500/25"
          >
            <MessageCircle className="h-4 w-4" />
            Reserve {info.name} Slot
          </a>
        </div>

        {/* Primary Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
          <Link
            href={`/?locality=${encodeURIComponent(info.name)}#book`}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm transition shadow-lg shadow-cyan-500/25"
          >
            <Calendar className="h-4 w-4" />
            Book Free 60-Min Discovery Class
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            WhatsApp {info.name} Mentor
          </a>
          <a
            href={SITE_CONFIG.telHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 font-semibold text-sm transition"
          >
            <Phone className="h-4 w-4 text-cyan-400" />
            Call {SITE_CONFIG.displayPhone}
          </a>
        </div>

        {/* Local Value Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <CheckCircle2 className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">Zero Commute in Agra</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Our mentor travels directly to your residence in {info.name} twice a week with hardware kits and lesson roadmaps.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <Sparkles className="h-5 w-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Real Portfolio Projects</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Students ship Python apps, AI chatbots, computer vision tools, and hackathon-ready projects every month.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Parent-First Safety</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Vetted mentors, transparent bi-weekly video progress reports, and safe AI literacy instead of homework copying.
            </p>
          </div>
        </div>

        {/* Visible Locality FAQ for SXO & AI Citations */}
        <div className="mt-14 pt-10 border-t border-white/10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Frequently Asked Questions in {info.name}, Agra
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-1.5">
              <h3 className="text-sm font-bold text-cyan-300">
                What is the fee for home coding tuition in {info.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Start with a free 60-min demo. Cohort plans are ₹3,399/mo, 1-on-1 VIP mentorship is ₹5,949/mo (quarterly), and the Dec Winter Bootcamp is ₹4,999.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-1.5">
              <h3 className="text-sm font-bold text-cyan-300">
                Do you cover {info.landmarks}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Yes, mentors visit residences across {info.name} ({info.landmarks}) twice weekly with laptops/hardware lab kits.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-1.5">
              <h3 className="text-sm font-bold text-cyan-300">
                Does my child need prior coding experience?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                No prior coding is needed. Curriculum adapts for ages 8–17 across {info.schools} and CBSE/ICSE/IB boards.
              </p>
            </div>
          </div>
        </div>

        {/* Other Agra Localities */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Other Agra Neighborhoods We Serve
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {AGRA_LOCALITIES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/agra/${loc.slug}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                  loc.slug === info.slug
                    ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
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
