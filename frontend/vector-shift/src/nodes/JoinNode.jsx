import BaseNode from "./BaseNode";

/**
 * JoinNode - Joins two data streams
 */
export default function JoinNode() {
  return (
    <BaseNode
      title="Join"
      inputs={["left", "right"]}
      outputs={["merged"]}
    >
      <div className="node-description">
        Merges two data streams
      </div>
    </BaseNode>
  );
}

