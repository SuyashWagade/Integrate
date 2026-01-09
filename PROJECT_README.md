# Integrate - Visual Pipeline Builder

A production-ready visual pipeline builder built with React Flow, Zustand, and FastAPI. Create, visualize, and analyze complex data pipelines with an intuitive drag-and-drop interface.

## ✨ Features

- **Visual Pipeline Builder**: Drag-and-drop interface for creating complex pipelines
- **14 Node Types**: Input, Output, LLM, Text, Number, Calculation, Transform, Filter, Join, Split, Conditional, Display, Random, and more
- **Smart Text Node**: Auto-detects variables (`{{variableName}}`) and creates dynamic input handles
- **DAG Validation**: Automatically checks if your pipeline is a valid Directed Acyclic Graph
- **Real-time Analysis**: Get instant feedback on pipeline structure and statistics
- **Production-Ready UI**: Beautiful, modern interface with smooth animations
- **Backend Integration**: Full-stack solution with FastAPI backend

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** and npm (for frontend)
- **Python 3.8+** and pip (for backend)

### Quick Start (Recommended)

**Start both services with one command:**
```bash
./start-all.sh
```

Then open: `http://localhost:5173`

### Manual Setup

**1. Install Backend Dependencies:**
```bash
cd backend
pip install -r requirements.txt
# Or: pip install --user -r requirements.txt
```

**2. Install Frontend Dependencies:**
```bash
cd frontend/vector-shift
npm install
```

**3. Start Services:**

**Terminal 1 - Backend:**
```bash
cd backend
python3 main.py
```
Backend runs on: `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend/vector-shift
npm run dev
```
Frontend runs on: `http://localhost:5173`

**4. Open Browser:**
Navigate to `http://localhost:5173`

### Stop Services

```bash
./stop-all.sh
```

Or press `Ctrl+C` in each terminal.

## 📊 API Endpoints

### `POST /api/pipelines/parse`

Analyzes a pipeline structure and returns statistics.

**Request Body:**
```json
{
  "nodes": [...],
  "edges": [...]
}
```

**Response:**
```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

## 🎨 Node Types

- **InputNode**: Pipeline entry point
- **OutputNode**: Pipeline exit point
- **LLMNode**: Large Language Model operations
- **TextNode**: Text input with dynamic variable detection
- **NumberNode**: Numeric value output
- **CalculationNode**: Mathematical operations
- **TransformNode**: Data transformation
- **FilterNode**: Data filtering
- **JoinNode**: Merge data streams
- **SplitNode**: Split data streams
- **ConditionalNode**: Conditional routing
- **DisplayNode**: Display output
- **RandomNode**: Random value generation

---

## 📖 Documentation

For detailed setup and troubleshooting, see:
- **[START.md](START.md)** - Complete startup guide with troubleshooting
- **[backend/README.md](backend/README.md)** - Backend API documentation

**Integrate** - Build pipelines visually, analyze instantly.

