import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { InteractiveBooking } from "@/components/InteractiveBooking";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/config";
import { getOnlineCodingSchema, ONLINE_CODING_PATH } from "@/lib/jsonld";

const title = "Online Coding & AI Classes for Kids";
const description =
  "FutureMinds AI in Agra offers live online coding and AI classes for kids. Tell us your child’s age and interests to ask about learning options, availability, and fees.";
const url = SITE_CONFIG.siteUrl + ONLINE_CODING_PATH;

export const metadata: Metadata = {
  title: { absolute: title + " | FutureMinds AI" },
  description,
  alternates: { canonical: url },
  openGraph: {
    title: title + " | FutureMinds AI",
    description,
    url,
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo.png", alt: "FutureMinds AI" }],
  },
  twitter: {
    card: "summary",
    title: title + " | FutureMinds AI",
    description,
    images: ["/logo.png"],
  },
  keywords: [],
  other: {},
};

const questions = [
  {
    question: "Can my child take classes if we live outside Agra?",
    answer:
      "Yes. FutureMinds AI is based in Agra and offers live online coding and AI classes. You don’t need to live in an Agra neighborhood or travel to Agra to ask about online classes.",
  },
  {
    question: "How do I find out what my child can learn?",
    answer:
      "Share your child’s age, any prior coding experience, and what they’d like to learn. For example, tell us if they want to try Python or understand how AI works. We’ll confirm what’s offered online and what might fit.",
  },
  {
    question: "How do I find the fee and a class time that works?",
    answer:
      "Use the online enquiry form below. We’ll confirm available times, fees and any equipment you’ll need before you decide. An enquiry isn’t a confirmed class booking.",
  },
];

export default function OnlineCodingPage() {
  return (
    <main className="min-h-screen bg-[#04060d] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getOnlineCodingSchema()).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 pt-28 pb-12 sm:px-6 sm:pt-36">
        <p className="mb-4 text-sm font-semibold text-cyan-300">Live online · FutureMinds AI</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
          Online Coding &amp; AI Classes for Kids
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          FutureMinds AI offers live online coding and AI classes for children in and outside Agra.
          Tell us what your child wants to learn, and we’ll confirm which online options are available.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link href="#book" className="inline-flex items-center rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">
            Ask about online classes
          </Link>
          <Link href="/best-coding-classes-agra" className="inline-flex items-center py-3 text-sm font-semibold text-cyan-200 underline underline-offset-4 hover:text-white">
            Looking for in-home classes in Agra?
          </Link>
        </div>
      </section>
      <section aria-labelledby="online-class-questions" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <h2 id="online-class-questions" className="text-2xl font-bold text-white sm:text-3xl">Questions parents ask</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {questions.map(({ question, answer }) => (
            <div key={question} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
              <h3 className="font-semibold text-white">{question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-300">
          Read our{" "}
          <Link href="/child-safety" className="text-cyan-200 underline underline-offset-4 hover:text-white">child safety charter</Link>.
        </p>
      </section>
      <InteractiveBooking defaultMode="online" />
      <Footer />
    </main>
  );
}
