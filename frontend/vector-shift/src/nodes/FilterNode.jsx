import { useState } from "react";
import BaseNode from "./BaseNode";

/**
 * FilterNode - Filters data based on a condition
 */
export default function FilterNode() {
  const [condition, setCondition] = useState("");

  return (
    <BaseNode
      title="Filter"
      inputs={["data"]}
      outputs={["filtered"]}
    >
      <div className="node-input-group">
        <label>Condition:</label>
        <input
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Enter filter condition"
          className="node-input"
        />
      </div>
    </BaseNode>
  );
}

