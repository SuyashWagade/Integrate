import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
        <h1 className="top-bar-title">VectorShift Pipeline Builder</h1>

        <div className="top-bar-actions">
          {/* Add Node Dropdown */}
          <div className="dropdown-container" ref={dropdownRef}>
            <motion.button
              className="add-node-button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Add Node
              <motion.span
                className="dropdown-arrow"
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </motion.button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {Object.entries(nodeLabels).map(([type, label]) => (
                    <motion.button
                      key={type}
                      className="dropdown-item"
                      onClick={() => handleAddNode(type)}
                      whileHover={{ x: 4, backgroundColor: "#f7fafc" }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {label}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Pipeline Button */}
          <motion.button
            className="submit-pipeline-button"
            onClick={onSubmitPipeline}
            disabled={isLoading || nodes.length === 0}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={{
              boxShadow: isLoading
                ? "0 0 20px rgba(102, 126, 234, 0.5)"
                : "0 4px 12px rgba(102, 126, 234, 0.3)",
            }}
          >
            {isLoading ? (
              <>
                <motion.span
                  className="button-spinner"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Analyzing...
              </>
            ) : (
              "Submit Pipeline"
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

