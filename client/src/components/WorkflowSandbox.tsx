import React, { useState } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { Button } from '@/components/ui/button';
import { Play, AlertCircle } from 'lucide-react';

interface ExecutionStep {
  id: string;
  nodeId: string;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  message: string;
  timestamp: string;
}

/**
 * WorkflowSandbox Component
 * 
 * Bottom panel for testing and simulating workflows
 * Validates workflow structure and displays step-by-step execution
 * Design: Minimal execution log with clear status indicators
 */
export function WorkflowSandbox() {
  const { nodes, edges } = useWorkflowStore();
  const [executionSteps, setExecutionSteps] = useState<ExecutionStep[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const validateWorkflow = (): boolean => {
    const errors: string[] = [];

    // Check for start node
    const hasStart = nodes.some((n) => n.type === 'startNode');
    if (!hasStart) {
      errors.push('Workflow must have a Start node');
    }

    // Check for end node
    const hasEnd = nodes.some((n) => n.type === 'endNode');
    if (!hasEnd) {
      errors.push('Workflow must have an End node');
    }

    // Check for disconnected nodes
    nodes.forEach((node) => {
      if (node.type !== 'startNode' && node.type !== 'endNode') {
        const hasIncoming = edges.some((e) => e.target === node.id);
        const hasOutgoing = edges.some((e) => e.source === node.id);
        if (!hasIncoming || !hasOutgoing) {
          errors.push(`Node "${node.data.label}" is not properly connected`);
        }
      }
    });

    // Check for cycles (simplified check)
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const hasCycle = (nodeId: string): boolean => {
      visited.add(nodeId);
      recursionStack.add(nodeId);

      const outgoing = edges.filter((e) => e.source === nodeId);
      for (const edge of outgoing) {
        if (!visited.has(edge.target)) {
          if (hasCycle(edge.target)) {
            return true;
          }
        } else if (recursionStack.has(edge.target)) {
          return true;
        }
      }

      recursionStack.delete(nodeId);
      return false;
    };

    const startNode = nodes.find((n) => n.type === 'startNode');
    if (startNode && hasCycle(startNode.id)) {
      errors.push('Workflow contains a cycle');
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const simulateWorkflow = async () => {
    if (!validateWorkflow()) {
      return;
    }

    setIsRunning(true);
    setExecutionSteps([]);

    const steps: ExecutionStep[] = [];
    const startNode = nodes.find((n) => n.type === 'startNode');

    if (!startNode) {
      setIsRunning(false);
      return;
    }

    // Traverse the workflow graph
    const visited = new Set<string>();
    const queue: string[] = [startNode.id];

    while (queue.length > 0) {
      const nodeId = queue.shift()!;

      if (visited.has(nodeId)) {
        continue;
      }

      visited.add(nodeId);
      const node = nodes.find((n) => n.id === nodeId);

      if (!node) {
        continue;
      }

      // Add execution step
      const step: ExecutionStep = {
        id: `step-${Date.now()}-${Math.random()}`,
        nodeId: node.id,
        nodeLabel: node.data.label,
        status: 'completed',
        message: `Executed: ${node.data.label}`,
        timestamp: new Date().toLocaleTimeString(),
      };

      steps.push(step);
      setExecutionSteps((prev) => [...prev, step]);

      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Find next nodes
      const nextEdges = edges.filter((e) => e.source === nodeId);
      for (const edge of nextEdges) {
        if (!visited.has(edge.target)) {
          queue.push(edge.target);
        }
      }
    }

    setIsRunning(false);
  };

  return (
    <div className="space-y-3">
      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <div className="p-2 bg-destructive/10 border border-destructive/30 rounded text-xs text-destructive space-y-1">
          {validationErrors.map((error, idx) => (
            <div key={idx} className="flex gap-2">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          ))}
        </div>
      )}

      {/* Test Button */}
      <Button
        onClick={simulateWorkflow}
        disabled={isRunning}
        className="w-full text-xs"
        size="sm"
      >
        <Play size={14} className="mr-1" />
        {isRunning ? 'Running...' : 'Test Workflow'}
      </Button>

      {/* Execution Log */}
      {executionSteps.length > 0 && (
        <div className="space-y-1 max-h-24 overflow-y-auto">
          {executionSteps.map((step) => (
            <div
              key={step.id}
              className="p-2 bg-secondary rounded text-xs border border-border"
            >
              <div className="flex items-start gap-2">
                <span className="text-accent font-mono font-bold">
                  {step.timestamp}
                </span>
                <div className="flex-1">
                  <p className="text-foreground font-mono">{step.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {executionSteps.length === 0 && validationErrors.length === 0 && (
        <p className="text-xs text-muted-foreground text-center py-2">
          Click "Test Workflow" to simulate execution
        </p>
      )}
    </div>
  );
}
