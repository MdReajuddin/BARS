#!/bin/zsh
# ====================================================
# BARS - Boosted AI-Driven Refactoring System
# macOS Complete Setup Script
# Run this once to install everything
# ====================================================

echo ""
echo "⚡ BARS Setup — Boosted AI-Driven Refactoring System"
echo "======================================================"
echo ""

# --- 1. Homebrew ---
echo "📦 Step 1: Checking Homebrew..."
if ! command -v brew &>/dev/null; then
  echo "   Installing Homebrew..."
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
else
  echo "   ✅ Homebrew already installed"
fi

# --- 2. Node.js ---
echo ""
echo "📦 Step 2: Checking Node.js..."
if ! command -v node &>/dev/null; then
  echo "   Installing Node.js via Homebrew..."
  brew install node
else
  echo "   ✅ Node.js already installed ($(node -v))"
fi

# --- 3. Ollama ---
echo ""
echo "🤖 Step 3: Checking Ollama..."
if ! command -v ollama &>/dev/null; then
  echo "   Installing Ollama..."
  brew install ollama
else
  echo "   ✅ Ollama already installed"
fi

# --- 4. Pull Mistral model ---
echo ""
echo "🧠 Step 4: Pulling Mistral model (this may take a few minutes)..."
ollama pull mistral
echo "   ✅ Mistral model ready"

# --- 5. Backend dependencies ---
echo ""
echo "⚙️  Step 5: Installing backend dependencies..."
cd backend
npm install
cd ..
echo "   ✅ Backend dependencies installed"

# --- 6. Frontend dependencies ---
echo ""
echo "🎨 Step 6: Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo "   ✅ Frontend dependencies installed"

echo ""
echo "======================================================"
echo "✅ Setup complete! Now run: zsh run.sh"
echo "======================================================"
echo ""
