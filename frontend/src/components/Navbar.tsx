"use client";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { Mode } from "@/app/page";

interface NavbarProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  ollamaOnline: boolean;
}

export default function Navbar({ mode, onModeChange, ollamaOnline }: NavbarProps) {
  const isReview = mode === "review";

  const toggle = () => {
    const next = isReview ? "generate" : "review";
    onModeChange(next);
    toast.success(
      next === "review" ? "Switched to Code Review mode" : "Switched to Code Generation mode",
      { duration: 2000 }
    );
  };

  return (
    <header
      className="flex items-center justify-between px-5 py-3 border-b flex-shrink-0"
      style={{
        borderColor: "rgba(255,255,255,0.1)",
        background: "rgba(6,10,20,0.7)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-base font-bold"
          style={{
            background: "linear-gradient(135deg, #4F9EFF, #A78BFA)",
          }}
        >
          ⚡
        </div>
        <div>
          <div className="text-sm font-semibold tracking-tight text-white leading-none">BARS</div>
          <div className="text-[10px] text-slate-500 tracking-widest uppercase leading-none mt-0.5">
            Boosted AI Refactoring System
          </div>
        </div>
      </div>

      {/* Animated Toggle Switch */}
      <div className="flex items-center gap-3">
        {/* Outer label left */}
        <span
          className="text-xs font-medium transition-colors duration-300"
          style={{ color: isReview ? "#4F9EFF" : "rgba(255,255,255,0.3)" }}
        >
          Review
        </span>

        <button
          onClick={toggle}
          className="relative flex items-center rounded-full cursor-pointer transition-all duration-300"
          style={{
            width: 150,
            height: 32,
            background: "rgba(255,255,255,0.06)",
            border: "0.5px solid rgba(255,255,255,0.15)",
            padding: "3px",
          }}
          aria-label="Toggle mode"
        >
          {/* 1. Empty Sliding Background Pill */}
          <motion.div
            layout
            animate={{ x: isReview ? 0 : 72 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute rounded-full"
            style={{
              width: 72,
              height: 24,
              background: "linear-gradient(135deg, #4F9EFF, #A78BFA)",
              left: 3,
            }}
          />

          {/* 2. Static Text Layer (Z-index ensures it sits ON TOP of the background pill) */}
          <div className="relative z-10 flex w-full h-full items-center">
            <div
              className="flex-1 flex items-center justify-center gap-1 text-[11px] font-semibold transition-colors duration-300"
              style={{ color: isReview ? "white" : "rgba(255,255,255,0.35)" }}
            >
              <span>🔍</span> Review
            </div>
            <div
              className="flex-1 flex items-center justify-center gap-1 text-[11px] font-semibold transition-colors duration-300"
              style={{ color: !isReview ? "white" : "rgba(255,255,255,0.35)" }}
            >
              <span>⚡</span> Generate
            </div>
          </div>
        </button>

        {/* Outer label right */}
        <span
          className="text-xs font-medium transition-colors duration-300"
          style={{ color: !isReview ? "#A78BFA" : "rgba(255,255,255,0.3)" }}
        >
          Generate
        </span>
      </div>

      {/* Ollama Status */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-500"
        style={{
          background: ollamaOnline ? "rgba(52,211,153,0.08)" : "rgba(248,113,113,0.08)",
          border: `0.5px solid ${ollamaOnline ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
          color: ollamaOnline ? "#34D399" : "#F87171",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: ollamaOnline ? "#34D399" : "#F87171",
            animation: ollamaOnline ? "pulse 2s infinite" : "none",
            boxShadow: ollamaOnline ? "0 0 6px #34D399" : "none",
          }}
        />
        <span>Ollama · mistral</span>
        <span style={{ opacity: 0.5 }}>·</span>
        <span>{ollamaOnline ? "Online" : "Offline"}</span>
      </div>
    </header>
  );
}