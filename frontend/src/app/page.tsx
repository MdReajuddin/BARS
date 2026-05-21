"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import EditorPanel from "@/components/EditorPanel";
import OutputPanel from "@/components/OutputPanel";
import RightPanel from "@/components/RightPanel";

export type Mode = "review" | "generate";

export interface HistoryItem {
  id: string;
  mode: Mode;
  input: string;
  output: string;
  timestamp: Date;
}

export interface Metrics {
  performance: number;
  security: number;
  readability: number;
  bestPractices: number;
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("review");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [ollamaOnline, setOllamaOnline] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<Metrics>({
    performance: 0,
    security: 0,
    readability: 0,
    bestPractices: 0,
  });

  // Check Ollama health on mount and every 10 seconds
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/health");
        const data = await res.json();
        setOllamaOnline(data.ollamaOnline);
      } catch {
        setOllamaOnline(false);
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "t") {
        e.preventDefault();
        setMode((m) => (m === "review" ? "generate" : "review"));
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setInput("");
        setOutput("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const handleRun = async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    setOutput("");

    // Fake metrics update after run
    setMetrics({
      performance: Math.floor(Math.random() * 40) + 50,
      security: Math.floor(Math.random() * 20) + 75,
      readability: Math.floor(Math.random() * 50) + 40,
      bestPractices: Math.floor(Math.random() * 60) + 35,
    });

    let fullOutput = "";

    try {
      const response = await fetch("http://localhost:3001/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, input }),
      });

      if (!response.body) throw new Error("No response body");

      // Read the SSE stream
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter((l) => l.startsWith("data:"));

        for (const line of lines) {
          const jsonStr = line.replace("data: ", "").trim();
          try {
            const data = JSON.parse(jsonStr);
            if (data.token) {
              fullOutput += data.token;
              setOutput(fullOutput);
            }
            if (data.error) {
              setOutput(`❌ Error: ${data.error}`);
            }
          } catch {
            // skip
          }
        }
      }

      // Save to history
      const item: HistoryItem = {
        id: Date.now().toString(),
        mode,
        input: input.slice(0, 50),
        output: fullOutput,
        timestamp: new Date(),
      };
      setHistory((prev) => [item, ...prev.slice(0, 9)]);
      setActiveHistoryId(item.id);
    } catch (err) {
      setOutput(
        `❌ Could not connect to BARS backend.\n\nMake sure:\n1. The backend is running: cd backend && npm run dev\n2. Ollama is running: ollama serve\n3. Mistral is installed: ollama pull mistral\n\nError: ${err instanceof Error ? err.message : "Unknown"}`
      );
    }

    setIsLoading(false);
  };

  const loadHistory = (item: HistoryItem) => {
    setActiveHistoryId(item.id);
    setInput(item.input);
    setOutput(item.output);
    setMode(item.mode);
  };

  return (
    <div className="relative h-screen flex flex-col overflow-hidden bg-deep">
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 20%, rgba(79,158,255,0.10) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 80% 80%, rgba(167,139,250,0.08) 0%, transparent 60%), radial-gradient(ellipse 40% 60% at 60% 10%, rgba(52,211,153,0.06) 0%, transparent 50%)",
        }}
      />

      {/* UI layers */}
      <div className="relative z-10 flex flex-col h-full">
        <Navbar
          mode={mode}
          onModeChange={setMode}
          ollamaOnline={ollamaOnline}
        />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar
            history={history}
            activeId={activeHistoryId}
            onSelect={loadHistory}
          />
          <main className="flex flex-1 gap-3 p-3 overflow-hidden">
            <div className="flex flex-col flex-1 gap-3 overflow-hidden">
              <EditorPanel
                mode={mode}
                input={input}
                onInputChange={setInput}
                onRun={handleRun}
                isLoading={isLoading}
              />
              <OutputPanel output={output} isLoading={isLoading} mode={mode} />
            </div>
            <RightPanel metrics={metrics} />
          </main>
        </div>
      </div>
    </div>
  );
}
