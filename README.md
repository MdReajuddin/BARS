# ⚡ BARS — Boosted AI-Driven Refactoring System

> **Hybrid Python Code Generator & Debugger** powered by Mistral AI running fully locally via Ollama. No API keys. No cloud. Just fast, private, local AI for your Python code.

![BARS Banner](https://img.shields.io/badge/BARS-Boosted%20AI%20Refactoring%20System-4F9EFF?style=for-the-badge&logo=lightning&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Mistral-34D399?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-A78BFA?style=for-the-badge)

---

## 📸 Preview
<img width="3420" height="2146" alt="image" src="https://github.com/user-attachments/assets/bca3c6cb-cce4-41d2-9f12-4ca7f87a7eef" />
<img width="3420" height="2146" alt="image" src="https://github.com/user-attachments/assets/72917e42-1152-4cb9-8684-6acb0f3f2395" />
<img width="3420" height="2146" alt="image" src="https://github.com/user-attachments/assets/bf4cdfe5-062b-482e-a51f-33a68db4645e" />



---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Code Review Mode** | Paste Python code and get an AI review covering bugs, performance, security, readability, and best practices |
| ⚡ **Code Generate Mode** | Describe what you want in plain English and get complete, production-ready Python code |
| 🌊 **Real-time Streaming** | Responses stream token-by-token via Server-Sent Events — no waiting for the full response |
| 🎨 **Glassmorphism UI** | Premium dark UI with frosted glass panels, fluid animations, and animated mode toggle |
| 🖥 **Monaco Editor** | The same editor as VS Code, with Python syntax highlighting, line numbers, and autocomplete |
| 📊 **Code Quality Metrics** | Live animated metrics for performance, security, readability, and best practices |
| 📝 **Markdown Output** | AI responses render as formatted markdown with syntax-highlighted code blocks |
| 🕘 **Session History** | All your sessions are saved in the sidebar — click any to restore it |
| ⌨️ **Keyboard Shortcuts** | Run with ⌘↵, toggle mode with ⌘T, clear with ⌘K |
| 🔒 **100% Local** | Runs on your Mac via Ollama — no data leaves your machine, no API keys needed |

---

## 🗂 Project Structure

```
BARS/
├── README.md
├── setup.sh                        ← One-time install script
├── run.sh                          ← Start all services
│
├── backend/                        ← Node.js + Express API
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── index.ts                ← Express server + Ollama SSE streaming
│
└── frontend/                       ← Next.js 14 App
    ├── package.json
    ├── tsconfig.json
    ├── next.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── app/
        │   ├── layout.tsx           ← Root layout + Toaster
        │   └── page.tsx             ← Main state orchestration
        ├── components/
        │   ├── Navbar.tsx           ← Animated mode toggle + Ollama status
        │   ├── Sidebar.tsx          ← Session history
        │   ├── EditorPanel.tsx      ← Monaco Editor input panel
        │   ├── OutputPanel.tsx      ← Streaming markdown output
        │   └── RightPanel.tsx       ← Metrics + shortcuts
        └── styles/
            └── globals.css          ← Glassmorphism + animations
```

---

## 🚀 Quick Start

### Prerequisites

- macOS (Apple Silicon or Intel)
- Terminal (zsh)
- Internet connection for the initial setup only

### Step 1 — Clone the repo

```zsh
git clone https://github.com/YOUR_USERNAME/BARS.git
cd BARS
```

### Step 2 — Run setup (one time only)

```zsh
chmod +x setup.sh run.sh
zsh setup.sh
```

This automatically installs:
- ✅ Homebrew (if not present)
- ✅ Node.js (if not present)
- ✅ Ollama (if not present)
- ✅ Mistral AI model (~4 GB download)
- ✅ All npm packages for backend and frontend

### Step 3 — Start the app

```zsh
zsh run.sh
```

Then open **http://localhost:3000** in your browser.

---

## 🛠 Manual Setup (Alternative)

If you prefer to run each service separately, open **three terminal tabs**:

**Tab 1 — Ollama AI server:**
```zsh
ollama serve
```

**Tab 2 — BARS backend:**
```zsh
cd BARS/backend
npm install
npm run dev
```

**Tab 3 — BARS frontend:**
```zsh
cd BARS/frontend
npm install
npm run dev
```

Open **http://localhost:3000**

---

## 🎮 How to Use

### 🔍 Code Review Mode

1. The toggle defaults to **Review** mode
2. Paste any Python code into the Monaco editor
3. Press **⌘ + Enter** or click **Analyze Code**
4. BARS streams a full review covering:
   - 🐛 Bugs and errors
   - ⚡ Performance improvements
   - 🔒 Security issues
   - 👁 Readability and style
   - ✅ Best practices
   - 🔧 A fully corrected version of your code

### ⚡ Code Generate Mode

1. Click the toggle to switch to **Generate** mode
2. Describe what you want in plain English, for example:
   > *"A Python class that reads a CSV file, validates each row against a schema, and exports clean data to JSON with error logging"*
3. Press **⌘ + Enter** or click **Generate Code**
4. BARS generates complete, production-ready Python with type hints, docstrings, and usage examples

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `⌘ + Enter` | Run analysis or generate code |
| `⌘ + T` | Toggle between Review and Generate mode |
| `⌘ + K` | Clear the editor and output |

---

## 🔧 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | TailwindCSS |
| **Animations** | Framer Motion |
| **Code Editor** | Monaco Editor (`@monaco-editor/react`) |
| **Markdown Rendering** | react-markdown + react-syntax-highlighter |
| **Notifications** | Sonner |
| **Backend** | Node.js + Express + TypeScript |
| **AI Model** | Mistral (via Ollama) |
| **Streaming** | Server-Sent Events (SSE) |
| **AI Runtime** | Ollama (local, offline-capable) |

---

## ⚙️ Configuration

### Changing the AI model

Edit `backend/src/index.ts`:

```typescript
const MODEL = "mistral"; // Change this line
```

Then pull your chosen model:

```zsh
ollama pull codellama      # Specialized for code
ollama pull llama3         # General purpose, very capable
ollama pull deepseek-coder # Excellent for Python specifically
ollama pull phi3           # Fast and lightweight
```

### Changing ports

| Service | Default Port | Where to change |
|---|---|---|
| Frontend | `3000` | `frontend/package.json` → `"dev": "next dev -p YOUR_PORT"` |
| Backend | `3001` | `backend/src/index.ts` → `const PORT = YOUR_PORT` |
| Ollama | `11434` | `backend/src/index.ts` → `const OLLAMA_URL` |

If you change the backend port, also update the fetch URLs in `frontend/src/app/page.tsx`.

---

## 🐛 Troubleshooting

**"Ollama · mistral · Offline" in the navbar**
```zsh
ollama serve
# In a separate tab, verify it works:
curl http://localhost:11434/api/tags
```

**`npm error ENOENT: package.json not found`**
```zsh
# Make sure you're in the right directory
ls ~/BARS/frontend/package.json   # Should exist
cd ~/BARS/frontend && npm install
```

**Port already in use**
```zsh
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

**Mistral model not found**
```zsh
ollama pull mistral
ollama list   # Verify it appears
```

**Monaco Editor blank or not loading**
```zsh
cd ~/BARS/frontend
npm install @monaco-editor/react
npm run dev
```

**Slow responses**
Mistral on CPU can be slow. Switch to a lighter model:
```zsh
ollama pull phi3
# Then edit backend/src/index.ts: const MODEL = "phi3";
```

---

## 🔌 API Reference

### `POST /api/ai`

Streams an AI response as Server-Sent Events.

**Request body:**
```json
{
  "mode": "review",
  "input": "def calculate(data):\n    ..."
}
```

**SSE stream events:**
```
data: {"token": "##"}
data: {"token": " Performance\n"}
data: {"token": "Use list comprehension..."}
data: {"done": true}
```

### `GET /api/health`

Returns Ollama connection status.

**Response:**
```json
{
  "status": "ok",
  "ollamaOnline": true,
  "models": [{ "name": "mistral" }]
}
```

---

## 🗺 Roadmap

- [ ] Support for JavaScript / TypeScript review
- [ ] File upload (drag and drop `.py` files)
- [ ] Export session as PDF or Markdown
- [ ] Multiple model selector in the UI
- [ ] Dark / light theme toggle
- [ ] Persistent history using localStorage
- [ ] Split-pane diff view (original vs fixed code)
- [ ] One-click copy for individual code blocks

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2026 BARS Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🙏 Acknowledgements

- [Ollama](https://ollama.ai) — for making local LLMs dead simple
- [Mistral AI](https://mistral.ai) — for the open-weight model
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) — the VS Code editor for the web
- [Framer Motion](https://www.framer.com/motion/) — for the fluid animations
- [shadcn/ui](https://ui.shadcn.com) — design system inspiration

---

<div align="center">
  <strong>Built with ⚡ by the BARS team</strong><br/>
  <sub>Fully local. Fully private. Fully yours.</sub>
</div>
