import BaseNode from "./BaseNode";

/**
 * OutputNode - Represents the final output of the pipeline
 * Typically used as exit points in the flow
 */
export default function OutputNode() {
  return (
    <BaseNode title="Output" inputs={["data"]}>
      <div className="node-description">
        Pipeline output node
      </div>
    </BaseNode>
  );
}

