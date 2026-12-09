"use client";

import { useState, useEffect } from "react";
import { CinematicCanvas } from "@/components/ui/CinematicCanvas";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { NineSkillsSection } from "@/components/NineSkillsSection";
import { ApproachSection } from "@/components/ApproachSection";
import { BentoGridSection } from "@/components/BentoGridSection";
import { CurriculumSection } from "@/components/CurriculumSection";
import { StudentGallerySection } from "@/components/StudentGallerySection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { MusicMentorSection } from "@/components/MusicMentorSection";
import { ComparisonMatrix } from "@/components/ComparisonMatrix";
import { ParentExperience } from "@/components/ParentExperience";
import { PricingSection } from "@/components/PricingSection";
import { InteractiveBooking } from "@/components/InteractiveBooking";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";
import { CookieBanner } from "@/components/CookieBanner";

export function HomeClient() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#04060d] text-slate-100 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* 3D Cinematic Particle Constellation Canvas */}
      {mounted && <CinematicCanvas />}

      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section with Real Photo & 3D Interactive Console */}
      <HeroSection />

      {/* Nine Skills Section: What Children Learn */}
      <NineSkillsSection />

      {/* Pedagogy Approach Section: No Theory, Hands-On Building */}
      <ApproachSection />

      {/* 21st.dev Luxury Bento Grid Advantage */}
      <BentoGridSection />

      {/* 4-Level Progressive Curriculum Explorer */}
      <CurriculumSection />

      {/* Real Student Showcase Gallery & Upload Feature */}
      <StudentGallerySection />

      {/* Flagship 6-Month Real Project Roadmap */}
      <ProjectShowcase />

      {/* Creative Arts Extension: Guitar, Ukulele & Singing with Nitin Nigam */}
      <MusicMentorSection />

      {/* Comparison Matrix: Why Discerning Families Choose Us */}
      <ComparisonMatrix />

      {/* Elite In-Home Concierge Experience & Agra Localities */}
      <ParentExperience />

      {/* Transparent Investment & Pricing Tiers */}
      <PricingSection />

      {/* VIP In-Home Discovery Class Reservation */}
      <InteractiveBooking />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Footer */}
      <Footer />

      {/* Direct Floating WhatsApp Concierge */}
      <WhatsAppConcierge />

      {/* Cookie Consent Banner */}
      {mounted && <CookieBanner />}
    </main>
  );
}
