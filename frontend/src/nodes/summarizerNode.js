// summarizerNode.js
import { createNode } from './baseNode';
import { Position } from 'reactflow';

export const SummarizerNode = createNode({
  title: 'Summarizer',
  description: 'Summarize text content',
  fields: [
    {
      name: 'Summary Length',
      key: 'length',
      type: 'select',
      options: ['Brief', 'Medium', 'Detailed'],
      defaultValue: 'Medium',
    },
    {
      name: 'Language',
      key: 'language',
      type: 'select',
      options: ['English', 'Spanish', 'French', 'German'],
      defaultValue: 'English',
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'text_input',
      top: 50,
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'summary_output',
      top: 50,
    },
  ],
  styles: {
    backgroundColor: '#fce4ec',
    borderColor: '#e91e63',
    minHeight: 110,
  },
});
