"use client";
import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import type { Mode } from "@/app/page";

// Monaco must be dynamically imported (no SSR)
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

interface EditorPanelProps {
  mode: Mode;
  input: string;
  onInputChange: (val: string) => void;
  onRun: () => void;
  isLoading: boolean;
}

const PLACEHOLDERS = {
  review: `# Paste your Python code here to review it
def calculate(data):
    result = []
    for i in range(0, len(data)):
        result.append(data[i] * 2)
    return result`,
  generate: `# Describe what you want to generate
# Example: A Python class that reads a CSV file,
# validates each row against a schema,
# and exports clean data to JSON with error logging.`,
};

export default function EditorPanel({
  mode, input, onInputChange, onRun, isLoading,
}: EditorPanelProps) {
  const isReview = mode === "review";
  const accentColor = isReview ? "#4F9EFF" : "#A78BFA";

  return (
    <motion.div
      layout
      className="glass-card focus-glow flex flex-col flex-shrink-0"
      style={{ height: 260, transition: "box-shadow 0.3s" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 flex-shrink-0"
        style={{ borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={mode}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            {isReview ? "Paste Python Code to Review" : "Describe Code to Generate"}
          </motion.span>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded"
            style={{
              color: accentColor,
              background: `${accentColor}18`,
              border: `0.5px solid ${accentColor}40`,
              fontFamily: "JetBrains Mono, monospace",
            }}
          >
            Python
          </span>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          defaultLanguage="python"
          value={input || PLACEHOLDERS[mode]}
          theme="vs-dark"
          onChange={(val) => onInputChange(val || "")}
          options={{
            fontSize: 13,
            fontFamily: "JetBrains Mono, Fira Code, monospace",
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: "on",
            renderLineHighlight: "gutter",
            padding: { top: 12, bottom: 12 },
            smoothScrolling: true,
            cursorSmoothCaretAnimation: "on",
            scrollbar: { verticalScrollbarSize: 4, horizontalScrollbarSize: 4 },
            overviewRulerLanes: 0,
            hideCursorInOverviewRuler: true,
            overviewRulerBorder: false,
            bracketPairColorization: { enabled: true },
            wordWrap: "on",
          }}
        />
      </div>

      {/* Action Bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 flex-shrink-0"
        style={{
          borderTop: "0.5px solid rgba(255,255,255,0.07)",
          background: "rgba(0,0,0,0.25)",
          borderRadius: "0 0 14px 14px",
        }}
      >
        <div className="flex items-center gap-3">
          <kbd
            className="text-[10px] px-1.5 py-0.5 rounded"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "0.5px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.35)",
              fontFamily: "JetBrains Mono, monospace",
            }}
          >
            ⌘↵
          </kbd>
          <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>
            {isReview ? "Review Mode" : "Generate Mode"}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 0.98, opacity: 0.9 }}
          whileTap={{ scale: 0.96 }}
          onClick={onRun}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold text-[12px] disabled:opacity-50"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, ${isReview ? "#A78BFA" : "#34D399"})`,
            border: "none",
            cursor: isLoading ? "not-allowed" : "pointer",
            fontFamily: "DM Sans, sans-serif",
            transition: "background 0.4s ease",
          }}
        >
          <span>{isLoading ? "⏳" : isReview ? "🔍" : "⚡"}</span>
          <span>{isLoading ? "Analyzing..." : isReview ? "Analyze Code" : "Generate Code"}</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
