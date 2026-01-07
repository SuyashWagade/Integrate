import { Handle, Position } from "reactflow";

export default function BaseNode({
  title,
  inputs = [],
  outputs = [],
  children,
}) {
  return (
    <div className="node">
      <div className="node-header">{title}</div>

      {inputs.map((id) => (
        <Handle
          key={id}
          type="target"
          position={Position.Left}
          id={id}
        />
      ))}

      <div className="node-body">{children}</div>

      {outputs.map((id) => (
        <Handle
          key={id}
          type="source"
          position={Position.Right}
          id={id}
        />
      ))}
    </div>
  );
}
