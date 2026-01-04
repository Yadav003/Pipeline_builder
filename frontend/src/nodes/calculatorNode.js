// calculatorNode.js
import { createNode } from './baseNode';
import { Position } from 'reactflow';

export const CalculatorNode = createNode({
  title: 'Calculator',
  description: 'Perform mathematical operations',
  fields: [
    {
      name: 'Operation',
      key: 'operation',
      type: 'select',
      options: ['Add', 'Subtract', 'Multiply', 'Divide'],
      defaultValue: 'Add',
      triggerDataFlow: true,
    },
    {
      name: 'Second Value',
      key: 'secondValue',
      type: 'number',
      defaultValue: 0,
      triggerDataFlow: true,
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'input1',
      top: 33,
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'input2',
      top: 66,
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'result',
      top: 50,
    },
  ],
  styles: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2196f3',
  },
});
