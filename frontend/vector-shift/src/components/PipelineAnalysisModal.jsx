import React from "react";
import "./PipelineAnalysisModal.css";

/**
 * PipelineAnalysisModal - Displays pipeline analysis results
 * Production-ready modal component with detailed statistics
 */
export default function PipelineAnalysisModal({ isOpen, onClose, data }) {
  if (!isOpen || !data) return null;

  const { num_nodes, num_edges, is_dag, node_types, disconnected_nodes, message } = data;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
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
          <div className={`status-badge ${is_dag ? "status-valid" : "status-invalid"}`}>
            {is_dag ? "✓ Valid Pipeline" : "⚠ Contains Cycles"}
          </div>

          {/* Main Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{num_nodes}</div>
              <div className="stat-label">Total Nodes</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{num_edges}</div>
              <div className="stat-label">Connections</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{disconnected_nodes || 0}</div>
              <div className="stat-label">Isolated Nodes</div>
            </div>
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
          <button className="btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

