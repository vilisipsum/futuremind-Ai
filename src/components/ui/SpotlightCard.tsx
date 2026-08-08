"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

// ponytail: Pure mouse position coordinate tracking with CSS radial variables instead of heavyweight canvas listeners
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(99, 102, 241, 0.18)",
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative rounded-3xl border border-white/[0.08] bg-[#070b18]/80 p-8 backdrop-blur-xl transition-all duration-300 overflow-hidden group shadow-2xl shadow-black/40",
        className
      )}
      {...props}
    >
      {/* Dynamic spotlight gradient overlay */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />
      {/* 21st.dev border illumination */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          border: `1px solid rgba(99, 102, 241, 0.4)`,
          boxShadow: `inset 0 0 20px rgba(99, 102, 241, 0.05)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
