export const calculateDataFlow = (nodes, edges) => {
  const nodeDataMap = {};
  
  nodes.forEach(node => {
    nodeDataMap[node.id] = { ...node.data };
  });

  let processed = new Set();
  let iterations = 0;
  const maxIterations = nodes.length;

  while (processed.size < nodes.length && iterations < maxIterations) {
    iterations++;
    
    for (const node of nodes) {
      if (processed.has(node.id)) continue;

      const incomingEdges = edges.filter(edge => edge.target === node.id);

      if (incomingEdges.length === 0 || incomingEdges.every(e => processed.has(e.source))) {
        
        if (node.type === 'customInput') {
        } 
        else if (node.type === 'calculator') {
          const inputEdge = incomingEdges[0];
          if (inputEdge) {
            const sourceData = nodeDataMap[inputEdge.source];
            let inputValue = sourceData.result !== undefined ? sourceData.result : sourceData.inputValue;
            
            inputValue = typeof inputValue === 'string' ? parseFloat(inputValue) || 0 : inputValue;
            
            const operation = node.data.operation || 'Add';
            let secondValue = node.data.secondValue !== undefined ? node.data.secondValue : 0;
            
            secondValue = typeof secondValue === 'string' ? parseFloat(secondValue) || 0 : secondValue;
            
            let result = 0;
            switch(operation) {
              case 'Add':
                result = inputValue + secondValue;
                break;
              case 'Subtract':
                result = inputValue - secondValue;
                break;
              case 'Multiply':
                result = inputValue * secondValue;
                break;
              case 'Divide':
                result = secondValue !== 0 ? inputValue / secondValue : 'Error: Division by zero';
                break;
              default:
                result = inputValue;
            }
            
            nodeDataMap[node.id].result = result;
          }
        }
        else if (node.type === 'customOutput') {
          const inputEdge = incomingEdges[0];
          if (inputEdge) {
            const sourceData = nodeDataMap[inputEdge.source];
            
            if (sourceData.result !== undefined) {
              nodeDataMap[node.id].outputValue = sourceData.result;
            } else if (sourceData.inputValue !== undefined) {
              nodeDataMap[node.id].outputValue = sourceData.inputValue;
            }
          }
        }
        
        processed.add(node.id);
      }
    }
  }

  return nodeDataMap;
};

export const updatePipelineData = (nodes, edges, updateNode) => {
  const dataMap = calculateDataFlow(nodes, edges);
  
  // Update each node with its calculated data
  nodes.forEach(node => {
    const newData = dataMap[node.id];
    updateNode(node.id, newData);
  });
};
