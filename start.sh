#!/bin/bash

# FlowForge - Startup Script
# Starts both backend and frontend servers

echo "🚀 Starting FlowForge..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Start backend in background
echo "📦 Starting backend server on port 3001..."
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 2

# Start frontend
echo "🎨 Starting frontend dev server on port 5173..."
cd frontend/vector-shift
npm run dev &
FRONTEND_PID=$!
cd ../..

echo ""
echo "✅ FlowForge is running!"
echo "   Backend:  http://localhost:3001"
echo "   Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait

