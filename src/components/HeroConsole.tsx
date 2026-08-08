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

// ponytail: Static simulated playground engine with zero external API calls for instant zero-latency demo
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
    <ThreeDTilt intensity={8} className="w-full max-w-4xl mx-auto">
      <div className="relative rounded-3xl border border-white/15 bg-[#080d1e]/90 p-1 shadow-2xl shadow-indigo-500/20 backdrop-blur-2xl">
        {/* Glow ambient background behind console */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-purple-500/20 opacity-70 blur-xl -z-10" />

        {/* Window Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-black/40 rounded-t-[22px]">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500/80 hover:opacity-100 transition" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80 hover:opacity-100 transition" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80 hover:opacity-100 transition" />
            <span className="ml-3 font-mono text-xs text-slate-400 flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-indigo-400" />
              futureminds-studio :: student-environment.py
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Kernel Active · Python 3.12
            </div>
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-500/90 hover:bg-indigo-400 text-white text-xs font-semibold shadow-md shadow-indigo-500/30 transition active:scale-95 disabled:opacity-50"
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
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-950/60 border-b border-white/5 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("agent")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
              activeTab === "agent"
                ? "bg-indigo-500/20 border border-indigo-500/40 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Bot className="h-3.5 w-3.5 text-indigo-400" />
            AI Agent &amp; Chatbot
          </button>
          <button
            onClick={() => setActiveTab("game")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
              activeTab === "game"
                ? "bg-cyan-500/20 border border-cyan-500/40 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5 text-cyan-400" />
            3D Game Generator
          </button>
          <button
            onClick={() => setActiveTab("vision")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
              activeTab === "vision"
                ? "bg-purple-500/20 border border-purple-500/40 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            <Eye className="h-3.5 w-3.5 text-purple-400" />
            Vision &amp; Neural Classifier
          </button>
        </div>

        {/* Code & Visual Output Split Area */}
        <div className="grid md:grid-cols-12 gap-0 min-h-[320px] bg-slate-950/90 text-left font-mono">
          {/* Left Code Editor */}
          <div className="md:col-span-7 p-5 border-b md:border-b-0 md:border-r border-white/5 text-xs text-slate-300 leading-relaxed overflow-x-auto">
            <AnimatePresence mode="wait">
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
                  <div className="text-emerald-400 font-semibold">
                    &gt; Agent initialized. Ready to deploy.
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
                  <div className="text-slate-500">{"# Project: 3D Mars Rover Obstacle Navigator"}</div>
                  <div>
                    <span className="text-purple-400">class</span>{" "}
                    <span className="text-yellow-300">MarsRoverSimulation</span>:
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-400">def</span>{" "}
                    <span className="text-cyan-300">__init__</span>(self, terrain_grid):
                    <br />
                    <span className="pl-4">
                      self.physics = fm.Physics3D.enable_gravity(
                      <span className="text-amber-400">3.72</span>)
                    </span>
                    <br />
                    <span className="pl-4">
                      self.ai_sensors = [fm.Lidar(range_m=
                      <span className="text-amber-400">50</span>)]
                    </span>
                  </div>
                  <div className="pl-4 py-1">
                    <span className="text-blue-400">def</span>{" "}
                    <span className="text-cyan-300">auto_navigate</span>(self):
                    <br />
                    <span className="pl-4">path = self.ai_sensors[0].scan_optimal_vector()</span>
                    <br />
                    <span className="pl-4 text-purple-400">return</span> self.apply_thrust(path)
                  </div>
                  <div className="text-cyan-400 font-semibold">
                    &gt; 3D Engine Physics Compiled [60 FPS].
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
                  <div className="text-slate-500">{"# Project: Realtime Neural Gesture Controller"}</div>
                  <div>
                    <span className="text-purple-400">import</span>{" "}
                    <span className="text-indigo-300">cv2</span>,{" "}
                    <span className="text-indigo-300">futureminds_vision</span>{" "}
                    <span className="text-purple-400">as</span>{" "}
                    <span className="text-indigo-300">vision</span>
                  </div>
                  <div>
                    detector = vision.NeuralHandDetector(confidence=
                    <span className="text-amber-400">0.94</span>)
                  </div>
                  <div className="py-1">
                    <span className="text-purple-400">while</span> detector.is_streaming():
                    <br />
                    <span className="pl-4">frame, landmarks = detector.read()</span>
                    <br />
                    <span className="pl-4 text-blue-400">if</span> detector.is_pinch_gesture(landmarks):
                    <br />
                    <span className="pl-8">fm.RoboticsKit.trigger_actuator(</span>
                    <span className="text-emerald-300">&quot;GRIP_CLOSE&quot;</span>
                    <span className="text-white">)</span>
                  </div>
                  <div className="text-purple-400 font-semibold">
                    &gt; Neural Model Loaded: HandKeypoints (99.2% Acc).
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Live Interactive Simulator */}
          <div className="md:col-span-5 p-5 bg-[#030611]/90 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Live Student Output
              </span>
              <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                Interactive Preview
              </span>
            </div>

            <div className="my-auto py-4 space-y-3">
              {activeTab === "agent" && (
                <div className="space-y-3">
                  <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/5 text-xs">
                    <div className="flex items-center gap-2 text-indigo-400 mb-1 font-semibold">
                      <Bot className="h-4 w-4" /> AI Guide &gt;
                    </div>
                    <div className="text-slate-300 text-[12px] leading-relaxed">
                      &quot;Welcome! The Mehtab Bagh sunset viewpoint is best visited at 5:30 PM for pristine lighting. Shall I calculate the quietest walking route?&quot;
                    </div>
                  </div>

                  {outputStep >= 2 && (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-[11px] text-cyan-300 flex items-center justify-between"
                    >
                      <span>⚡ Latency: 18ms</span>
                      <span>Confidence: 99.4%</span>
                    </motion.div>
                  )}
                </div>
              )}

              {activeTab === "game" && (
                <div className="relative rounded-2xl bg-black/60 border border-white/10 p-4 overflow-hidden h-36 flex flex-col items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-transparent to-cyan-950/40" />
                  <motion.div
                    animate={{
                      y: [0, -6, 0],
                      rotate: [0, 2, -2, 0],
                    }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="relative z-10 flex flex-col items-center gap-2"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/40">
                      <Gamepad2 className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-white tracking-wide">
                      Mars Rover Simulation v2.1
                    </span>
                  </motion.div>
                  <div className="absolute bottom-2 text-[10px] text-slate-400">
                    Physics Engine: 60.0 FPS · Zero Drift
                  </div>
                </div>
              )}

              {activeTab === "vision" && (
                <div className="relative rounded-2xl bg-slate-900/80 border border-white/10 p-4 h-36 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Camera Stream 01</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Tracking 21 Keypoints
                    </span>
                  </div>

                  <div className="relative flex items-center justify-center">
                    <div className="h-16 w-24 rounded-lg border-2 border-dashed border-cyan-400/80 flex items-center justify-center bg-cyan-400/10">
                      <span className="text-[10px] text-cyan-300 font-bold">GESTURE: PINCH</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 text-center">
                    Actuator Response Time: 4.2ms
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Verified Student Project
              </span>
              <span className="text-indigo-400">Level 2+ Milestone</span>
            </div>
          </div>
        </div>
      </div>
    </ThreeDTilt>
  );
}
