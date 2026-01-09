#!/bin/bash

# Stop all Integrate services

echo "🛑 Stopping Integrate Pipeline Builder services..."

# Stop backend
echo "Stopping backend..."
pkill -f "python.*main.py" && echo "✅ Backend stopped" || echo "⚠️  Backend not running"

# Stop frontend
echo "Stopping frontend..."
pkill -f "vite" && echo "✅ Frontend stopped" || echo "⚠️  Frontend not running"

# Alternative: Stop by port (if pkill doesn't work)
if lsof -ti:3001 > /dev/null 2>&1; then
    echo "Stopping process on port 3001..."
    lsof -ti:3001 | xargs kill -9 2>/dev/null
fi

if lsof -ti:5173 > /dev/null 2>&1; then
    echo "Stopping process on port 5173..."
    lsof -ti:5173 | xargs kill -9 2>/dev/null
fi

echo ""
echo "✅ All services stopped"

