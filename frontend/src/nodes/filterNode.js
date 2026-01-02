// filterNode.js
import { createNode } from './baseNode';
import { Position } from 'reactflow';

export const FilterNode = createNode({
  title: 'Filter',
  description: 'Filter data based on conditions',
  fields: [
    {
      name: 'Condition',
      key: 'condition',
      type: 'text',
      defaultValue: 'value > 10',
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'input',
      top: 50,
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'output',
      top: 33,
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'filtered_out',
      top: 66,
    },
  ],
  styles: {
    backgroundColor: '#e8f5e9',
    borderColor: '#4caf50',
  },
});
