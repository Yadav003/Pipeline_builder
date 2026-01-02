// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar">
            <div className="toolbar-title">Pipeline Builder</div>
            <div className="toolbar-buttons">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='calculator' label='Calculator' />
                <DraggableNode type='database' label='Database' />
                <DraggableNode type='api' label='API Call' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='summarizer' label='Summarizer' />
            </div>
        </div>
    );
};
