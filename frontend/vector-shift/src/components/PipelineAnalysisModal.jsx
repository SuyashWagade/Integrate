import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./PipelineAnalysisModal.css";

/**
 * PipelineAnalysisModal - Displays pipeline analysis results
 * Production-ready modal component with detailed statistics
 */
export default function PipelineAnalysisModal({ isOpen, onClose, data }) {
  if (!data) return null;

  const { num_nodes, num_edges, is_dag, node_types, disconnected_nodes, message } = data;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, type: "spring", damping: 25 }}
          >
        <div className="modal-header">
          <h2 className="modal-title">
            <span className="modal-icon">📊</span>
            Pipeline Analysis Results
          </h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          {/* Status Badge */}
          <motion.div
            className={`status-badge ${is_dag ? "status-valid" : "status-invalid"}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
          >
            {is_dag ? "✓ Valid Pipeline" : "⚠ Contains Cycles"}
          </motion.div>

          {/* Main Statistics */}
          <div className="stats-grid">
            {[
              { value: num_nodes, label: "Total Nodes" },
              { value: num_edges, label: "Connections" },
              { value: disconnected_nodes || 0, label: "Isolated Nodes" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
              >
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Node Types Breakdown */}
          {node_types && Object.keys(node_types).length > 0 && (
            <div className="node-types-section">
              <h3 className="section-title">Node Types</h3>
              <div className="node-types-grid">
                {Object.entries(node_types).map(([type, count]) => (
                  <div key={type} className="node-type-item">
                    <span className="node-type-name">{type}</span>
                    <span className="node-type-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Message */}
          {message && (
            <div className={`message-box ${is_dag ? "message-success" : "message-warning"}`}>
              {message}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <motion.button
            className="btn-primary"
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Close
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}

