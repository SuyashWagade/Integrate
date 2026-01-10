VectorShift Frontend Technical Assignment

This project is a node-based visual editor built using React, React Flow, and Zustand as part of the VectorShift frontend technical assessment. The application allows users to interact with different custom nodes and manage their state efficiently.

🚀 Tech Stack

React (Vite)

React Flow

Zustand – State management

JavaScript

CSS

📁 Project Structure
src/
├── App.jsx
├── main.jsx
├── components/
│   └── Toolbar.jsx
├── nodes/
│   ├── BaseNode.jsx
│   ├── TextNode.jsx
│   ├── NumberNode.jsx
│   ├── CalculationNode.jsx
│   ├── RandomNode.jsx
│   ├── TransformNode.jsx
│   └── DisplayNode.jsx
├── store/
│   └── useStore.js
└── styles/

🧩 Custom Nodes

Each node extends a reusable BaseNode component:

Node Name	Description
TextNode	Accepts text input
NumberNode	Accepts numeric input
CalculationNode	Performs arithmetic operations
RandomNode	Generates random values
TransformNode	Transforms incoming data
DisplayNode	Displays final output
🗂️ State Management (Zustand)

Global state is managed using Zustand, including:

Nodes

Edges

State update handlers

Example Store Usage
const nodes = useStore((state) => state.nodes);
const setNodes = useStore((state) => state.setNodes);


⚠️ Hooks are always called using selector functions to follow React hook rules.

▶️ Running the Project
1. Install dependencies
npm install

2. Start the development server
npm run dev

3. Open in browser
http://localhost:5173

4.Fortend-Dev Run
npm run dev

5.Backend-Dev Run
npm start Backend

🧪 Debugging Tips

Ensure Zustand hooks are only used inside React components

Avoid calling useStore() without a selector

Use React DevTools for component inspection

Check console for invalid hook call warnings

📌 Features Implemented

Custom reusable node architecture

Centralized state management

React Flow canvas integration

Clean and scalable project structure

Fully extensible for future nodes

📄 Assignment Context

This project was developed as part of the VectorShift Frontend Technical Assessment.
All architectural decisions focus on clarity, scalability, and maintainability.

👤 Author

Suyash Wagade
Frontend / Full Stack Developer
12+ months of internship experience in full-stack & web development
