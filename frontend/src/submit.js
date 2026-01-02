// submit.js

import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    try {
      // Prepare the payload
      const payload = {
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data,
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle,
        })),
      };

      // Send to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Show results in alert
      const message = `
Pipeline Analysis Results:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Number of Nodes: ${data.num_nodes}
🔗 Number of Edges: ${data.num_edges}
✓ Is Valid DAG: ${data.is_dag ? 'Yes' : 'No'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      `.trim();

      alert(message);
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting pipeline: ' + error.message);
    }
  };

  return (
    <div className="submit-btn-container">
      <button className="submit-btn" type="button" onClick={handleSubmit}>
        Submit Pipeline
      </button>
    </div>
  );
}
