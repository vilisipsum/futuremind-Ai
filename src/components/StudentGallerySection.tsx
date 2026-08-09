"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Plus,
  ExternalLink,
  Github,
  Award,
  Layers,
  X,
  Loader2,
  CheckCircle2,
  Code2,
  FolderGit2,
  Lock,
  Unlock,
  KeyRound,
  ShieldAlert,
} from "lucide-react";
import { SpotlightCard } from "./ui/SpotlightCard";
import { SITE_CONFIG } from "@/lib/config";

interface ProjectItem {
  id: string;
  title: string;
  studentName: string;
  studentAge: string;
  locality: string;
  level: string;
  category: string;
  description: string;
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  accentColor: string;
  metrics?: string;
  date?: string;
  featured?: boolean;
}

const initialSeedProjects: ProjectItem[] = [
  {
    id: "proj_1",
    title: "Taj Heritage AI Tour Guide & Multilingual Vision Explainer",
    studentName: "Aarav M.",
    studentAge: "12",
    locality: "Dayalbagh",
    level: "Level 3: Computer Vision & AI",
    category: "Computer Vision",
    description: "An interactive web app that uses computer vision to recognize Mughal architectural patterns and historical artifacts in Agra, explaining history in English, Hindi, and Spanish via an AI voice synthesiser.",
    techStack: ["Python", "OpenCV", "OpenAI Vision API", "Streamlit", "ElevenLabs"],
    demoUrl: "https://taj-heritage-ai.vercel.app",
    githubUrl: "https://github.com/futureminds-students/taj-heritage-ai",
    accentColor: "from-cyan-500 to-blue-600",
    metrics: "2,400+ pattern scans tested",
    date: "February 2026",
    featured: true,
  },
  {
    id: "proj_2",
    title: "SyllabusBot — Class 8 CBSE Science AI Quizzer",
    studentName: "Diya S.",
    studentAge: "13",
    locality: "Civil Lines",
    level: "Level 2: Python & Web Apps",
    category: "AI & Chatbots",
    description: "A grounded RAG chatbot indexed on NCERT Science textbooks. Generates adaptive multiple-choice quizzes, explains mistakes with analogies, and tracks score mastery over time.",
    techStack: ["Python", "LangChain", "Vector Embeddings", "FastAPI", "React"],
    demoUrl: "https://cbse-syllabus-bot.vercel.app",
    githubUrl: "https://github.com/futureminds-students/syllabus-ai-bot",
    accentColor: "from-indigo-500 to-purple-600",
    metrics: "100% hallucination-free grounded mode",
    date: "January 2026",
    featured: true,
  },
  {
    id: "proj_3",
    title: "AstroBlaster 3D — Space Physics Combat Engine",
    studentName: "Kabir V.",
    studentAge: "10",
    locality: "Fatehabad Road",
    level: "Level 1: Logic & Game Dev",
    category: "3D Games",
    description: "A high-octane 60 FPS space combat game built from scratch featuring vector physics, custom particle explosions, dynamic boss AI algorithms, and high-score leaderboards.",
    techStack: ["JavaScript", "HTML5 Canvas", "Web Audio API", "Physics Engine"],
    demoUrl: "https://astroblaster-game.vercel.app",
    githubUrl: "https://github.com/futureminds-students/astroblaster",
    accentColor: "from-purple-500 to-pink-600",
    metrics: "60 FPS native vector physics",
    date: "December 2025",
    featured: true,
  },
  {
    id: "proj_4",
    title: "Gesture-Controlled Drone Flight Simulator",
    studentName: "Rohan & Yash (Siblings)",
    studentAge: "14 & 16",
    locality: "Khandari",
    level: "Level 4: Autonomous AI & Startups",
    category: "Hardware & IoT",
    description: "A real-time hand-tracking controller using webcam frames and MediaPipe landmarks to steer a virtual drone through obstacle courses with sub-20ms latency.",
    techStack: ["Python", "MediaPipe", "OpenCV", "Pygame", "WebSockets"],
    demoUrl: "https://gesture-drone-sim.vercel.app",
    githubUrl: "https://github.com/futureminds-students/gesture-drone-controller",
    accentColor: "from-emerald-500 to-teal-600",
    metrics: "18ms gesture latency",
    date: "November 2025",
    featured: false,
  },
  {
    id: "proj_5",
    title: "Agra EcoAir — Real-Time AQI Predictor & Health Advisory",
    studentName: "Ananya P.",
    studentAge: "15",
    locality: "Sanjay Place",
    level: "Level 3: Computer Vision & AI",
    category: "Web & Portfolios",
    description: "Time-series forecasting model analyzing meteorological open data in Agra to forecast 24-hour PM2.5 levels and recommend safe outdoor sports windows for school athletes.",
    techStack: ["Python", "Pandas", "Scikit-Learn", "Next.js", "Chart.js"],
    demoUrl: "https://agra-ecoair.vercel.app",
    githubUrl: "https://github.com/futureminds-students/agra-ecoair",
    accentColor: "from-amber-500 to-orange-600",
    metrics: "94.2% 24-hour prediction accuracy",
    date: "October 2025",
    featured: false,
  },
];

