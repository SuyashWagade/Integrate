# Integrate Pipeline API

FastAPI backend service for pipeline builder application.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --port 3001
```

## API Endpoints

### POST /pipelines/parse

Analyzes a pipeline graph and returns statistics.

**Request Body:**
```json
{
  "nodes": [
    {"id": "1", "type": "input"},
    {"id": "2", "type": "llm"}
  ],
  "edges": [
    {"source": "1", "target": "2"}
  ]
}
```

**Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

### GET /health

Health check endpoint.

## DAG Validation

The service uses Kahn's algorithm (topological sort) to detect cycles in the directed graph:

1. Build adjacency list and in-degree count for all nodes
2. Start with nodes that have no incoming edges
3. Process nodes and reduce in-degree of neighbors
4. If all nodes can be processed, the graph is a DAG
5. If some nodes remain unprocessed, cycles exist

## Development

Server runs on `http://localhost:3001` by default.

API documentation available at:
- Swagger UI: `http://localhost:3001/docs`
- ReDoc: `http://localhost:3001/redoc`

