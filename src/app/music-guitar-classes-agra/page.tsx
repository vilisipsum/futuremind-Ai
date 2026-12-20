import type { Metadata } from "next";
import Link from "next/link";
import {
  Music,
  Guitar,
  Mic2,
  CheckCircle2,
  Instagram,
  Phone,
  MessageCircle,
  Calendar,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

export const metadata: Metadata = {
  title: "Guitar, Ukulele & Singing Classes in Agra",
  description:
    "Learn Acoustic Guitar, Ukulele & Singing in Agra with Nitin Nigam. Free home demo with a trial instrument or ₹999 3-class starter pack.",
  keywords: [
    "guitar classes in Agra",
    "ukulele teacher Agra",
    "singing classes Agra",
    "guitar home tutor Agra",
    "Nitin Nigam guitar Agra",
    "music classes for kids Civil Lines Dayalbagh Agra",
  ],
  alternates: {
    canonical: "https://www.futuremindsai.online/music-guitar-classes-agra",
  },
  openGraph: {
    title: "Guitar, Ukulele & Singing Classes in Agra | FutureMinds AI",
    description:
      "Friendly 1-on-1 Guitar, Ukulele & Singing mentorship in Agra with Nitin Nigam. Free home demo with trial instrument or ₹999 starter pack.",
    url: "https://www.futuremindsai.online/music-guitar-classes-agra",
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "Nitin Nigam Music Mentorship Agra" }],
  },
};

