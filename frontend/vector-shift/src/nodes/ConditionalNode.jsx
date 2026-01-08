import BaseNode from "./BaseNode";

/**
 * ConditionalNode - Routes data based on condition
 */
export default function ConditionalNode() {
  return (
    <BaseNode
      title="Conditional"
      inputs={["data", "condition"]}
      outputs={["true", "false"]}
    >
      <div className="node-description">
        Routes based on condition result
      </div>
    </BaseNode>
  );
}

