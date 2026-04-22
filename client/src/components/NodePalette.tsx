import React from 'react';
import { nodeTypeDefinitions } from '@/lib/initialWorkflow';
import { Plus } from 'lucide-react';

interface NodePaletteProps {
  onNodeDragStart: (nodeType: string) => void;
}

/**
 * NodePalette Component
 * 
 * Left sidebar showing available node types for drag-and-drop
 * Design: Minimalist with clear icons and labels
 */
export function NodePalette({ onNodeDragStart }: NodePaletteProps) {
  const handleDragStart = (e: React.DragEvent, nodeType: string) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/reactflow', nodeType);
    onNodeDragStart(nodeType);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="font-mono font-bold text-sm text-accent flex items-center gap-2">
          <Plus size={16} />
          Node Types
        </h2>
      </div>

      {/* Node Types List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {Object.entries(nodeTypeDefinitions).map(([nodeType, definition]) => (
          <div
            key={nodeType}
            draggable
            onDragStart={(e) => handleDragStart(e, nodeType)}
            className="p-3 bg-secondary hover:bg-muted rounded-md cursor-move transition-colors border border-border hover:border-accent group"
          >
            <div className="flex items-center gap-2">
              <span
                className="text-lg font-mono font-bold"
                style={{ color: definition.color }}
              >
                {definition.icon}
              </span>
              <div className="flex-1">
                <p className="text-xs font-mono font-bold text-foreground group-hover:text-accent transition-colors">
                  {definition.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-border bg-secondary text-xs text-muted-foreground">
        <p>Drag nodes to canvas</p>
      </div>
    </div>
  );
}
