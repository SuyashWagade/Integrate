import React, { useState, useRef, useEffect } from "react";
import "./TopBar.css";
import { useStore } from "../store/useStore";
import { nodeTypes } from "../constants/nodeTypes";

/**
 * TopBar - Clean top bar with Add Node dropdown and Submit button
 */
export default function TopBar({ onSubmitPipeline, isLoading }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const setNodes = useStore((state) => state.setNodes);
  const nodes = useStore((state) => state.nodes);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Node type labels for display
  const nodeLabels = {
    input: "Input",
    output: "Output",
    text: "Text",
    number: "Number",
    llm: "LLM",
    add: "Calculation",
    transform: "Transform",
    filter: "Filter",
    join: "Join",
    split: "Split",
    conditional: "Conditional",
    display: "Display",
    random: "Random",
  };

  const handleAddNode = (nodeType) => {
    const newNode = {
      id: `${nodeType}-${Date.now()}`,
      type: nodeType,
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 300 + 100,
      },
      data: {},
    };

    setNodes((currentNodes) => [...currentNodes, newNode]);
    setIsDropdownOpen(false);
  };

  return (
    <div className="top-bar">
      <div className="top-bar-content">
        <h1 className="top-bar-title">Integrate</h1>

        <div className="top-bar-actions">
          {/* Add Node Dropdown */}
          <div className="dropdown-container" ref={dropdownRef}>
            <button
              className="add-node-button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              Add Node
              <span className={`dropdown-arrow ${isDropdownOpen ? "open" : ""}`}>
                ▼
              </span>
            </button>

            {isDropdownOpen && (
              <div className="dropdown-menu">
                {Object.entries(nodeLabels).map(([type, label]) => (
                  <button
                    key={type}
                    className="dropdown-item"
                    onClick={() => handleAddNode(type)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Submit Pipeline Button */}
          <button
            className={`submit-pipeline-button ${isLoading ? "loading" : ""}`}
            onClick={onSubmitPipeline}
            disabled={isLoading || nodes.length === 0}
          >
            {isLoading ? (
              <>
                <span className="button-spinner" />
                Analyzing...
              </>
            ) : (
              "Submit Pipeline"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

