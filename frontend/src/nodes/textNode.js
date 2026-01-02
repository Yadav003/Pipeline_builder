// textNode.js

import { useState, useMemo } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data, isConnectable }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Extract variables from text using {{ variable }} pattern
  const extractVariables = (text) => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const variables = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (!variables.includes(match[1])) {
        variables.push(match[1]);
      }
    }
    return variables;
  };

  const variables = useMemo(() => extractVariables(currText), [currText]);

  // Calculate textarea height based on content
  const textareaRows = Math.max(3, Math.ceil(currText.length / 30));
  const textareaHeight = Math.max(80, 20 * textareaRows);

  return (
    <div className="node node-text" style={{ minHeight: textareaHeight + 60 }}>
      <div className="node-title">Text</div>
      <div className="node-description">
        Use {`{{ variable }}`} for dynamic inputs
      </div>
      
      <div className="node-fields">
        <div className="node-field">
          <label className="node-field-label">Text:</label>
          <textarea
            value={currText}
            onChange={handleTextChange}
            className="node-field-textarea"
            style={{ minHeight: `${textareaHeight}px` }}
            placeholder="Enter text with {{variables}}"
          />
        </div>
      </div>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />

      {/* Variable input handles on the left */}
      {variables.map((variable, index) => (
        <Handle
          key={`${id}-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${100 / (variables.length + 1) * (index + 1)}%` }}
          title={variable}
        />
      ))}
    </div>
  );
};
