#!/bin/bash

# Start FastAPI backend server

echo "🚀 Starting Integrate Pipeline API..."

# Check if Python is available
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if dependencies are installed
if ! python3 -c "import fastapi" 2>/dev/null; then
    echo "📦 Installing dependencies..."
    python3 -m pip install --user -r requirements.txt
fi

# Start the server
echo "🌟 Server starting on http://localhost:3001"
python3 main.py

