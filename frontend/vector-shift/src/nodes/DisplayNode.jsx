import BaseNode from "./BaseNode";

export default function DisplayNode() {
  return (
    <BaseNode title="Display" inputs={["input"]}>
      <div>Displays incoming value</div>
    </BaseNode>
  );
}
