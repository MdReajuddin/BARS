"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { toast } from "sonner";
import type { Mode } from "@/app/page";

interface OutputPanelProps {
  output: string;
  isLoading: boolean;
  mode: Mode;
}

const ThinkingDots = () => (
  <div className="flex items-center gap-2 py-2" style={{ color: "rgba(255,255,255,0.35)" }}>
    <div className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="rounded-full"
          style={{
            width: 5, height: 5,
            background: i === 0 ? "#4F9EFF" : i === 1 ? "#A78BFA" : "#34D399",
            animation: `bounce-dot 1.2s ease-in-out ${i * 0.15}s infinite`,
          }}
        />
      ))}
    </div>
    <span className="text-xs">BARS is thinking</span>
    <span
      className="inline-block"
      style={{
        width: 2, height: 12,
        background: "#4F9EFF",
        borderRadius: 1,
        animation: "blink 1s infinite",
        verticalAlign: "middle",
      }}
    />
  </div>
);

export default function OutputPanel({ output, isLoading, mode }: OutputPanelProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("output");
  const isReview = mode === "review";
  const accentColor = isReview ? "#4F9EFF" : "#A78BFA";

  // Auto-scroll during streaming
  useEffect(() => {
    if (output && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [output]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output || "").then(() => {
      toast.success("Copied to clipboard!");
    });
  };

  const isEmpty = !output && !isLoading;

  return (
    <motion.div
      layout
      className="glass-card flex flex-col flex-1 overflow-hidden"
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 flex-shrink-0"
        style={{ borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}
      >
        <div className="flex items-center gap-1">
          {["output", "raw"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-3 py-1 rounded-md text-[11px] font-medium capitalize transition-all duration-200"
              style={{
                background: activeTab === tab ? "rgba(255,255,255,0.08)" : "transparent",
                border: `0.5px solid ${activeTab === tab ? "rgba(255,255,255,0.15)" : "transparent"}`,
                color: activeTab === tab ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.3)",
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {tab === "output" ? "📝 Rendered" : "🗂 Raw"}
            </button>
          ))}
        </div>
        <button
          onClick={handleCopy}
          disabled={!output}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] transition-all duration-200"
          style={{
            background: "transparent",
            border: "0.5px solid rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.4)",
            cursor: output ? "pointer" : "not-allowed",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          📋 Copy
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <AnimatePresence mode="wait">
          {isEmpty ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full gap-3"
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              <span className="text-3xl opacity-30">⚡</span>
              <p className="text-xs text-center leading-relaxed">
                {isReview
                  ? "Paste Python code above and click Analyze Code"
                  : "Describe what to generate and click Generate Code"}
                <br />
                <span style={{ opacity: 0.6 }}>Results will stream here in real-time</span>
              </p>
            </motion.div>
          ) : isLoading && !output ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ThinkingDots />
            </motion.div>
          ) : (
            <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {isLoading && <ThinkingDots />}

              {activeTab === "output" ? (
                <div
                  className="prose prose-sm prose-invert max-w-none"
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    fontSize: 13,
                    lineHeight: 1.75,
                  }}
                >
                  <ReactMarkdown
                    components={{
                      code({ className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || "");
                        const codeStr = String(children).replace(/\n$/, "");
                        return match ? (
                          <div className="relative my-3">
                            <div
                              className="flex items-center justify-between px-3 py-1.5 rounded-t-lg"
                              style={{
                                background: "rgba(0,0,0,0.4)",
                                borderBottom: "0.5px solid rgba(255,255,255,0.1)",
                              }}
                            >
                              <span
                                className="text-[10px] uppercase tracking-widest font-semibold"
                                style={{ color: accentColor }}
                              >
                                {match[1]}
                              </span>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(codeStr);
                                  toast.success("Code copied!");
                                }}
                                className="text-[10px] px-2 py-0.5 rounded"
                                style={{
                                  color: "rgba(255,255,255,0.4)",
                                  background: "rgba(255,255,255,0.06)",
                                  border: "0.5px solid rgba(255,255,255,0.1)",
                                  cursor: "pointer",
                                  fontFamily: "DM Sans, sans-serif",
                                }}
                              >
                                Copy
                              </button>
                            </div>
                            <SyntaxHighlighter
                              style={vscDarkPlus as Record<string, React.CSSProperties>}
                              language={match[1]}
                              PreTag="div"
                              customStyle={{
                                margin: 0,
                                borderRadius: "0 0 8px 8px",
                                fontSize: 12,
                                background: "rgba(0,0,0,0.35)",
                                border: "0.5px solid rgba(255,255,255,0.08)",
                                borderTop: "none",
                              }}
                            >
                              {codeStr}
                            </SyntaxHighlighter>
                          </div>
                        ) : (
                          <code
                            className="px-1.5 py-0.5 rounded text-[12px]"
                            style={{
                              background: "rgba(79,158,255,0.1)",
                              color: "#7DD3FC",
                              fontFamily: "JetBrains Mono, monospace",
                              border: "0.5px solid rgba(79,158,255,0.2)",
                            }}
                            {...props}
                          >
                            {children}
                          </code>
                        );
                      },
                      h1: ({ children }) => (
                        <h1 className="text-base font-semibold mt-4 mb-2" style={{ color: "white" }}>
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2
                          className="text-sm font-semibold mt-3 mb-1.5 flex items-center gap-2"
                          style={{ color: accentColor }}
                        >
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-[13px] font-medium mt-2 mb-1" style={{ color: "rgba(255,255,255,0.7)" }}>
                          {children}
                        </h3>
                      ),
                      ul: ({ children }) => (
                        <ul className="space-y-1 my-2 ml-3" style={{ listStyle: "none" }}>
                          {children}
                        </ul>
                      ),
                      li: ({ children }) => (
                        <li className="flex items-start gap-2 text-[13px]">
                          <span style={{ color: accentColor, marginTop: 4, flexShrink: 0 }}>▸</span>
                          <span>{children}</span>
                        </li>
                      ),
                      strong: ({ children }) => (
                        <strong style={{ color: "white", fontWeight: 600 }}>{children}</strong>
                      ),
                      p: ({ children }) => (
                        <p className="my-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.65)" }}>
                          {children}
                        </p>
                      ),
                    }}
                  >
                    {output}
                  </ReactMarkdown>
                </div>
              ) : (
                <pre
                  className="text-[12px] leading-relaxed whitespace-pre-wrap break-words"
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  {output}
                </pre>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </motion.div>
  );
}
