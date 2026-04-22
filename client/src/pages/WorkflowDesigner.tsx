import React, { useCallback, useState, useMemo } from 'react';
import { ReactFlow, Background, Controls, MiniMap, addEdge, Connection, useNodesState, useEdgesState, NodeTypes } from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '@/store/workflowStore';
import { NodePalette } from '@/components/NodePalette';
import { NodeEditor } from '@/components/NodeEditor';
import { WorkflowSandbox } from '@/components/WorkflowSandbox';
import { initialNodes, initialEdges } from '@/lib/initialWorkflow';
import { StartNode, TaskNode, ApprovalNode, AutomatedStepNode, EndNode } from '@/components/nodes/CustomNodes';

/**
 * Main Workflow Designer Page
 * 
 * Design: Minimalist Command Center
 * Layout: Asymmetric split
 * - Left sidebar (20%): Node palette
 * - Center (60%): React Flow canvas
 * - Right panel (20%): Node editor
 * - Bottom strip: Execution log/simulation results
 */
export default function WorkflowDesigner() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [showSandbox, setShowSandbox] = useState(false);
  
  const { setNodes: storeNodes, setEdges: storeEdges } = useWorkflowStore();
  
  // Register custom node types
  const nodeTypes: NodeTypes = useMemo(() => ({
    startNode: StartNode,
    taskNode: TaskNode,
    approvalNode: ApprovalNode,
    automatedStepNode: AutomatedStepNode,
    endNode: EndNode,
  }), []);

  // Sync with store
  React.useEffect(() => {
    storeNodes(nodes);
  }, [nodes, storeNodes]);

  React.useEffect(() => {
    storeEdges(edges);
  }, [edges, storeEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge(connection, eds));
    },
    [setEdges]
  );

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: any) => {
      setSelectedNodeId(node.id);
    },
    []
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  return (
    <div className="flex h-screen w-screen bg-background text-foreground">
      {/* Left Sidebar - Node Palette */}
      <div className="w-[20%] border-r border-border bg-card overflow-y-auto">
        <NodePalette onNodeDragStart={(nodeType) => {
          // Handle node drag start
        }} />
      </div>

      {/* Center - React Flow Canvas */}
      <div className="flex-1 flex flex-col relative bg-background">
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
          >
            <Background color="#2d3139" gap={16} />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>

        {/* Bottom - Execution Log */}
        <div className="h-32 border-t border-border bg-card overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-mono font-bold text-sm text-accent">Execution Log</h3>
              <button
                onClick={() => setShowSandbox(!showSandbox)}
                className="px-3 py-1 text-xs bg-accent text-accent-foreground rounded hover:opacity-90 transition-opacity"
              >
                {showSandbox ? 'Hide' : 'Test Workflow'}
              </button>
            </div>
            {showSandbox && <WorkflowSandbox />}
          </div>
        </div>
      </div>

      {/* Right Panel - Node Editor */}
      <div className="w-[20%] border-l border-border bg-card overflow-y-auto">
        {selectedNodeId ? (
          <NodeEditor nodeId={selectedNodeId} />
        ) : (
          <div className="p-4 text-center text-muted-foreground">
            <p className="text-sm">Select a node to edit</p>
          </div>
        )}
      </div>
    </div>
  );
}
