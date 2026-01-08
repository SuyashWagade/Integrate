import BaseNode from "./BaseNode";

/**
 * InputNode - Represents an input to the pipeline
 * Typically used as entry points in the flow
 */
export default function InputNode() {
  return (
    <BaseNode title="Input" outputs={["data"]}>
      <div className="node-description">
        Pipeline input node
      </div>
    </BaseNode>
  );
}

