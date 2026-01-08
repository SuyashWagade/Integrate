import { useState, useEffect, useRef } from "react";
import BaseNode from "./BaseNode";

/**
 * TextNode - Text input node with dynamic variable detection
 * Features:
 * - Auto-resizes width and height as text grows
 * - Detects variables written as {{variableName}}
 * - Dynamically creates input handles for each variable
 * - Validates JavaScript variable names
 */

// JavaScript variable name validation regex
// Valid: starts with letter/underscore/$ followed by letters/digits/underscore/$
const JS_VAR_REGEX = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;

export default function TextNode({ id }) {
  const [text, setText] = useState("");
  const [inputs, setInputs] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Reset height to auto to get correct scrollHeight
      textarea.style.height = "auto";
      // Set height based on scrollHeight (content height)
      textarea.style.height = `${textarea.scrollHeight}px`;
      
      // Auto-resize width based on content (min 200px, max 400px)
      const minWidth = 200;
      const maxWidth = 400;
      const contentWidth = Math.max(
        minWidth,
        Math.min(maxWidth, textarea.scrollWidth + 20)
      );
      textarea.style.width = `${contentWidth}px`;
    }
  }, [text]);

  // Update input handles based on variables like {{variable}}
  // Only creates handles for valid JavaScript variable names
  useEffect(() => {
    // Match all {{variable}} patterns
    const matches = text.match(/{{\s*([^}]+)\s*}}/g) || [];
    
    // Extract variable names and validate them
    const validVars = matches
      .map((match) => {
        // Extract variable name (remove {{ and }})
        const varName = match.replace(/{{|}}/g, "").trim();
        // Validate it's a valid JavaScript variable name
        return JS_VAR_REGEX.test(varName) ? varName : null;
      })
      .filter((varName) => varName !== null) // Remove invalid variables
      .filter((varName, index, array) => array.indexOf(varName) === index); // Remove duplicates

    setInputs(validVars);
  }, [text]);

  return (
    <BaseNode title="Text Node" inputs={inputs}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text... Use {{variableName}} for dynamic inputs"
        className="node-textarea"
        style={{
          minHeight: "50px",
          resize: "none",
        }}
      />
    </BaseNode>
  );
}
