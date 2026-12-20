import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

export const metadata: Metadata = {
  title: "CBSE Python & ICSE Java Tutors in Agra",
  description:
    "Find one-to-one home tuition in Agra for CBSE Python and AI (Code 417) or ICSE Java. Ask about a free discovery class.",
  alternates: {
    canonical: "https://www.futuremindsai.online/cbse-icse-python-tuition-agra",
  },
  openGraph: {
    title: "CBSE Python, AI (417) & ICSE Tuition Agra | FutureMinds AI",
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

  const faqs = [
    {
      question: "What does CBSE AI (Code 417) and Class 11–12 Python tuition in Agra cover?",
      answer:
        "We cover CBSE AI Code 417 Part A (Employability Skills), Part B (AI Project Cycle, Advance Python, Data Science, Computer Vision, NLP & Model Evaluation), and Part C (Practical File, Project Logbook & Viva), alongside Class 11–12 CBSE CS/IP Python and SQL practicals.",
    },
    {
      question: "How does FutureMinds AI compare to ₹500–₹1,500/hr freelance tutors in Agra?",
      answer:
        "Unlike unvetted ₹500–₹1,500/hr freelance tutors who often stick to ad-hoc textbook cramming, FutureMinds AI provides background-vetted mentors under our Child Safety Charter, structured board + portfolio milestones, bi-weekly parent video updates, and a ₹999 3-Class Starter Pack.",
    },
    {
      question: "Do you cover ICSE BlueJ Java and school practical files across Agra?",
      answer:
        "Yes. Mentors visit homes across Civil Lines, Dayalbagh, Khandari, Kamla Nagar, Tajganj, and Sikandra to teach logic-first ICSE/ISC BlueJ Java OOPs, arrays, strings, and complete board practical file and viva preparation.",
    },
  ];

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
        "1-on-1 in-home Python, Artificial Intelligence (Code 417), SQL, and ICSE Java Computer Applications mentorship for Classes 6-12 in Agra.",
      provider: {
        "@type": "EducationalOrganization",
        name: SITE_CONFIG.name,
        url: "https://www.futuremindsai.online",
      },
      offers: [
        {
          "@type": "Offer",
          name: "3-Class In-Home Board Starter Pack",
          price: "999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://www.futuremindsai.online/cbse-icse-python-tuition-agra",
        },
        {
          "@type": "Offer",
          name: "VIP In-Home 1-to-1 Tuition (Quarterly Monthly Rate)",
          price: "5949",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://www.futuremindsai.online/cbse-icse-python-tuition-agra",
        },
      ],
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        location: {
          "@type": "Place",
          name: "Student Residence, Agra, Uttar Pradesh, India",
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
              Practice exam questions, review code with a mentor, and apply what you learn in hands-on programming projects.
            </p>
          </div>
        </div>

        {/* CBSE AI (Code 417) Part A / B / C & Practical File / Viva */}
        <div className="mt-14 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              CBSE AI (Code 417) Part A, B &amp; C + Python/SQL Practical File &amp; Viva Prep
            </h2>
            <p className="text-sm text-slate-400 max-w-3xl">
              Structured unit-by-unit coverage for Class 9–10 AI (Subject Code 417), Class 11–12 Computer Science (083) &amp; IP (065), and ICSE/ISC BlueJ Java.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">Part A · 10 Marks</div>
              <h3 className="text-base font-bold text-white">Employability Skills</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Communication Skills, Self-Management, ICT Skills, Entrepreneurial Skills, and Green Skills aligned with NCERT marking schemes.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-300">Part B · 40 Marks</div>
              <h3 className="text-base font-bold text-white">Subject-Specific AI Units</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                AI Project Cycle, Advance Python, Data Science, Computer Vision (OpenCV), Natural Language Processing (NLP), and Model Evaluation metrics.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-300">Part C &amp; Practical · 50 Marks</div>
              <h3 className="text-base font-bold text-white">Practical File, Python/SQL &amp; Viva</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Complete Python &amp; MySQL/SQL Practical File programs, CBSE AI Project Logbook, Jupyter/VS Code debugging, and mock external viva-voce drills.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison vs ₹500–₹1,500/hr Unvetted Freelance Tutors */}
        <div className="mt-14 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            FutureMinds AI vs ₹500–₹1,500/hr Unvetted Freelance Tutors in Agra
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-slate-300">
                  <th className="p-4 font-bold">Criteria</th>
                  <th className="p-4 font-bold text-cyan-300">FutureMinds AI Home Mentorship</th>
                  <th className="p-4 font-bold">Unvetted Freelance Tutors (₹500–₹1,500/hr)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                <tr>
                  <td className="p-4 font-semibold text-white">Child Safety &amp; Vetting</td>
                  <td className="p-4 text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 shrink-0" /> ID-verified mentors + Child Safety Charter
                  </td>
                  <td className="p-4 text-rose-300">
                    <span className="inline-flex items-center gap-1.5"><XCircle className="h-4 w-4 shrink-0" /> No formal background vetting</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Curriculum &amp; Practical Files</td>
                  <td className="p-4 text-emerald-300">Part A/B/C AI 417, Python/SQL Practical File &amp; Viva + GitHub projects</td>
                  <td className="p-4 text-slate-400">Ad-hoc textbook Q&amp;A; rarely builds real portfolio projects</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Parent Visibility</td>
                  <td className="p-4 text-emerald-300">Bi-weekly video progress updates &amp; post-class debriefs</td>
                  <td className="p-4 text-slate-400">Minimal structured reporting</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Predictable Fee &amp; Trial</td>
                  <td className="p-4 text-emerald-300">Free 60-min demo + ₹999 3-class pack; ₹3,399/mo cohort or ₹5,949/mo 1-on-1</td>
                  <td className="p-4 text-slate-400">₹500–₹1,500/hr variable hourly billing (₹4,000–₹12,000+/mo)</td>
                </tr>
              </tbody>
            </table>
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
                <h3 className="text-sm font-bold text-cyan-300">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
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
