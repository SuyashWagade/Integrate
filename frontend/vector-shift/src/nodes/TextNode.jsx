import { useState, useEffect } from "react";
import BaseNode from "./BaseNode";

export default function TextNode({ id }) {
  const [text, setText] = useState("");
  const [inputs, setInputs] = useState([]);

  // Update input handles based on variables like {{variable}}
  useEffect(() => {
    const vars =
      text.match(/{{\s*(\w+)\s*}}/g)?.map((v) => v.replace(/{{|}}/g, "").trim()) ||
      [];
    setInputs(vars);
  }, [text]);

  return (
    <BaseNode title="Text Node" inputs={inputs}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text..."
        style={{
          width: "100%",
          minHeight: "50px",
          resize: "none",
        }}
      />
    </BaseNode>
  );
}
