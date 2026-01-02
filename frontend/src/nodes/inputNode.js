// inputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <div className="node node-input">
      <div className="node-title">Input</div>
      <div className="node-fields">
        <div className="node-field">
          <label className="node-field-label">Name:</label>
          <input 
            type="text" 
            className="node-field-input"
            value={currName} 
            onChange={handleNameChange} 
          />
        </div>
        <div className="node-field">
          <label className="node-field-label">Type:</label>
          <select className="node-field-select" value={inputType} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-value`}
      />
    </div>
  );
}
