"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./ui/BrandLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#04060d]/85 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-black/50 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
          {/* Brand Logo with 3D Hologram */}
          <a href="#">
            <BrandLogo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-300">
            <a href="#curriculum" className="hover:text-cyan-300 transition">
              Curriculum &amp; Levels
            </a>
            <a href="#projects" className="hover:text-cyan-300 transition">
              Student Projects
            </a>
            <a href="#pricing" className="hover:text-cyan-300 transition">
              Pricing &amp; Tiers
            </a>
            <a href="#faq" className="hover:text-cyan-300 transition">
              FAQ
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#book"
              className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-xs transition active:scale-95"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 transition-all duration-300 group-hover:opacity-100 opacity-80" />
              <span className="relative flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-white transition group-hover:bg-opacity-90">
                Book Free Discovery Class
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" />
              </span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[68px] z-40 bg-[#04060d]/95 backdrop-blur-2xl border-b border-white/10 p-6 md:hidden space-y-4"
          >
            <a
              href="#curriculum"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-200 py-2 border-b border-white/5"
            >
              Curriculum &amp; Levels
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-200 py-2 border-b border-white/5"
            >
              Student Projects
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-200 py-2 border-b border-white/5"
            >
              Pricing &amp; Tiers
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-200 py-2 border-b border-white/5"
            >
              FAQ
            </a>
            <a
              href="#book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block py-3 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-sm"
            >
              Book Free Discovery Class
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
