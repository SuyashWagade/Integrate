import { useState } from "react";
import BaseNode from "./BaseNode";

/**
 * NumberNode - Outputs a numeric value
 */
export default function NumberNode() {
  const [value, setValue] = useState(0);

  return (
    <BaseNode title="Number" outputs={["value"]}>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="node-input"
      />
    </BaseNode>
  );
}
