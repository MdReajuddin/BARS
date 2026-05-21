"use client";
import { motion } from "framer-motion";
import type { Metrics } from "@/app/page";

interface RightPanelProps {
  metrics: Metrics;
}

interface MetricRowProps {
  label: string;
  value: number;
  color: string;
}

function MetricRow({ label, value, color }: MetricRowProps) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <span className="text-[11px] flex-shrink-0" style={{ color: "rgba(255,255,255,0.4)", width: 80 }}>
        {label}
      </span>
      <div
        className="flex-1 rounded-full overflow-hidden"
        style={{ height: 3, background: "rgba(255,255,255,0.07)" }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ background: color }}
        />
      </div>
      <span
        className="text-[10px] flex-shrink-0"
        style={{ color: "rgba(255,255,255,0.35)", fontFamily: "JetBrains Mono, monospace", width: 24, textAlign: "right" }}
      >
        {value}
      </span>
    </div>
  );
}

const SHORTCUTS = [
  { label: "Run", key: "⌘↵" },
  { label: "Toggle Mode", key: "⌘T" },
  { label: "Copy Output", key: "⌘C" },
  { label: "Clear", key: "⌘K" },
];

export default function RightPanel({ metrics }: RightPanelProps) {
  return (
    <aside
      className="flex-shrink-0 flex flex-col gap-4 overflow-y-auto"
      style={{
        width: 185,
        borderLeft: "0.5px solid rgba(255,255,255,0.09)",
        background: "rgba(13,21,38,0.4)",
        padding: "16px 12px",
      }}
    >
      {/* Code Quality Metrics */}
      <div>
        <div
          className="text-[10px] uppercase tracking-widest mb-3"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Code Quality
        </div>
        <MetricRow label="Performance" value={metrics.performance} color="#4F9EFF" />
        <MetricRow label="Security" value={metrics.security} color="#34D399" />
        <MetricRow label="Readability" value={metrics.readability} color="#FBBF24" />
        <MetricRow label="Best Practices" value={metrics.bestPractices} color="#F87171" />
      </div>

      {/* Divider */}
      <div style={{ height: "0.5px", background: "rgba(255,255,255,0.07)" }} />

      {/* Model Info */}
      <div>
        <div
          className="text-[10px] uppercase tracking-widest mb-3"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Model Info
        </div>
        {[
          { label: "Model", value: "mistral", color: "#4F9EFF" },
          { label: "Host", value: "localhost", color: "rgba(255,255,255,0.5)" },
          { label: "Port", value: "11434", color: "#34D399" },
          { label: "Backend", value: ":3001", color: "rgba(255,255,255,0.5)" },
        ].map((row) => (
          <div key={row.label} className="flex justify-between items-center mb-1.5">
            <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>{row.label}</span>
            <span
              className="text-[10px]"
              style={{ color: row.color, fontFamily: "JetBrains Mono, monospace" }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: "0.5px", background: "rgba(255,255,255,0.07)" }} />

      {/* Keyboard Shortcuts */}
      <div>
        <div
          className="text-[10px] uppercase tracking-widest mb-3"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Shortcuts
        </div>
        {SHORTCUTS.map((s) => (
          <div key={s.label} className="flex justify-between items-center mb-2">
            <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</span>
            <kbd
              className="text-[9px] px-1.5 py-0.5 rounded"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "0.5px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.4)",
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              {s.key}
            </kbd>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: "0.5px", background: "rgba(255,255,255,0.07)" }} />

      {/* Tips */}
      <div>
        <div
          className="text-[10px] uppercase tracking-widest mb-3"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Tips
        </div>
        <p className="text-[10px] leading-relaxed" style={{ color: "rgba(255,255,255,0.25)" }}>
          Toggle between Review and Generate mode with ⌘T. Paste any Python code or describe what you need.
        </p>
      </div>
    </aside>
  );
}