const categories = [
  "All Projects",
  "AI & Chatbots",
  "3D Games",
  "Computer Vision",
  "Web & Portfolios",
  "Hardware & IoT",
];

export function StudentGallerySection() {
  const [projects, setProjects] = useState<ProjectItem[]>(initialSeedProjects);
  const [selectedCategory, setSelectedCategory] = useState("All Projects");

  // Authentication & Modal States
  const [isInstructorAuth, setIsInstructorAuth] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [passcodeAttempt, setPasscodeAttempt] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // New Project Form State
  const [newProject, setNewProject] = useState({
    title: "",
    studentName: "",
    studentAge: "12",
    locality: "Civil Lines",
    level: "Level 2: Python & Web Apps",
    category: "AI & Chatbots",
    description: "",
    techStack: "Python, Next.js, OpenAI API",
    demoUrl: "",
    githubUrl: "",
    metrics: "Tested live on student domain",
  });

  // Check existing session authorization
  useEffect(() => {
    try {
      const savedAuth = sessionStorage.getItem("futureminds_instructor_auth");
      if (savedAuth === "true") {
        setIsInstructorAuth(true);
      }
    } catch {
      // Safe fallback
    }

    // Fetch live projects from API
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {
        // Fallback to seed
      });
  }, []);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeAttempt === SITE_CONFIG.instructorPasscode) {
      setIsInstructorAuth(true);
      setIsAuthModalOpen(false);
      setPasscodeAttempt("");
      setAuthError("");
      try {
        sessionStorage.setItem("futureminds_instructor_auth", "true");
      } catch {
        // Safe fallback
      }
      setIsUploadModalOpen(true);
    } else {
      setAuthError("Incorrect passcode. Only authorized instructors may upload.");
    }
  };

  const handleLogout = () => {
    setIsInstructorAuth(false);
    try {
      sessionStorage.removeItem("futureminds_instructor_auth");
    } catch {
      // Safe fallback
    }
  };

  const handleOpenUpload = () => {
    if (isInstructorAuth) {
      setIsUploadModalOpen(true);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProject,
          passcode: SITE_CONFIG.instructorPasscode,
          techStack: newProject.techStack.split(",").map((s) => s.trim()).filter(Boolean),
        }),
      });

      const resData = await response.json();
      if (resData.success && resData.project) {
        setProjects((prev) => [resData.project, ...prev]);
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 4000);
        setIsUploadModalOpen(false);
        // Reset form
        setNewProject({
          title: "",
          studentName: "",
          studentAge: "12",
          locality: "Civil Lines",
          level: "Level 2: Python & Web Apps",
          category: "AI & Chatbots",
          description: "",
          techStack: "Python, Next.js, OpenAI API",
          demoUrl: "",
          githubUrl: "",
          metrics: "Tested live on student domain",
        });
      } else {
        alert(resData.error || "Upload failed.");
      }
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProjects =
    selectedCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="gallery" className="relative pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-24 bg-[#02050e] overflow-hidden scroll-mt-28">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[320px] sm:w-[600px] h-[300px] sm:h-[500px] bg-indigo-600/10 rounded-full blur-[100px] sm:blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[300px] sm:w-[500px] h-[250px] sm:h-[400px] bg-cyan-600/10 rounded-full blur-[90px] sm:blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Student Showcase &amp; Portfolios ({SITE_CONFIG.city})
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Real Apps Built by <br />
              <span className="gradient-text-cyan">Agra&apos;s Next Tech Leaders.</span>
            </h2>
            <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
              Every month, our 1-on-1 students design, code, and deploy tangible software to live domains. Explore actual student work below.
            </p>
          </div>

          {/* Discreet Instructor Gate */}
          <div className="shrink-0 flex items-center gap-3">
            {isInstructorAuth ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenUpload}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 font-bold text-white text-xs shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Upload Project (Active)
                </button>
                <button
                  onClick={handleLogout}
                  className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition text-xs"
                  title="Lock Instructor Mode"
                >
                  <Unlock className="h-4 w-4 text-emerald-400" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleOpenUpload}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-slate-400 hover:text-slate-200 text-xs font-medium transition cursor-pointer group"
              >
                <Lock className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-400 transition" />
                <span>Instructor Portal</span>
              </button>
            )}
          </div>
        </div>

        {/* Success Toast */}
        <AnimatePresence>
          {showSuccessToast && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-8 p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3 shadow-lg shadow-emerald-500/20"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              <span>Project uploaded successfully! It is now live in the student showcase.</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
                    : "bg-slate-900/80 text-slate-400 hover:text-white border border-white/5"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <SpotlightCard className="h-full flex flex-col justify-between p-6 sm:p-7 border-white/10 bg-slate-900/50 backdrop-blur-xl group">
                  <div>
                    {/* Top Student Header */}
                    <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-white text-xs shadow-md">
                          {project.studentName.charAt(0)}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">
                            {project.studentName}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Age {project.studentAge} · {project.locality}
                          </div>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-white/10 text-cyan-300 text-[10px] font-mono font-semibold">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition line-clamp-2">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="space-y-2 mb-6">
                      <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500">
                        Tech Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] text-slate-300 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Metric & Links */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    {project.metrics && (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                        <Award className="h-3.5 w-3.5" />
                        <span>{project.metrics}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-1">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      ) : (
                        <span className="flex-1 py-2 text-center text-xs text-slate-500 italic">
                          In-Home Lab Prototype
                        </span>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition"
                          title="View Code Repository"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 1. Instructor Passcode Authentication Modal */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAuthModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#080d20] p-7 shadow-2xl z-10 space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-indigo-500/20 text-cyan-400 border border-indigo-500/30">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Instructor Authentication</h3>
                    <p className="text-xs text-slate-400">Restricted to FutureMinds staff</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAuthModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">
                    Enter Instructor Passcode
                  </label>
                  <input
                    required
                    type="password"
                    autoFocus
                    placeholder="••••••••••••"
                    value={passcodeAttempt}
                    onChange={(e) => {
                      setPasscodeAttempt(e.target.value);
                      setAuthError("");
                    }}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                {authError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsAuthModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 font-bold text-white text-xs shadow-md shadow-indigo-500/30 transition hover:scale-[1.02]"
                  >
                    Unlock Terminal
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Upload Project Modal Drawer (Instructor Only) */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploadModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl rounded-3xl border border-white/20 bg-[#070c1e] p-6 sm:p-8 shadow-2xl shadow-black/90 z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Upload Student Project</h3>
                    <p className="text-xs text-slate-400">Authenticated as FutureMinds AI Mentor</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsUploadModalOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleUploadSubmit} className="space-y-5">
                {/* 1. Student Identity */}
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Student Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Aarav S."
                      value={newProject.studentName}
                      onChange={(e) => setNewProject({ ...newProject, studentName: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Student Age *
                    </label>
                    <select
                      value={newProject.studentAge}
                      onChange={(e) => setNewProject({ ...newProject, studentAge: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {SITE_CONFIG.targetAges.map((age) => (
                        <option key={age} value={age}>
                          {age} Years Old
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Agra Locality
                    </label>
                    <select
                      value={newProject.locality}
                      onChange={(e) => setNewProject({ ...newProject, locality: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {SITE_CONFIG.primaryLocalities.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 2. Project Title & Category */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Project Title *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Neural Chess Voice Assistant"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Showcase Category
                    </label>
                    <select
                      value={newProject.category}
                      onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="AI & Chatbots">AI &amp; Chatbots</option>
                      <option value="3D Games">3D Games</option>
                      <option value="Computer Vision">Computer Vision</option>
                      <option value="Web & Portfolios">Web &amp; Portfolios</option>
                      <option value="Hardware & IoT">Hardware &amp; IoT</option>
                    </select>
                  </div>
                </div>

                {/* 3. Description */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Project Summary &amp; Learning Outcome *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe what the student engineered, which algorithmic concepts they applied, and what problem it solves..."
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>

                {/* 4. Tech Stack & Metric */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1">
                      <Code2 className="h-3.5 w-3.5 text-indigo-400" />
                      Tech Stack (Comma-separated)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Python, OpenCV, FastAPI, React"
                      value={newProject.techStack}
                      onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5 text-cyan-400" />
                      Key Achievement Metric
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 60 FPS vector physics, sub-20ms latency"
                      value={newProject.metrics}
                      onChange={(e) => setNewProject({ ...newProject, metrics: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* 5. URLs */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Live Demo URL (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://student-project.vercel.app"
                      value={newProject.demoUrl}
                      onChange={(e) => setNewProject({ ...newProject, demoUrl: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      GitHub / Video Demo Link (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/..."
                      value={newProject.githubUrl}
                      onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsUploadModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 font-bold text-white text-xs shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Publishing to Showcase...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Publish Project to Showcase
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
