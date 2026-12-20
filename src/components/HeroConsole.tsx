"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Play,
  CheckCircle2,
  Sparkles,
  Bot,
  Gamepad2,
  Eye,
  RefreshCw,
} from "lucide-react";
import { ThreeDTilt } from "./ui/ThreeDTilt";

export function HeroConsole() {
  const [activeTab, setActiveTab] = useState<"agent" | "game" | "vision">("agent");
  const [isRunning, setIsRunning] = useState(false);
  const [outputStep, setOutputStep] = useState(3);

  const handleRun = () => {
    setIsRunning(true);
    setOutputStep(0);
    setTimeout(() => setOutputStep(1), 600);
    setTimeout(() => setOutputStep(2), 1400);
    setTimeout(() => {
      setOutputStep(3);
      setIsRunning(false);
    }, 2200);
  };

  useEffect(() => {
    setOutputStep(3);
  }, [activeTab]);

  return (
    <ThreeDTilt intensity={6} className="w-full max-w-4xl mx-auto">
      <div className="relative rounded-2xl sm:rounded-3xl border border-white/15 bg-[#080d1e]/90 p-1 shadow-2xl shadow-indigo-500/20 backdrop-blur-2xl">
        {/* Glow ambient background behind console */}
        <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-purple-500/20 opacity-70 blur-xl -z-10" />

        {/* Window Bar */}
        <div className="flex items-center justify-between px-3.5 sm:px-5 py-2.5 sm:py-3.5 border-b border-white/10 bg-black/40 rounded-t-[18px] sm:rounded-t-[22px]">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-hidden">
            <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-red-500/80 hover:opacity-100 transition" />
            <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-amber-500/80 hover:opacity-100 transition" />
            <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-emerald-500/80 hover:opacity-100 transition" />
            <span className="ml-2 sm:ml-3 font-mono text-[11px] sm:text-xs text-slate-400 flex items-center gap-1.5 truncate max-w-[130px] xs:max-w-[200px] sm:max-w-none">
              <Terminal className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
              futureminds-studio :: student.py
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Kernel Active · Python 3.12
            </div>
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-indigo-500/90 hover:bg-indigo-400 text-white text-[11px] sm:text-xs font-semibold shadow-md shadow-indigo-500/30 transition active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="h-3 w-3 animate-spin" /> Running...
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" /> Execute
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-slate-950/60 border-b border-white/5 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("agent")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium transition whitespace-nowrap cursor-pointer ${
              activeTab === "agent"
                ? "bg-indigo-500/20 border border-indigo-500/40 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Bot className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
            AI Agent &amp; Chatbot
          </button>
          <button
            onClick={() => setActiveTab("game")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium transition whitespace-nowrap cursor-pointer ${
              activeTab === "game"
                ? "bg-cyan-500/20 border border-cyan-500/40 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            3D Game Generator
          </button>
          <button
            onClick={() => setActiveTab("vision")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium transition whitespace-nowrap cursor-pointer ${
              activeTab === "vision"
                ? "bg-purple-500/20 border border-purple-500/40 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Eye className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            Vision &amp; Neural Classifier
          </button>
        </div>

        {/* Code & Visual Output Split Area */}
        <div className="grid md:grid-cols-12 gap-0 min-h-[300px] sm:min-h-[320px] bg-slate-950/90 text-left font-mono">
          {/* Left Code Editor */}
          <div className="md:col-span-7 p-3.5 sm:p-5 border-b md:border-b-0 md:border-r border-white/5 text-[11px] sm:text-xs text-slate-300 leading-relaxed overflow-x-auto">
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "agent" && (
                <motion.div
                  key="agent-code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1.5"
                >
                  <div className="text-slate-500">{"# Project: Personalized Agra Tourist AI Assistant"}</div>
                  <div>
                    <span className="text-purple-400">import</span>{" "}
                    <span className="text-indigo-300">futureminds_ai</span>{" "}
                    <span className="text-purple-400">as</span>{" "}
                    <span className="text-indigo-300">fm</span>
                  </div>
                  <div>
                    <span className="text-cyan-400">bot</span> = fm.Agent(
                    <span className="text-emerald-300">&quot;TajHeritageGuide&quot;</span>, role=
                    <span className="text-emerald-300">&quot;Expert&quot;</span>)
                  </div>
                  <div className="py-1">
                    <span className="text-purple-400">@bot.on_query</span>
                    <br />
                    <span className="text-blue-400">def</span>{" "}
                    <span className="text-yellow-300">synthesize_answer</span>(prompt:{" "}
                    <span className="text-cyan-300">str</span>):
                    <br />
                    <span className="pl-4 text-slate-400">{"# Verify fact-check with verified dataset"}</span>
                    <br />
                    <span className="pl-4">
                      context = fm.retrieve_verified_docs(location=
                      <span className="text-emerald-300">&quot;Agra&quot;</span>)
                    </span>
                    <br />
                    <span className="pl-4">
                      response = bot.reason(prompt, context=context, safety_filter=
                      <span className="text-amber-400">True</span>)
                    </span>
                    <br />
                    <span className="pl-4 text-purple-400">return</span> response.format_interactive()
                  </div>
                </motion.div>
              )}

              {activeTab === "game" && (
                <motion.div
                  key="game-code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1.5"
                >
                  <div className="text-slate-500">{"# Project: AstroPhysics 3D Game Physics Engine"}</div>
                  <div>
                    <span className="text-purple-400">import</span>{" "}
                    <span className="text-indigo-300">pygame, math, random</span>
                  </div>
                  <div>
                    <span className="text-blue-400">class</span>{" "}
                    <span className="text-yellow-300">PlayerShip</span>:
                    <br />
                    <span className="pl-4 text-purple-400">def</span>{" "}
                    <span className="text-yellow-300">__init__</span>(self, x, y):
                    <br />
                    <span className="pl-8">
                      self.pos = pygame.Vector2(x, y)
                    </span>
                    <br />
                    <span className="pl-8">
                      self.velocity = pygame.Vector2(
                      <span className="text-amber-400">0</span>,{" "}
                      <span className="text-amber-400">0</span>)
                    </span>
                    <br />
                    <span className="pl-8">
                      self.shields = <span className="text-amber-400">100</span>
                    </span>
                  </div>
                  <div className="py-1">
                    <span className="pl-4 text-purple-400">def</span>{" "}
                    <span className="text-yellow-300">apply_thrust</span>(self, angle):
                    <br />
                    <span className="pl-8">
                      self.velocity += pygame.Vector2(math.cos(angle), math.sin(angle)) *{" "}
                      <span className="text-amber-400">1.8</span>
                    </span>
                  </div>
                </motion.div>
              )}

              {activeTab === "vision" && (
                <motion.div
                  key="vision-code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1.5"
                >
                  <div className="text-slate-500">{"# Project: OpenCV Real-Time Hand Gesture Controller"}</div>
                  <div>
                    <span className="text-purple-400">import</span>{" "}
                    <span className="text-indigo-300">cv2, mediapipe as mp</span>
                  </div>
                  <div>
                    <span className="text-cyan-400">cap</span> = cv2.VideoCapture(
                    <span className="text-amber-400">0</span>)
                  </div>
                  <div>
                    <span className="text-cyan-400">detector</span> = mp.solutions.hands.Hands(
                    min_detection_confidence=<span className="text-amber-400">0.8</span>)
                  </div>
                  <div className="py-1">
                    <span className="text-purple-400">while</span> cap.isOpened():
                    <br />
                    <span className="pl-4">
                      success, frame = cap.read()
                    </span>
                    <br />
                    <span className="pl-4">
                      results = detector.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
                    </span>
                    <br />
                    <span className="pl-4 text-purple-400">if</span> results.multi_hand_landmarks:
                    <br />
                    <span className="pl-8 text-emerald-300">
                      fm.broadcast_gesture_event(results.multi_hand_landmarks[0])
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Simulated Live Canvas Output */}
          <div className="md:col-span-5 p-4 sm:p-5 bg-black/60 flex flex-col justify-between relative overflow-hidden">
            {/* Live Indicator */}
            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-3 border-b border-white/5 pb-2">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                EXECUTION OUTPUT
              </div>
              <div className="font-mono text-cyan-400">60 FPS</div>
            </div>

            {/* Output Steps */}
            <div className="space-y-2.5 my-auto py-2">
              <div
                className={`transition-all duration-300 text-xs flex items-center gap-2 ${
                  outputStep >= 1 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-2"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-300 text-[11px] sm:text-xs">Initialising Python Virtual Sandbox...</span>
              </div>

              <div
                className={`transition-all duration-300 text-xs flex items-center gap-2 ${
                  outputStep >= 2 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-2"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-300 text-[11px] sm:text-xs">Loading Model Weights &amp; Fast APIs...</span>
              </div>

              <div
                className={`transition-all duration-300 text-xs ${
                  outputStep >= 3 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-2"
                }`}
              >
                {activeTab === "agent" && (
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-200 text-[11px] sm:text-xs space-y-1">
                    <div className="text-cyan-400 font-bold flex items-center gap-1 text-[10px]">
                      <Sparkles className="h-3 w-3" /> AGRA AI ASSISTANT READY
                    </div>
                    <div>&ldquo;Welcome to Agra! The Taj Mahal was constructed using white Makrana marble...&rdquo;</div>
                  </div>
                )}

                {activeTab === "game" && (
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 text-[11px] sm:text-xs space-y-1">
                    <div className="text-cyan-400 font-bold flex items-center gap-1 text-[10px]">
                      <Gamepad2 className="h-3 w-3" /> PHYSICS SIMULATION ACTIVE
                    </div>
                    <div>Velocity: [4.2, -1.8] · Asteroids Avoided: 14/14 · Score: 2,490</div>
                  </div>
                )}

                {activeTab === "vision" && (
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200 text-[11px] sm:text-xs space-y-1">
                    <div className="text-purple-400 font-bold flex items-center gap-1 text-[10px]">
                      <Eye className="h-3 w-3" /> HAND TRACKING ONLINE
                    </div>
                    <div>Index Finger Pinched · Action: Drone Throttle Up (84% Power)</div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Status Bar */}
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>Memory: 14.2 MB</span>
              <span className="text-emerald-400 font-bold">STATUS: 0 ERRORS</span>
            </div>
          </div>
        </div>
      </div>
    </ThreeDTilt>
  );
}
