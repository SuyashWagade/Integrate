import { create } from "zustand";

export const useFlowStore = create((set) => ({
  nodes: [

    {
      id: "1",
      type:"input",
      position:{x:200, y:100},
      data:{label:"Test Node"},

    },
  ],
    
  edges: [],

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  addEdge: (edge) =>
    set((state) => ({
      edges: [...state.edges, edge],
    })),
}));



