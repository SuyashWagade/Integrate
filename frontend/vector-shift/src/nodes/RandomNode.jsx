import BaseNode from "./BaseNode";

export default function RandomNode() {
  return (
    <BaseNode title="Random" outputs={["number"]}>
      <div>Generates random number</div>
    </BaseNode>
  );
}
