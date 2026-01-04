import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <div className="node node-output">
      <div className="node-title">Output</div>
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
          <select className="node-field-select" value={outputType} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </div>
        <div className="node-field">
          <label className="node-field-label">Result:</label>
          <input 
            type="text" 
            className="node-field-input"
            value={data?.outputValue !== undefined ? data.outputValue : 'Waiting for input...'}
            readOnly
            style={{ backgroundColor: '#f5f5f5' }}
          />
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
      />
    </div>
  );
}
