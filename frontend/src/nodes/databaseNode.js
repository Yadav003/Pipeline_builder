// databaseNode.js
import { createNode } from './baseNode';
import { Position } from 'reactflow';

export const DatabaseNode = createNode({
  title: 'Database',
  description: 'Query or fetch data',
  fields: [
    {
      name: 'Connection',
      key: 'connection',
      type: 'select',
      options: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
      defaultValue: 'PostgreSQL',
    },
    {
      name: 'Query',
      key: 'query',
      type: 'textarea',
      defaultValue: 'SELECT * FROM ...',
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'filter',
      top: 50,
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'results',
      top: 50,
    },
  ],
  styles: {
    backgroundColor: '#f3e5f5',
    borderColor: '#9c27b0',
    minHeight: 120,
  },
});
