import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

/**
 * Custom Node Components for React Flow
 * 
 * Design: Minimalist Command Center
 * Each node type has a distinct shape and color
 */

// Start Node
export function StartNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`px-4 py-3 rounded-full border-2 bg-card text-card-foreground transition-all ${
        selected ? 'border-accent shadow-lg' : 'border-border'
      }`}
      style={{
        boxShadow: selected ? '0 0 20px rgba(0, 217, 255, 0.3)' : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div className="text-center">
        <p className="font-mono font-bold text-sm">{data.label}</p>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

// Task Node
export function TaskNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`px-4 py-3 rounded-md border-2 bg-card text-card-foreground transition-all min-w-[150px] ${
        selected ? 'border-accent shadow-lg' : 'border-border'
      }`}
      style={{
        boxShadow: selected ? '0 0 20px rgba(0, 217, 255, 0.3)' : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div>
        <p className="font-mono font-bold text-sm">{data.label}</p>
        {data.description && (
          <p className="text-xs text-muted-foreground mt-1">{data.description}</p>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

// Approval Node
export function ApprovalNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`px-4 py-3 rounded-md border-2 bg-card text-card-foreground transition-all min-w-[150px] ${
        selected ? 'border-accent shadow-lg' : 'border-border'
      }`}
      style={{
        boxShadow: selected ? '0 0 20px rgba(0, 217, 255, 0.3)' : undefined,
        borderColor: selected ? '#00d9ff' : '#ffa500',
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div>
        <p className="font-mono font-bold text-sm">{data.label}</p>
        {data.approverRole && (
          <p className="text-xs text-muted-foreground mt-1">Role: {data.approverRole}</p>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

// Automated Step Node
export function AutomatedStepNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`px-4 py-3 rounded-md border-2 bg-card text-card-foreground transition-all min-w-[150px] ${
        selected ? 'border-accent shadow-lg' : 'border-border'
      }`}
      style={{
        boxShadow: selected ? '0 0 20px rgba(0, 217, 255, 0.3)' : undefined,
        borderColor: selected ? '#00d9ff' : '#10b981',
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div>
        <p className="font-mono font-bold text-sm">{data.label}</p>
        {data.action && (
          <p className="text-xs text-muted-foreground mt-1">Action: {data.action}</p>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

// End Node
export function EndNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`px-4 py-3 rounded-full border-2 bg-card text-card-foreground transition-all ${
        selected ? 'border-accent shadow-lg' : 'border-border'
      }`}
      style={{
        boxShadow: selected ? '0 0 20px rgba(0, 217, 255, 0.3)' : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div className="text-center">
        <p className="font-mono font-bold text-sm">{data.label}</p>
      </div>
    </div>
  );
}
