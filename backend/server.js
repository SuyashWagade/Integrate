import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

/**
 * Check if a graph is a Directed Acyclic Graph (DAG)
 * Uses topological sort algorithm
 */
function isDAG(nodes, edges) {
  if (edges.length === 0) {
    // No edges means it's a DAG (just isolated nodes)
    return true;
  }

  // Build adjacency list and in-degree count
  const adjacencyList = new Map();
  const inDegree = new Map();
  const nodeIds = new Set(nodes.map((node) => node.id));

  // Initialize in-degree for all nodes
  nodeIds.forEach((id) => {
    adjacencyList.set(id, []);
    inDegree.set(id, 0);
  });

  // Build graph from edges
  edges.forEach((edge) => {
    const source = edge.source;
    const target = edge.target;

    if (nodeIds.has(source) && nodeIds.has(target)) {
      adjacencyList.get(source).push(target);
      inDegree.set(target, (inDegree.get(target) || 0) + 1);
    }
  });

  // Find all nodes with in-degree 0
  const queue = [];
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) {
      queue.push(nodeId);
    }
  });

  let processedCount = 0;

  // Process nodes with no incoming edges
  while (queue.length > 0) {
    const nodeId = queue.shift();
    processedCount++;

    // Reduce in-degree of neighbors
    adjacencyList.get(nodeId).forEach((neighbor) => {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    });
  }

  // If we processed all nodes, it's a DAG
  // If there are cycles, some nodes will have in-degree > 0
  return processedCount === nodeIds.size;
}

/**
 * POST /pipelines/parse
 * Analyzes a pipeline structure and returns statistics
 */
app.post("/pipelines/parse", (req, res) => {
  try {
    const { nodes, edges } = req.body;

    // Validate input
    if (!Array.isArray(nodes) || !Array.isArray(edges)) {
      return res.status(400).json({
        error: "Invalid request body. Expected 'nodes' and 'edges' arrays.",
      });
    }

    // Calculate statistics
    const num_nodes = nodes.length;
    const num_edges = edges.length;
    const is_dag = isDAG(nodes, edges);

    // Additional analysis
    const nodeTypes = {};
    nodes.forEach((node) => {
      const type = node.type || "unknown";
      nodeTypes[type] = (nodeTypes[type] || 0) + 1;
    });

    // Check for disconnected nodes
    const connectedNodeIds = new Set();
    edges.forEach((edge) => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });
    const disconnectedNodes = nodes.filter(
      (node) => !connectedNodeIds.has(node.id)
    ).length;

    res.json({
      num_nodes,
      num_edges,
      is_dag,
      node_types: nodeTypes,
      disconnected_nodes: disconnectedNodes,
      message: is_dag
        ? "Pipeline is valid (DAG structure)"
        : "Pipeline contains cycles - may cause infinite loops",
    });
  } catch (error) {
    console.error("Error parsing pipeline:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "FlowForge API" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 FlowForge API Server running on http://localhost:${PORT}`);
  console.log(`📊 Pipeline analysis endpoint: POST http://localhost:${PORT}/pipelines/parse`);
});

