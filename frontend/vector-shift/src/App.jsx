import React from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";
import { useFlowStore } from "./store/FlowStore";

export default function App() {
  const { nodes, edges, setNodes, setEdges } = useFlowStore();

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={setNodes}
        onEdgesChange={setEdges}
        fitView
      />
    </div>
  );
}
