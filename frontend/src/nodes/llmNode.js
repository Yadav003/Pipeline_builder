// llmNode.js

import { Handle, Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {

  return (
    <div className="node node-llm">
      <div className="node-title">LLM</div>
      <div className="node-description">Large Language Model</div>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{top: `${100/3}%`}}
        title="System"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{top: `${200/3}%`}}
        title="Prompt"
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
        title="Response"
      />
    </div>
  );
}
