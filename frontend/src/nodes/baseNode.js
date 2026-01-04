import { useState } from 'react';
import { Handle } from 'reactflow';
import { useStore } from '../store';
import { calculateDataFlow } from '../utils/dataFlow';

export const createNode = (config) => {
  const {
    title,
    description,
    handles = [],
    fields = [],
    onDataChange = null,
  } = config;

  return function NodeComponent({ id, data }) {
    const [fieldValues, setFieldValues] = useState(() => {
      const initial = {};
      fields.forEach((field) => {
        initial[field.key] = data?.[field.key] ?? field.defaultValue ?? '';
      });
      return initial;
    });

    const updateNode = useStore((state) => state.updateNode);
    const { nodes, edges } = useStore((state) => ({ nodes: state.nodes, edges: state.edges }));

    const handleFieldChange = (key, value, field) => {
      let finalValue = value;
      if (key === 'secondValue' || key === 'inputValue') {
        finalValue = isNaN(parseFloat(value)) ? value : parseFloat(value);
      }
      
      setFieldValues((prev) => ({
        ...prev,
        [key]: finalValue,
      }));
      
      updateNode(id, { ...data, [key]: finalValue });
      
      if (field?.triggerDataFlow) {
        const updatedNodes = nodes.map(node => 
          node.id === id 
            ? { ...node, data: { ...node.data, [key]: finalValue } }
            : node
        );
        
        const dataMap = calculateDataFlow(updatedNodes, edges);
        
        updatedNodes.forEach(node => {
          const newData = dataMap[node.id];
          if (newData) {
            updateNode(node.id, newData);
          }
        });
      }
      
      if (onDataChange) {
        onDataChange(id, key, finalValue);
      }
    };

    return (
      <div className="node">
        {title && <div className="node-title">{title}</div>}
        {description && <div className="node-description">{description}</div>}

        {fields.length > 0 && (
          <div className="node-fields">
            {fields.map((field) => (
              <div key={field.key} className="node-field">
                <label className="node-field-label">
                  {field.name}:
                </label>
                {field.type === 'select' ? (
                  <select
                    value={fieldValues[field.key]}
                    onChange={(e) => handleFieldChange(field.key, e.target.value, field)}
                    className="node-field-select"
                  >
                    {field.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    value={fieldValues[field.key]}
                    onChange={(e) => handleFieldChange(field.key, e.target.value, field)}
                    className="node-field-textarea"
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={fieldValues[field.key]}
                    onChange={(e) => handleFieldChange(field.key, e.target.value, field)}
                    className="node-field-input"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {handles.map((handle) => (
          <Handle
            key={handle.id}
            type={handle.type}
            position={handle.position}
            id={handle.id}
            style={handle.top !== undefined ? { top: `${handle.top}%` } : {}}
          />
        ))}
      </div>
    );
  };
};
