import BaseNode from "./BaseNode";

export default function CalculationNode() {
  return (
    <BaseNode
      title="Add"
      inputs={["a", "b"]}
      outputs={["result"]}
    >
      <div>Result = A + B</div>
    </BaseNode>
  );
}
