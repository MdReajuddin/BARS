"use client";
import { motion, AnimatePresence } from "framer-motion";
import type { HistoryItem } from "@/app/page";

interface SidebarProps {
  history: HistoryItem[];
  activeId: string | null;
  onSelect: (item: HistoryItem) => void;
}

const modeColors = {
  review: { bg: "rgba(79,158,255,0.1)", border: "rgba(79,158,255,0.25)", dot: "#4F9EFF" },
  generate: { bg: "rgba(167,139,250,0.1)", border: "rgba(167,139,250,0.25)", dot: "#A78BFA" },
};

export default function Sidebar({ history, activeId, onSelect }: SidebarProps) {
  return (
    <aside
      className="flex-shrink-0 flex flex-col"
      style={{
        width: 210,
        borderRight: "0.5px solid rgba(255,255,255,0.09)",
        background: "rgba(13,21,38,0.5)",
        padding: "16px 10px",
        gap: 6,
      }}
    >
      {/* Header */}
      <div
        className="text-[10px] uppercase tracking-widest mb-2 ml-2"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        Session History
      </div>

      {/* History items */}
      <div className="flex flex-col gap-1 flex-1 overflow-y-auto">
        <AnimatePresence initial={false}>
          {history.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center mt-8 gap-2"
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              <span className="text-2xl">📭</span>
              <span className="text-[11px] text-center">No sessions yet.<br />Run an analysis to start.</span>
            </motion.div>
          )}
          {history.map((item, i) => {
            const c = modeColors[item.mode];
            const isActive = item.id === activeId;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onSelect(item)}
                className="flex items-center gap-2 rounded-lg text-left transition-all duration-200 cursor-pointer"
                style={{
                  padding: "7px 10px",
                  background: isActive ? c.bg : "transparent",
                  border: `0.5px solid ${isActive ? c.border : "transparent"}`,
                  color: isActive ? "white" : "rgba(255,255,255,0.45)",
                  fontSize: 11,
                  fontWeight: isActive ? 500 : 400,
                }}
              >
                <div
                  className="rounded-full flex-shrink-0"
                  style={{ width: 5, height: 5, background: c.dot }}
                />
                <div className="flex-1 min-w-0">
                  <div className="truncate">{item.input || "Untitled"}</div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", marginTop: 1 }}>
                    {item.mode === "review" ? "🔍 Review" : "⚡ Generate"} · {item.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* New session button */}
      <button
        className="flex items-center justify-center gap-2 rounded-lg text-[11px] transition-all duration-200"
        style={{
          padding: "8px",
          border: "0.5px solid rgba(255,255,255,0.12)",
          background: "transparent",
          color: "rgba(255,255,255,0.3)",
          cursor: "pointer",
          marginTop: 8,
        }}
        onClick={() => window.location.reload()}
      >
        + New Session
      </button>
    </aside>
  );
}
