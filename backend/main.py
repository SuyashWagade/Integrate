"""
FastAPI backend for pipeline builder application.

Simple service that validates pipeline graphs and checks for DAG structure.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI(title="Integrate Pipeline API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request/Response models
class Edge(BaseModel):
    """Edge model representing a directed connection."""
    source: str
    target: str


class PipelineRequest(BaseModel):
    """Request payload for pipeline parsing."""
    nodes: List[Dict[str, Any]]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    """Response payload with pipeline analysis."""
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[Dict[str, Any]], edges: List[Edge]) -> bool:
    """
    Check if a directed graph is a Directed Acyclic Graph (DAG).
    
    Uses Kahn's algorithm (topological sort) for cycle detection.
    A graph is a DAG if we can process all nodes in topological order.
    
    Args:
        nodes: List of node objects with 'id' field
        edges: List of edge objects with 'source' and 'target' fields
        
    Returns:
        True if graph is a DAG, False if cycles exist
    """
    if len(edges) == 0:
        # No edges means it's a DAG (just isolated nodes)
        return True
    
    # Extract all node IDs
    node_ids = {node.get("id") for node in nodes if node.get("id")}
    
    # Build adjacency list and in-degree count
    # adjacency_list: maps node_id -> list of neighbor node_ids
    # in_degree: maps node_id -> number of incoming edges
    adjacency_list = {node_id: [] for node_id in node_ids}
    in_degree = {node_id: 0 for node_id in node_ids}
    
    # Build graph from edges
    for edge in edges:
        source = edge.source
        target = edge.target
        
        # Only process edges where both source and target exist in nodes
        if source in node_ids and target in node_ids:
            adjacency_list[source].append(target)
            in_degree[target] += 1
    
    # Kahn's algorithm: Start with nodes that have no incoming edges
    queue = [node_id for node_id in node_ids if in_degree[node_id] == 0]
    processed_count = 0
    
    # Process nodes in topological order
    while queue:
        current_node = queue.pop(0)
        processed_count += 1
        
        # For each neighbor, reduce its in-degree
        # If in-degree becomes 0, add to queue
        for neighbor in adjacency_list[current_node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we processed all nodes, the graph is a DAG
    # If cycles exist, some nodes will never have in-degree 0
    return processed_count == len(node_ids)


@app.post("/pipelines/parse", response_model=PipelineResponse)
def parse_pipeline(request: PipelineRequest) -> PipelineResponse:
    """
    Parse and analyze a pipeline graph.
    
    Validates the graph structure and determines if it's a DAG.
    
    Args:
        request: PipelineRequest containing nodes and edges
        
    Returns:
        PipelineResponse with node count, edge count, and DAG status
    """
    nodes = request.nodes
    edges = request.edges
    
    # Calculate basic statistics
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Check if graph is a DAG
    is_dag_result = is_dag(nodes, edges)
    
    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=is_dag_result
    )


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "ok", "service": "Integrate Pipeline API"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3001)

