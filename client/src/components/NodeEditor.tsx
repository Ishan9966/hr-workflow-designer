import React, { useMemo } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2 } from 'lucide-react';

interface NodeEditorProps {
  nodeId: string;
}

/**
 * NodeEditor Component
 * 
 * Right sidebar panel for editing selected node properties
 * Dynamically renders forms based on node type
 * Design: Clean form layout with proper spacing and validation
 */
export function NodeEditor({ nodeId }: NodeEditorProps) {
  const { nodes, updateNode, deleteNode } = useWorkflowStore();
  const node = useMemo(() => nodes.find((n) => n.id === nodeId), [nodes, nodeId]);

  if (!node) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p className="text-sm">Node not found</p>
      </div>
    );
  }

  const nodeType = node.type;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="font-mono font-bold text-sm text-accent" style={{ textShadow: '0 0 10px rgba(0, 217, 255, 0.3)' }}>Node Editor</h3>
          <p className="text-xs text-muted-foreground mt-1">{nodeType}</p>
        </div>
        <button
          onClick={() => deleteNode(nodeId)}
          className="p-2 hover:bg-destructive/20 rounded transition-colors text-destructive"
          title="Delete node"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {nodeType === 'startNode' && (
          <StartNodeForm nodeId={nodeId} data={node.data} />
        )}
        {nodeType === 'taskNode' && (
          <TaskNodeForm nodeId={nodeId} data={node.data} />
        )}
        {nodeType === 'approvalNode' && (
          <ApprovalNodeForm nodeId={nodeId} data={node.data} />
        )}
        {nodeType === 'automatedStepNode' && (
          <AutomatedStepNodeForm nodeId={nodeId} data={node.data} />
        )}
        {nodeType === 'endNode' && (
          <EndNodeForm nodeId={nodeId} data={node.data} />
        )}
      </div>
    </div>
  );
}

// Start Node Form
function StartNodeForm({ nodeId, data }: { nodeId: string; data: any }) {
  const { updateNode } = useWorkflowStore();
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      title: data.title || 'Workflow Start',
    },
  });

  const onSubmit = (formData: any) => {
    updateNode(nodeId, formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="title" className="text-xs font-mono font-bold">
          Start Title
        </Label>
        <Input
          id="title"
          {...register('title')}
          className="mt-1 text-sm"
          placeholder="Workflow Start"
        />
      </div>
      <Button type="submit" className="w-full text-xs">
        Save
      </Button>
    </form>
  );
}

// Task Node Form
function TaskNodeForm({ nodeId, data }: { nodeId: string; data: any }) {
  const { updateNode } = useWorkflowStore();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: data.title || '',
      description: data.description || '',
      assignee: data.assignee || '',
      dueDate: data.dueDate || '',
    },
  });

  const onSubmit = (formData: any) => {
    updateNode(nodeId, formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="title" className="text-xs font-mono font-bold">
          Title *
        </Label>
        <Input
          id="title"
          {...register('title', { required: true })}
          className="mt-1 text-sm"
          placeholder="Task title"
        />
      </div>

      <div>
        <Label htmlFor="description" className="text-xs font-mono font-bold">
          Description
        </Label>
        <Textarea
          id="description"
          {...register('description')}
          className="mt-1 text-sm resize-none"
          rows={3}
          placeholder="Task description"
        />
      </div>

      <div>
        <Label htmlFor="assignee" className="text-xs font-mono font-bold">
          Assignee
        </Label>
        <Input
          id="assignee"
          {...register('assignee')}
          className="mt-1 text-sm"
          placeholder="e.g., Employee, HR"
        />
      </div>

      <div>
        <Label htmlFor="dueDate" className="text-xs font-mono font-bold">
          Due Date
        </Label>
        <Input
          id="dueDate"
          type="date"
          {...register('dueDate')}
          className="mt-1 text-sm"
        />
      </div>

      <Button type="submit" className="w-full text-xs">
        Save
      </Button>
    </form>
  );
}

// Approval Node Form
function ApprovalNodeForm({ nodeId, data }: { nodeId: string; data: any }) {
  const { updateNode } = useWorkflowStore();
  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      title: data.title || '',
      approverRole: data.approverRole || 'Manager',
      autoApproveThreshold: data.autoApproveThreshold || 0,
    },
  });

  const onSubmit = (formData: any) => {
    updateNode(nodeId, formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="title" className="text-xs font-mono font-bold">
          Title
        </Label>
        <Input
          id="title"
          {...register('title')}
          className="mt-1 text-sm"
          placeholder="Approval title"
        />
      </div>

      <div>
        <Label htmlFor="approverRole" className="text-xs font-mono font-bold">
          Approver Role
        </Label>
        <Input
          id="approverRole"
          {...register('approverRole')}
          className="mt-1 text-sm"
          placeholder="e.g., Manager, HRBP, Director"
        />
      </div>

      <div>
        <Label htmlFor="threshold" className="text-xs font-mono font-bold">
          Auto-Approve Threshold
        </Label>
        <Input
          id="threshold"
          type="number"
          {...register('autoApproveThreshold', { valueAsNumber: true })}
          className="mt-1 text-sm"
          placeholder="0"
        />
      </div>

      <Button type="submit" className="w-full text-xs">
        Save
      </Button>
    </form>
  );
}

// Automated Step Node Form
function AutomatedStepNodeForm({ nodeId, data }: { nodeId: string; data: any }) {
  const { updateNode } = useWorkflowStore();
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      title: data.title || '',
      action: data.action || 'send_email',
    },
  });

  const onSubmit = (formData: any) => {
    updateNode(nodeId, formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="title" className="text-xs font-mono font-bold">
          Title
        </Label>
        <Input
          id="title"
          {...register('title')}
          className="mt-1 text-sm"
          placeholder="Automated step title"
        />
      </div>

      <div>
        <Label htmlFor="action" className="text-xs font-mono font-bold">
          Action
        </Label>
        <select
          {...register('action')}
          className="mt-1 w-full px-3 py-2 text-sm bg-input border border-border rounded-md text-foreground"
        >
          <option value="send_email">Send Email</option>
          <option value="generate_doc">Generate Document</option>
          <option value="notify_user">Notify User</option>
        </select>
      </div>

      <Button type="submit" className="w-full text-xs">
        Save
      </Button>
    </form>
  );
}

// End Node Form
function EndNodeForm({ nodeId, data }: { nodeId: string; data: any }) {
  const { updateNode } = useWorkflowStore();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      endMessage: data.endMessage || '',
      summary: data.summary || false,
    },
  });

  const onSubmit = (formData: any) => {
    updateNode(nodeId, formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="endMessage" className="text-xs font-mono font-bold">
          End Message
        </Label>
        <Textarea
          id="endMessage"
          {...register('endMessage')}
          className="mt-1 text-sm resize-none"
          rows={3}
          placeholder="Completion message"
        />
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="summary" className="text-xs font-mono font-bold">
          Show Summary
        </Label>
        <input
          id="summary"
          type="checkbox"
          {...register('summary')}
          className="rounded"
        />
      </div>

      <Button type="submit" className="w-full text-xs">
        Save
      </Button>
    </form>
  );
}
