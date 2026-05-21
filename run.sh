#!/bin/zsh
# ====================================================
# BARS - Run Script
# Starts Ollama, Backend, and Frontend in parallel
# ====================================================

echo ""
echo "⚡ Starting BARS — Boosted AI-Driven Refactoring System"
echo "========================================================="

# Kill previous instances on these ports
echo "🧹 Cleaning up old processes..."
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null

# Start Ollama in background
echo "🤖 Starting Ollama server..."
ollama serve &>/dev/null &
OLLAMA_PID=$!
sleep 2

# Start Backend in background
echo "⚙️  Starting BARS backend on :3001..."
cd backend && npm run dev &>/dev/null &
BACKEND_PID=$!
cd ..
sleep 1

# Start Frontend
echo "🎨 Starting BARS frontend on :3000..."
echo ""
echo "========================================================="
echo "🌐 App will open at: http://localhost:3000"
echo "⚙️  Backend API at:  http://localhost:3001"
echo "🤖 Ollama at:        http://localhost:11434"
echo ""
echo "Press Ctrl+C to stop all services."
echo "========================================================="
echo ""

cd frontend && npm run dev

# Cleanup on exit
trap "kill $OLLAMA_PID $BACKEND_PID 2>/dev/null; echo 'BARS stopped.'" EXIT