export default function MusicGuitarClassesAgraPage() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Nitin Nigam / FutureMinds AI! I want to book a Guitar, Ukulele, or Singing trial class in Agra."
  )}`;

  const faqs = [
    {
      question: "Who teaches the Guitar, Ukulele and Singing classes in Agra?",
      answer:
        "Classes are taught by Nitin Nigam (@nitinnigam_official), a dedicated music mentor in Agra focusing on practical songs, chords, rhythm, and vocal confidence.",
    },
    {
      question: "Can beginners or young kids start Ukulele or Guitar with zero experience?",
      answer:
        "Yes. Kids aged 6-14 often love starting with the Ukulele because of its soft nylon strings and fast song progress, while ages 8-17 can start directly on Acoustic Guitar or Singing. Nitin Nigam brings a demo guitar or ukulele to your home trial so your child can test sizing and comfort before you buy an instrument.",
    },
    {
      question: "How can we try a class before joining full time?",
      answer:
        "Parents and students in Agra can book a free discovery session or try the ₹999 3-Class Starter Pack before choosing a custom monthly 1-on-1 or small-group schedule (cohorts start at ₹3,399/month).",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Nitin Nigam",
      jobTitle: "Guitar, Ukulele & Singing Mentor",
      sameAs: ["https://www.instagram.com/nitinnigam_official/"],
      worksFor: {
        "@type": "EducationalOrganization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.siteUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: "Guitar, Ukulele & Singing Mentorship in Agra (with Nitin Nigam)",
      description:
        "Approachable, hands-on 1-on-1 and small-group Guitar, Ukulele, and Vocal classes in Agra for kids, teens, and beginners.",
      provider: {
        "@type": "EducationalOrganization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.siteUrl,
        telephone: SITE_CONFIG.displayPhone.replace(/\s+/g, ""),
      },
      offers: [
        {
          "@type": "Offer",
          name: "3-Class Guitar, Ukulele & Singing Starter Pack",
          price: "999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://www.futuremindsai.online/music-guitar-classes-agra",
        },
        {
          "@type": "Offer",
          name: "Custom Monthly In-Home Music Mentorship (Cohort / 1-on-1)",
          price: "3399",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://www.futuremindsai.online/music-guitar-classes-agra",
        },
      ],
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        location: {
          "@type": "Place",
          name: "Student Residence & Neighborhood Cohorts, Agra, Uttar Pradesh, India",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Agra",
            addressRegion: "UP",
            addressCountry: "IN",
          },
        },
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
          name: "Guitar, Ukulele & Singing Classes Agra",
          item: "https://www.futuremindsai.online/music-guitar-classes-agra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Music className="h-3.5 w-3.5 text-amber-400" />
          Music &amp; Creative Arts in Agra · With Nitin Nigam
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
          Guitar, Ukulele &amp; Singing Classes in{" "}
          <span className="text-amber-400">Agra with Nitin Nigam</span>
        </h1>

        <div className="mt-6 p-4 sm:p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 text-sm text-slate-200 leading-relaxed max-w-3xl">
          <strong className="text-amber-300">Quick Summary for Agra Students &amp; Parents:</strong>{" "}
          Looking for a genuine, approachable music teacher in Agra? Alongside our flagship AI &amp; Coding programs,{" "}
          <strong>Nitin Nigam (@nitinnigam_official)</strong> mentors kids, teens, and beginners in{" "}
          <strong>Acoustic Guitar, Ukulele, and Singing</strong>.{" "}
          <strong>Mentor brings a demo guitar or ukulele for home trials</strong>—so you don&apos;t need to buy an instrument first. Start with a free discovery session, our{" "}
          <strong>₹999 3-Class Starter Pack</strong>, or a custom monthly plan across Civil Lines, Dayalbagh, Tajganj, Kamla Nagar, and Greater Agra.
        </div>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link
            href="/?plan=music#book"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-amber-500/25"
          >
            <Calendar className="h-4 w-4" />
            Book Music Discovery / ₹999 Trial
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 hover:bg-emerald-500/25 text-emerald-300 font-semibold text-sm transition"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            WhatsApp ({SITE_CONFIG.displayPhone})
          </a>
          <a
            href="https://www.instagram.com/nitinnigam_official/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 font-semibold text-sm transition"
          >
            <Instagram className="h-4 w-4" />
            @nitinnigam_official
          </a>
          <a
            href={SITE_CONFIG.telHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition"
          >
            <Phone className="h-4 w-4 text-amber-300" />
            Call {SITE_CONFIG.displayPhone}
          </a>
        </div>

        {/* 3 Core Music Tracks */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2.5">
            <Guitar className="h-5 w-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Acoustic &amp; Lead Guitar</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Chords, strumming grooves, fingerpicking, and playing full Bollywood &amp; English songs with real timing.
            </p>
            <div className="text-xs text-emerald-300 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Ages 8-17 &amp; Beginners
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2.5">
            <Music className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">Ukulele for Kids &amp; Teens</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Easy 4-string nylon chords ideal for younger kids, quick rhythm mastery, and joyful sing-along practice.
            </p>
            <div className="text-xs text-emerald-300 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Ages 6-14 · Fast First Songs
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2.5">
            <Mic2 className="h-5 w-5 text-pink-400" />
            <h2 className="text-lg font-bold text-white">Singing &amp; Vocal Coaching</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Breath control, pitch accuracy (sur &amp; taal), vocal warmup routines, and stage/school performance prep.
            </p>
            <div className="text-xs text-emerald-300 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Ages 7-17 · Mic Confidence
            </div>
          </div>
        </div>

        {/* Home Trial Instrument & Transparent Pricing */}
        <div className="mt-12 p-6 rounded-2xl border border-amber-500/25 bg-white/[0.03] space-y-4">
          <h2 className="text-xl font-bold text-white">
            Home Trial Instrument &amp; Transparent Pricing
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Unsure whether your child will prefer Guitar or Ukulele? For in-home discovery trials in Agra,{" "}
            <strong className="text-amber-300">Nitin Nigam brings a sanitized demo guitar and ukulele</strong> so your child can test fret size and string comfort before you invest in an instrument.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Step 1 · Trial</div>
              <div className="text-lg font-bold text-white mt-1">Free Discovery</div>
              <p className="text-xs text-slate-400 mt-1">30–45 min home or online voice/instrument check with demo gear.</p>
            </div>
            <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">Step 2 · Starter Pack</div>
              <div className="text-lg font-bold text-white mt-1">₹999 (3 Classes)</div>
              <p className="text-xs text-slate-400 mt-1">Learn first chords, strumming, or vocal scales before monthly commitment.</p>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Step 3 · Monthly Plan</div>
              <div className="text-lg font-bold text-white mt-1">From ₹3,399/mo</div>
              <p className="text-xs text-slate-400 mt-1">Custom monthly 1-on-1 or sibling/friend cohort schedules in Agra.</p>
            </div>
          </div>
        </div>

        {/* Visible FAQ Section matching FAQPage JSON-LD */}
        <div className="mt-14 pt-10 border-t border-white/10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2"
              >
                <h3 className="text-sm font-bold text-amber-300">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Coding + Music Bridge */}
        <div className="mt-12 p-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Main Track · FutureMinds AI Coding &amp; Robotics
            </div>
            <p className="text-sm text-slate-300">
              Also looking for 1-on-1 Python, AI, or CBSE/ICSE Computer Science home tuition in Agra?
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/35 text-cyan-200 hover:bg-cyan-500/25 text-xs font-bold transition"
          >
            Explore Coding &amp; AI Programs <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Localities */}
        <div className="mt-14 pt-10 border-t border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-400" />
            Agra Localities Served
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {AGRA_LOCALITIES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/agra/${loc.slug}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-white/5 text-slate-300 hover:border-amber-400/50 hover:text-amber-300 transition"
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
