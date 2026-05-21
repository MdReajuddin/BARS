import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

// Allow requests from the Next.js frontend
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// The Ollama local API URL
const OLLAMA_URL = "http://localhost:11434/api/generate";
const MODEL = "mistral";

// --- Helper: Build the AI prompt based on mode ---
function buildPrompt(mode: "review" | "generate", input: string): string {
  if (mode === "review") {
    return `You are an expert Python code reviewer. Analyze the following Python code and provide:
1. BUGS: List any bugs or errors found
2. PERFORMANCE: Suggest performance improvements
3. READABILITY: Comment on code style and readability
4. SECURITY: Note any security issues
5. BEST PRACTICES: List violations of Python best practices
6. FIXED CODE: Provide the improved version of the code
7. EXPLANATION: Briefly explain all changes made

Keep your response structured with clear section headers. Be concise and actionable.

CODE TO REVIEW:
\`\`\`python
${input}
\`\`\``;
  }

  return `You are an expert Python developer. Generate complete, production-ready Python code based on this description:

"${input}"

Include:
1. GENERATED CODE: Full, working Python code with type hints
2. EXPLANATION: What the code does and how it works
3. DEPENDENCIES: List any pip packages needed (if any)
4. USAGE EXAMPLE: Show a simple usage example
5. FOLDER STRUCTURE: If multiple files are needed, show the structure

Write clean, well-commented, PEP 8 compliant code.`;
}

// --- Main AI endpoint: streams tokens back to the frontend ---
app.post("/api/ai", async (req: Request, res: Response) => {
  const { mode, input } = req.body as { mode: "review" | "generate"; input: string };

  if (!input || input.trim() === "") {
    res.status(400).json({ error: "No input provided." });
    return;
  }

  const prompt = buildPrompt(mode, input);

  // Set headers for Server-Sent Events (SSE) streaming
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  try {
    // Call the local Ollama API
    const ollamaResponse = await fetch(OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        prompt: prompt,
        stream: true, // Enable streaming
      }),
    });

    if (!ollamaResponse.ok) {
      const errText = await ollamaResponse.text();
      res.write(`data: ${JSON.stringify({ error: `Ollama error: ${errText}` })}\n\n`);
      res.end();
      return;
    }

    if (!ollamaResponse.body) {
      res.write(`data: ${JSON.stringify({ error: "No response body from Ollama." })}\n\n`);
      res.end();
      return;
    }

    // Stream each chunk from Ollama to the frontend
    const reader = ollamaResponse.body as unknown as AsyncIterable<Uint8Array>;
    const decoder = new TextDecoder();

    for await (const chunk of reader) {
      const text = decoder.decode(chunk);
      const lines = text.split("\n").filter((l) => l.trim());

      for (const line of lines) {
        try {
          const parsed = JSON.parse(line);
          if (parsed.response) {
            // Send each token as an SSE event
            res.write(`data: ${JSON.stringify({ token: parsed.response })}\n\n`);
          }
          if (parsed.done) {
            res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
          }
        } catch {
          // Skip non-JSON lines
        }
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.write(
      `data: ${JSON.stringify({
        error: `Failed to connect to Ollama. Make sure it is running: ${message}`,
      })}\n\n`
    );
  }

  res.end();
});

// --- Health check endpoint ---
app.get("/api/health", async (_req: Request, res: Response) => {
  try {
    const response = await fetch("http://localhost:11434/api/tags");
    if (response.ok) {
      const data = (await response.json()) as { models: { name: string }[] };
      res.json({ status: "ok", ollamaOnline: true, models: data.models });
    } else {
      res.json({ status: "ok", ollamaOnline: false, models: [] });
    }
  } catch {
    res.json({ status: "ok", ollamaOnline: false, models: [] });
  }
});

app.listen(PORT, () => {
  console.log(`✅ BARS Backend running at http://localhost:${PORT}`);
  console.log(`   Ollama endpoint: ${OLLAMA_URL}`);
  console.log(`   Model: ${MODEL}`);
});
