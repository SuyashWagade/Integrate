import TextNode from "../nodes/TextNode";
import NumberNode from "../nodes/NumberNode";
import CalculationNode from "../nodes/CalculationNode";
import RandomNode from "../nodes/RandomNode";
import TransformNode from "../nodes/TransformNode";
import DisplayNode from "../nodes/DisplayNode";
import InputNode from "../nodes/InputNode";
import OutputNode from "../nodes/OutputNode";
import LLMNode from "../nodes/LLMNode";
import FilterNode from "../nodes/FilterNode";
import JoinNode from "../nodes/JoinNode";
import SplitNode from "../nodes/SplitNode";
import ConditionalNode from "../nodes/ConditionalNode";

// Define nodeTypes as a constant outside the component
// Note: This is memoized in App.jsx to prevent ReactFlow warnings during HMR
export const nodeTypes = Object.freeze({
  text: TextNode,
  number: NumberNode,
  add: CalculationNode,
  random: RandomNode,
  transform: TransformNode,
  display: DisplayNode,
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  filter: FilterNode,
  join: JoinNode,
  split: SplitNode,
  conditional: ConditionalNode,
});

