// baseNode.js
// Base abstraction for creating consistent, reusable nodes
// --------------------------------------------------

import { useState } from 'react';
import { Handle } from 'reactflow';

/**
 * createNode - Factory function to create consistent node components
 * 
 * @param {Object} config - Node configuration
 * @param {string} config.title - Display title of the node
 * @param {string} config.description - Description/subtitle
 * @param {Array} config.handles - Array of handle configurations
 *   - {string} type - 'source' or 'target'
 *   - {string} position - Position.Left, Position.Right, etc.
 *   - {string} id - Handle ID
 *   - {number} [top] - Top position percentage (0-100)
 * @param {Array} config.fields - Array of input field configurations
 *   - {string} name - Field name/label
 *   - {string} key - State key
 *   - {string} [type] - 'text', 'select', 'textarea', etc.
 *   - {Array} [options] - Options for select fields
 *   - {string} [defaultValue] - Default value
 * @param {Object} config.styles - Custom styles object
 * 
 * @returns {React.Component} Node component
 */
export const createNode = (config) => {
  const {
    title,
    description,
    handles = [],
    fields = [],
    onDataChange = null,
  } = config;

  return function NodeComponent({ id, data }) {
    // Initialize state for each field
    const [fieldValues, setFieldValues] = useState(() => {
      const initial = {};
      fields.forEach((field) => {
        initial[field.key] = data?.[field.key] ?? field.defaultValue ?? '';
      });
      return initial;
    });

    const handleFieldChange = (key, value) => {
      setFieldValues((prev) => ({
        ...prev,
        [key]: value,
      }));
      if (onDataChange) {
        onDataChange(id, key, value);
      }
    };

    return (
      <div className="node">
        {title && <div className="node-title">{title}</div>}
        {description && <div className="node-description">{description}</div>}

        {/* Input fields */}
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
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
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
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    className="node-field-textarea"
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={fieldValues[field.key]}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    className="node-field-input"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Handles */}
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
