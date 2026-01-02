// apiNode.js
import { createNode } from './baseNode';
import { Position } from 'reactflow';

export const APINode = createNode({
  title: 'API Call',
  description: 'Make HTTP requests',
  fields: [
    {
      name: 'Method',
      key: 'method',
      type: 'select',
      options: ['GET', 'POST', 'PUT', 'DELETE'],
      defaultValue: 'GET',
    },
    {
      name: 'Endpoint',
      key: 'endpoint',
      type: 'text',
      defaultValue: 'https://api.example.com',
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'params',
      top: 50,
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'response',
      top: 50,
    },
  ],
  styles: {
    backgroundColor: '#fff3e0',
    borderColor: '#ff9800',
    minHeight: 100,
  },
});
