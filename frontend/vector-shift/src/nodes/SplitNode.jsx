import BaseNode from "./BaseNode";

/**
 * SplitNode - Splits data into multiple outputs
 */
export default function SplitNode() {
  return (
    <BaseNode
      title="Split"
      inputs={["data"]}
      outputs={["output1", "output2"]}
    >
      <div className="node-description">
        Splits input into multiple outputs
      </div>
    </BaseNode>
  );
}

