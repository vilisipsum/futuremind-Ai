"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function BrandLogo({ className, size = "md", showTagline = true }: BrandLogoProps) {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
  };

  return (
    <div className={cn("flex items-center gap-3 group select-none", className)}>
      {/* 3D Glowing Holographic Crystal Logo Icon */}
      <div className="relative">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 opacity-60 blur-md transition-all duration-300 group-hover:opacity-90 group-hover:scale-105" />
        <div
          className={cn(
            "relative rounded-2xl overflow-hidden border border-white/20 bg-slate-950 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105",
            iconSizes[size]
          )}
        >
          <Image
            src="/logo.png"
            alt="FutureMinds AI Logo"
            width={56}
            height={56}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </div>

      {/* Brand Typography */}
      <div>
        <div className={cn("font-extrabold tracking-tight text-white flex items-center gap-1.5", textSizes[size])}>
          <span>FutureMinds</span>
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            AI
          </span>
        </div>
        {showTagline && (
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Agra · Private Mentorship
          </div>
        )}
      </div>
    </div>
  );
}
