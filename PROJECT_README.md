# FlowForge - Visual Pipeline Builder

A production-ready visual pipeline builder built with React Flow, Zustand, and Express. Create, visualize, and analyze complex data pipelines with an intuitive drag-and-drop interface.

![FlowForge](https://img.shields.io/badge/FlowForge-Pipeline%20Builder-667eea?style=for-the-badge)

## ✨ Features

- **Visual Pipeline Builder**: Drag-and-drop interface for creating complex pipelines
- **14 Node Types**: Input, Output, LLM, Text, Number, Calculation, Transform, Filter, Join, Split, Conditional, Display, Random, and more
- **Smart Text Node**: Auto-detects variables (`{{variableName}}`) and creates dynamic input handles
- **DAG Validation**: Automatically checks if your pipeline is a valid Directed Acyclic Graph
- **Real-time Analysis**: Get instant feedback on pipeline structure and statistics
- **Production-Ready UI**: Beautiful, modern interface with smooth animations
- **Backend Integration**: Full-stack solution with Express API

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd frontend/vector-shift
   npm install
   ```

### Running the Application

1. **Start the backend server** (in one terminal):
   ```bash
   cd backend
   npm start
   ```
   Backend will run on `http://localhost:3001`

2. **Start the frontend dev server** (in another terminal):
   ```bash
   cd frontend/vector-shift
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

3. **Open your browser:**
   Navigate to `http://localhost:5173`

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
  "is_dag": true,
  "node_types": {...},
  "disconnected_nodes": 0,
  "message": "Pipeline is valid (DAG structure)"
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

**FlowForge** - Build pipelines visually, analyze instantly.

