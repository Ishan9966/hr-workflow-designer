import { Node, Edge } from 'reactflow';

export const initialNodes: Node[] = [
  {
    id: 'start-1',
    data: {
      label: 'Start',
      title: 'Workflow Start',
      metadata: {},
    },
    position: { x: 250, y: 50 },
    type: 'startNode',
  },
  {
    id: 'task-1',
    data: {
      label: 'Collect Documents',
      title: 'Collect Documents',
      description: 'Employee submits required documents',
      assignee: 'Employee',
      dueDate: '',
      customFields: {},
    },
    position: { x: 250, y: 150 },
    type: 'taskNode',
  },
  {
    id: 'approval-1',
    data: {
      label: 'Manager Approval',
      title: 'Manager Approval',
      approverRole: 'Manager',
      autoApproveThreshold: 0,
    },
    position: { x: 250, y: 300 },
    type: 'approvalNode',
  },
  {
    id: 'end-1',
    data: {
      label: 'End',
      endMessage: 'Workflow completed successfully',
      summary: true,
    },
    position: { x: 250, y: 450 },
    type: 'endNode',
  },
];

export const initialEdges: Edge[] = [
  {
    id: 'edge-start-task',
    source: 'start-1',
    target: 'task-1',
    animated: true,
  },
  {
    id: 'edge-task-approval',
    source: 'task-1',
    target: 'approval-1',
    animated: true,
  },
  {
    id: 'edge-approval-end',
    source: 'approval-1',
    target: 'end-1',
    animated: true,
  },
];

export const nodeTypeDefinitions = {
  startNode: {
    label: 'Start Node',
    icon: '▶',
    color: '#00d9ff',
  },
  taskNode: {
    label: 'Task Node',
    icon: '□',
    color: '#00d9ff',
  },
  approvalNode: {
    label: 'Approval Node',
    icon: '◇',
    color: '#ffa500',
  },
  automatedStepNode: {
    label: 'Automated Step',
    icon: '⚙',
    color: '#10b981',
  },
  endNode: {
    label: 'End Node',
    icon: '■',
    color: '#00d9ff',
  },
};
