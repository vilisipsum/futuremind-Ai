"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Music,
  Mic2,
  Guitar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Instagram,
  Phone,
  Calendar,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

interface MusicTrack {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  ageFocus: string;
  milestone: string;
  highlights: string[];
}

const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "guitar",
    label: "Acoustic & Lead Guitar",
    subtitle: "Chords, Rhythm & Fingerpicking",
    icon: Guitar,
    ageFocus: "Ages 8-17 · Beginner to Intermediate",
    milestone: "Play your first 3 complete Bollywood & English songs cleanly in 30 days.",
    highlights: [
      "Proper hand posture, fretting clarity, and clean chord transitions",
      "Strumming dynamics, rhythm timing (metronome mastery), and barre chords",
      "Lead melodies, tabs reading, and live performance confidence",
    ],
  },
  {
    id: "ukulele",
    label: "Ukulele Studio",
    subtitle: "Fastest First Instrument for Kids",
    icon: Music,
    ageFocus: "Ages 6-14 · Zero Experience Needed",
    milestone: "Strum & sing along to your favorite melodies from Week 2.",
    highlights: [
      "Gentle nylon strings ideal for younger hands and fast progress",
      "Essential C, G, Am, F chord progressions and island strumming",
      "Fun sing-along accompaniment and rhythm ear training",
    ],
  },
  {
    id: "singing",
    label: "Singing & Vocals",
    subtitle: "Pitch, Breath & Stage Presence",
    icon: Mic2,
    ageFocus: "Ages 7-17 · Bollywood, Acoustic & Contemporary",
    milestone: "Record a polished solo vocal track with steady pitch & breath control.",
    highlights: [
      "Diaphragmatic breath support, vocal warmups, and range expansion",
      "Sur, taal, pitch accuracy, and singing on beat with guitar/track",
      "Mic technique, expression, and school-stage / competition prep",
    ],
  },
  {
    id: "ai-music",
    label: "Music + AI Creation",
    subtitle: "Songwriting Meets Modern Tech",
    icon: Sparkles,
    ageFocus: "Ages 10-17 · Creative Fusion Track",
    milestone: "Compose original lyrics, record vocals/guitar, and master clean backing stems.",
    highlights: [
      "Blend real acoustic guitar/vocals with modern digital audio tools",
      "Understand song structure, chord progressions, and melody writing",
      "Creative alternative to passive screen time — build real art",
    ],
  },
];

export function MusicMentorSection() {
  const [activeId, setActiveId] = useState<string>("guitar");
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeTrack = MUSIC_TRACKS.find((t) => t.id === activeId) || MUSIC_TRACKS[0];
  const ActiveIcon = activeTrack.icon;

  return (
    <section
      id="music"
      className="relative py-20 sm:py-28 bg-[#050814] border-y border-white/5 overflow-hidden scroll-mt-24"
    >
      {/* Warm acoustic ambient glow */}
      <div className="absolute top-1/3 right-0 w-[300px] sm:w-[550px] h-[300px] sm:h-[450px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Music className="h-3.5 w-3.5 text-amber-400" />
            Beyond Code · Creative Arts in Agra
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Also Offering Guitar, Ukulele &amp; Singing{" "}
            <span className="text-amber-400">with Nitin Nigam</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-300 text-sm sm:text-lg leading-relaxed">
            While coding and AI are our core track, many Agra families also want a genuine, patient music mentor for their kids. Learn Guitar, Ukulele, or Singing 1-on-1 with{" "}
            <a
              href="https://www.instagram.com/nitinnigam_official/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 underline underline-offset-4 font-semibold"
            >
              Nitin Nigam (@nitinnigam_official)
            </a>
            .
          </p>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left: Genuine Mentor Profile Card */}
          <div className="lg:col-span-5 rounded-3xl border border-amber-500/20 bg-gradient-to-b from-slate-900/90 to-slate-950/95 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Portrait slot with intentional acoustic-studio fallback */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-amber-950/70 via-slate-900 to-indigo-950/80 mb-6 flex items-center justify-center">
                {!imgFailed && (
                  // Plain <img> with onError fallback per local-business-web-design spec
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/nitin-nigam.jpg"
                    alt="Nitin Nigam - Guitar, Ukulele and Singing Mentor in Agra"
                    className="h-full w-full object-cover"
                    onError={() => setImgFailed(true)}
                  />
                )}
                {imgFailed && (
                  <div className="text-center px-6 space-y-2">
                    <div className="mx-auto h-16 w-16 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-extrabold text-2xl">
                      NN
                    </div>
                    <div className="text-sm font-bold text-white">Nitin Nigam</div>
                    <div className="text-xs text-amber-300/90">
                      Guitar · Ukulele · Vocal Mentor
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Nitin Nigam
                </h3>
                <a
                  href="https://www.instagram.com/nitinnigam_official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 hover:bg-pink-500/20 text-xs font-semibold transition"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  @nitinnigam_official
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Approachable, hands-on music educator in Agra helping kids, teens, and beginners fall in love with Guitar, Ukulele, and Singing — focused on real songs, rhythm feel, and confidence rather than dry theory.
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-xs mb-6">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-amber-300 font-bold">1-on-1 &amp; Small Groups</div>
                  <div className="text-slate-400 text-[11px]">Friendly, patient pace</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-emerald-300 font-bold">₹999 3-Class Trial</div>
                  <div className="text-slate-400 text-[11px]">Try before you commit</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <Link
                href="/?plan=music#book"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Music Trial
              </Link>
              <a
                href={SITE_CONFIG.telHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs transition"
              >
                <Phone className="h-3.5 w-3.5 text-amber-300" />
                Call Mentor
              </a>
            </div>
          </div>

          {/* Right: Signature Interactive 4-Track Explorer */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Select an Instrument or Vocal Track
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {MUSIC_TRACKS.map((track) => {
                  const Icon = track.icon;
                  const active = track.id === activeId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setActiveId(track.id)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                        active
                          ? "bg-amber-500/15 border-amber-400/50 text-white"
                          : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 mb-1.5 ${
                          active ? "text-amber-400" : "text-slate-400"
                        }`}
                      />
                      <div className="text-xs font-bold leading-snug">{track.label}</div>
                    </button>
                  );
                })}
              </div>

              {/* Active Track Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="h-9 w-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                        <ActiveIcon className="h-5 w-5 text-amber-400" />
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-white">
                          {activeTrack.label}
                        </h4>
                        <p className="text-xs text-slate-400">{activeTrack.subtitle}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-amber-300">
                      {activeTrack.ageFocus}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-100">
                    <strong className="text-amber-300">30-Day Goal:</strong> {activeTrack.milestone}
                  </div>

                  <ul className="space-y-2.5">
                    {activeTrack.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Available across Civil Lines, Dayalbagh, Kamla Nagar, Tajganj &amp; Greater Agra.
              </p>
              <Link
                href="/music-guitar-classes-agra"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition shrink-0"
              >
                View Full Music Page &amp; FAQs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
