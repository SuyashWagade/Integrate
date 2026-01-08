import React, { useCallback, useMemo, useState } from "react";
import ReactFlow, { applyNodeChanges, applyEdgeChanges } from "reactflow";
import { motion } from "framer-motion";
import "reactflow/dist/style.css";
import "./styles/nodes.css";

import { useStore } from "./store/useStore";
import { nodeTypes as importedNodeTypes } from "./constants/nodeTypes";
import TopBar from "./components/TopBar";
import AnimatedBackground from "./components/AnimatedBackground";
import PipelineAnalysisModal from "./components/PipelineAnalysisModal";

/**
 * FlowForge - Visual Pipeline Builder
 * Main App component with production-ready UI
 */
export default function App() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const setNodes = useStore((state) => state.setNodes);
  const setEdges = useStore((state) => state.setEdges);

  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Memoize nodeTypes to prevent ReactFlow warning during hot reload
  // Even though it's defined outside, HMR can cause reference changes
  const nodeTypes = useMemo(() => importedNodeTypes, []);

  // Handle node changes using React Flow's change handler
  // Use callback to access latest state
  const onNodesChange = useCallback(
    (changes) => {
      setNodes((currentNodes) => applyNodeChanges(changes, currentNodes));
    },
    [setNodes]
  );

  // Handle edge changes using React Flow's change handler
  // Use callback to access latest state
  const onEdgesChange = useCallback(
    (changes) => {
      setEdges((currentEdges) => applyEdgeChanges(changes, currentEdges));
    },
    [setEdges]
  );

  /**
   * Submit Pipeline - Collects current state and sends to backend
   * Shows results in a beautiful modal
   */
  const handleSubmitPipeline = async () => {
    if (nodes.length === 0) {
      alert("Please add at least one node to analyze the pipeline.");
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        nodes,
        edges,
      };

      const response = await fetch("/api/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setAnalysisData(data);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error submitting pipeline:", error);
      alert(`Error submitting pipeline: ${error.message}\n\nPlease ensure the backend server is running on port 3001.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <TopBar onSubmitPipeline={handleSubmitPipeline} isLoading={isLoading} />
      
      <div className="flow-container">
        {/* Animated Background */}
        <AnimatedBackground />

        {/* React Flow Canvas */}
        <motion.div
          className="react-flow-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            className="react-flow-container"
          />
        </motion.div>
      </div>

      {/* Pipeline Analysis Modal */}
      <PipelineAnalysisModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={analysisData}
      />
    </motion.div>
  );
}
