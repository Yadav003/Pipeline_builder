import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { calculateDataFlow } from '../utils/dataFlow';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');
  const [inputValue, setInputValue] = useState(data?.inputValue || '');
  const updateNode = useStore((state) => state.updateNode);
  const { nodes, edges } = useStore((state) => ({ nodes: state.nodes, edges: state.edges }));

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handleValueChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    const numValue = data.inputType === 'Number' ? parseFloat(value) || 0 : value;
    const updatedNodes = nodes.map(node => 
      node.id === id 
        ? { ...node, data: { ...node.data, inputValue: numValue, inputName: currName, inputType } }
        : node
    );
    
    const dataMap = calculateDataFlow(updatedNodes, edges);
    
    updatedNodes.forEach(node => {
      const newData = dataMap[node.id];
      if (newData) {
        updateNode(node.id, newData);
      }
    });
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
            <option value="Number">Number</option>
          </select>
        </div>
        <div className="node-field">
          <label className="node-field-label">Value:</label>
          <input 
            type={inputType === 'Number' ? 'number' : 'text'}
            className="node-field-input"
            value={inputValue}
            onChange={handleValueChange}
            placeholder="Enter input value"
          />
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
