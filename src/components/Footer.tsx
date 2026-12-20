"use client";

import Link from "next/link";
import { MapPin, MessageCircle, ShieldCheck, Phone, Clock } from "lucide-react";
import { BrandLogo } from "./ui/BrandLogo";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";

export function Footer() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi FutureMinds AI! I would like to learn more about in-home classes in Agra."
  )}`;

  return (
    <footer className="border-t border-white/10 bg-[#020409] py-16 text-slate-400">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <BrandLogo size="md" showTagline={false} />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Agra&apos;s premier personalized in-home AI, Coding, and Algorithmic Thinking Academy for students aged 8–17.
            </p>
            <div className="flex items-center gap-2 text-xs text-indigo-300 font-mono">
              <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              Serving Civil Lines, Dayalbagh, Fatehabad Rd &amp; Greater Agra
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {AGRA_LOCALITIES.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/agra/${loc.slug}`}
                  className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30 transition"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">
              Programs
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/winter-bootcamp" className="text-amber-300 hover:text-amber-200 font-medium transition">
                  Dec 2026 Winter AI Bootcamp
                </Link>
              </li>
              <li>
                <Link href="/online-coding-classes-for-kids" className="text-cyan-300 hover:text-cyan-200 font-medium transition">
                  Live Online Coding Classes
                </Link>
              </li>
              <li>
                <a href="/codelabs" className="text-cyan-300 hover:text-cyan-200 font-medium transition">
                  Free Browser Coding Labs
                </a>
              </li>
              <li>
                <Link href="/best-coding-classes-agra" className="text-cyan-300 hover:text-cyan-200 font-medium transition">
                  Best Coding Classes in Agra (Guide)
                </Link>
              </li>
              <li>
                <Link href="/cbse-icse-python-tuition-agra" className="hover:text-cyan-400 transition">
                  CBSE / ICSE Python &amp; AI Tuition
                </Link>
              </li>
              <li>
                <Link href="/music-guitar-classes-agra" className="text-amber-300 hover:text-amber-200 font-medium transition">
                  Guitar, Ukulele &amp; Singing (Nitin Nigam)
                </Link>
              </li>
              <li>
                <Link href="/#curriculum" className="hover:text-cyan-400 transition">
                  Level 1: Logic &amp; AI Storytelling
                </Link>
              </li>
              <li>
                <Link href="/#curriculum" className="hover:text-cyan-400 transition">
                  Level 2: Python &amp; Web Apps
                </Link>
              </li>
              <li>
                <Link href="/#curriculum" className="hover:text-cyan-400 transition">
                  Level 3: Computer Vision &amp; Data
                </Link>
              </li>
              <li>
                <Link href="/#curriculum" className="hover:text-cyan-400 transition">
                  Level 4: Autonomous AI &amp; Startups
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal Policies */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Trust &amp; Legal
            </div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-cyan-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-400 transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-cyan-400 transition">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/child-safety" className="hover:text-emerald-400 transition text-emerald-300 font-medium">
                  🛡️ Child Safety Charter
                </Link>
              </li>
            </ul>
          </div>

          {/* Concierge & Contact */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">
              Agra Concierge Desk
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Have questions about your child&apos;s learning path or in-home class timings? Chat directly with our founding mentor.
            </p>
            <div className="space-y-2 pt-1">
              <a
                href={SITE_CONFIG.telHref}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 hover:bg-cyan-500/20 text-xs font-semibold transition"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
                Call Mentor: {SITE_CONFIG.displayPhone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 text-xs font-semibold transition"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp: {SITE_CONFIG.displayPhone}
              </a>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                Open Daily: Mon–Sun, 9:00 AM – 8:00 PM IST
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved. Crafted for the next generation of builders.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <span>·</span>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <span>·</span>
            <Link href="/cookies" className="hover:underline">Cookies</Link>
            <span>·</span>
            <Link href="/child-safety" className="hover:underline">Safety</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
