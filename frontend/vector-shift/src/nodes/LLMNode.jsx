import { useState } from "react";
import BaseNode from "./BaseNode";

/**
 * LLMNode - Represents an LLM operation node
 * Accepts input data and outputs processed result
 */
export default function LLMNode() {
  const [model, setModel] = useState("gpt-4");

  return (
    <BaseNode
      title="LLM"
      inputs={["prompt", "context"]}
      outputs={["response"]}
    >
      <div className="node-input-group">
        <label>Model:</label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="node-select"
        >
          <option value="gpt-4">GPT-4</option>
          <option value="gpt-3.5">GPT-3.5</option>
          <option value="claude">Claude</option>
        </select>
      </div>
    </BaseNode>
  );
}

