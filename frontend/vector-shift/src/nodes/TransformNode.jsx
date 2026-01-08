import BaseNode from "./BaseNode";

export default function TransformNode() {
  return (
    <BaseNode
      title="Uppercase"
      inputs={["text"]}
      outputs={["result"]}
    >
      <div>Transforms text to UPPERCASE</div>
    </BaseNode>
  );
}
