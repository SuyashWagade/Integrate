import { create } from "zustand";

/**
 * Zustand store for managing React Flow state
 * Separates concerns: nodes and edges are managed independently
 * Supports both direct values and functional updates
 */
export const useStore = create((set) => ({
  nodes: [],
  edges: [],
  setNodes: (nodesOrUpdater) =>
    set((state) => ({
      nodes:
        typeof nodesOrUpdater === "function"
          ? nodesOrUpdater(state.nodes)
          : nodesOrUpdater,
    })),
  setEdges: (edgesOrUpdater) =>
    set((state) => ({
      edges:
        typeof edgesOrUpdater === "function"
          ? edgesOrUpdater(state.edges)
          : edgesOrUpdater,
    })),
}));
