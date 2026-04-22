# Architecture & Design Decisions

## Overview

This document explains the technical architecture, design patterns, and key decisions made in building the HR Workflow Designer.

---

## System Architecture

### High-Level Components

```
┌─────────────────────────────────────────────────────┐
│                  React Application                  │
│  ┌───────────────────────────────────────────────┐  │
│  │          WorkflowDesigner (Page)              │  │
│  │  ┌──────────┬──────────────┬──────────────┐   │  │
│  │  │NodePalette│React Flow   │NodeEditor    │   │  │
│  │  │           │Canvas       │             │   │  │
│  │  └──────────┴──────────────┴──────────────┘   │  │
│  │  ┌──────────────────────────────────────────┐  │  │
│  │  │      WorkflowSandbox (Testing)           │  │  │
│  │  └──────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────┘  │
│                       ↓                             │
│  ┌───────────────────────────────────────────────┐  │
│  │    Zustand Store (workflowStore)              │  │
│  │  - nodes[]                                    │  │
│  │  - edges[]                                    │  │
│  │  - updateNode()                               │  │
│  │  - deleteNode()                               │  │
│  │  - deleteEdge()                               │  │
│  └───────────────────────────────────────────────┘  │
│                       ↓                             │
│  ┌───────────────────────────────────────────────┐  │
│  │    Mock API Layer (MSW)                       │  │
│  │  - GET /automations                           │  │
│  │  - POST /simulate                             │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## Data Flow Architecture

### 1. Node Selection Flow

```
User clicks node on canvas
    ↓
ReactFlow.onNodeClick event
    ↓
setSelectedNodeId(nodeId)
    ↓
WorkflowDesigner state updates
    ↓
NodeEditor component receives nodeId prop
    ↓
NodeEditor finds node from store
    ↓
Renders appropriate form based on node.type
```

### 2. Form Submission Flow

```
User edits form fields
    ↓
React Hook Form tracks changes
    ↓
User clicks "Save" button
    ↓
handleSubmit validates with Zod
    ↓
updateNode(nodeId, formData) called
    ↓
Zustand store updates node.data
    ↓
WorkflowDesigner re-renders
    ↓
Canvas shows updated node data
```

### 3. Workflow Simulation Flow

```
User clicks "Test Workflow"
    ↓
WorkflowSandbox.validateWorkflow()
    ├─ Check: Start node exists
    ├─ Check: End node exists
    ├─ Check: All nodes connected
    └─ Check: No cycles
    ↓
If valid: simulateWorkflow()
    ├─ Start from Start node
    ├─ Traverse edges
    ├─ Create execution steps
    └─ Display in log
    ↓
If invalid: Show validation errors
```

---

## Component Architecture

### Component Hierarchy

```
App
├── ThemeProvider (dark theme)
│   └── TooltipProvider
│       └── Router
│           └── WorkflowDesigner (main page)
│               ├── NodePalette (left sidebar)
│               ├── ReactFlow (center canvas)
│               │   ├── StartNode
│               │   ├── TaskNode
│               │   ├── ApprovalNode
│               │   ├── AutomatedStepNode
│               │   └── EndNode
│               ├── WorkflowSandbox (bottom panel)
│               └── NodeEditor (right sidebar)
│                   ├── StartNodeForm
│                   ├── TaskNodeForm
│                   ├── ApprovalNodeForm
│                   ├── AutomatedStepNodeForm
│                   └── EndNodeForm
```

### Component Responsibilities

| Component | Responsibility |
|-----------|-----------------|
| **WorkflowDesigner** | Orchestrates layout, manages node/edge state, handles selection |
| **NodePalette** | Displays available node types, enables drag-and-drop |
| **ReactFlow** | Renders canvas, manages connections, handles interactions |
| **CustomNodes** | Display individual node types with custom styling |
| **NodeEditor** | Shows form for selected node, handles editing |
| **WorkflowSandbox** | Validates workflow, simulates execution, displays results |
| **workflowStore** | Global state management for nodes and edges |

---

## State Management Strategy

### Zustand Store Structure

```typescript
interface WorkflowState {
  // State
  nodes: WorkflowNode[]
  edges: Edge[]
  
  // Actions
  setNodes: (nodes: WorkflowNode[]) => void
  setEdges: (edges: Edge[]) => void
  updateNode: (nodeId: string, data: any) => void
  deleteNode: (nodeId: string) => void
  deleteEdge: (edgeId: string) => void
  clearWorkflow: () => void
}
```

### State Synchronization

```
React Flow State (nodes, edges)
    ↓ (useEffect sync)
Zustand Store (workflowStore)
    ↓ (useWorkflowStore hook)
NodeEditor (reads node data)
    ↓ (form submission)
updateNode() in store
    ↓ (store update)
Canvas re-renders with new data
```

---

## Form Architecture

### Dynamic Form System

Each node type has a dedicated form component:

```typescript
// Pattern: {NodeType}Form
function StartNodeForm({ nodeId, data }: Props) {
  const { updateNode } = useWorkflowStore()
  const { register, handleSubmit } = useForm({
    defaultValues: data
  })
  
  const onSubmit = (formData) => {
    updateNode(nodeId, formData)
  }
  
  return <form onSubmit={handleSubmit(onSubmit)}>...</form>
}
```

### Validation Strategy

- **React Hook Form**: Handles form state and submission
- **Zod**: Runtime validation (optional, can be added)
- **TypeScript**: Compile-time type safety
- **HTML5 Validation**: Native browser validation

---

## Styling Architecture

### Design Tokens (CSS Variables)

```css
/* Colors */
--primary: #00d9ff              /* Cyan */
--background: #0f1419           /* Deep charcoal */
--foreground: #e8eaed           /* Off-white */
--card: #1a1f2e                 /* Surface */
--border: #2d3139               /* Border */
--accent: #00d9ff               /* Highlight */

/* Spacing */
Base unit: 8px
Scales: 2, 3, 4, 6, 8, 12, 16, 20, 24, 32

/* Typography */
Font families: IBM Plex Mono, Inter
Sizes: xs (12px), sm (14px), base (16px), lg (20px)
Weights: 400, 500, 600, 700
```

### Tailwind Configuration

- **Framework**: Tailwind CSS 4
- **Color Mode**: Dark theme only
- **Customization**: CSS variables for theming
- **Utilities**: Pre-configured spacing, typography, colors

### Component Styling Pattern

```tsx
// Base classes + conditional classes
<div className={`
  px-4 py-3 rounded-md border-2 bg-card text-card-foreground
  transition-all duration-200
  ${selected ? 'border-accent shadow-lg' : 'border-border'}
`}>
  {/* Content */}
</div>
```

---

## React Flow Integration

### Custom Node Implementation

```typescript
export function TaskNode({ data, selected }: NodeProps) {
  return (
    <div className={selected ? 'border-accent' : 'border-border'}>
      <Handle type="target" position={Position.Top} />
      {/* Node content */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}
```

### Node Type Registration

```typescript
const nodeTypes: NodeTypes = useMemo(() => ({
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
}), [])

<ReactFlow nodeTypes={nodeTypes} ... />
```

### Edge Styling

- **Animated**: `animated={true}` for visual feedback
- **Color**: Inherited from theme
- **Style**: Dashed for workflow flow
- **Bezier**: Curved paths for better UX

---

## Validation Architecture

### Workflow Validation Rules

```typescript
validateWorkflow(): boolean {
  // Rule 1: Must have Start node
  const hasStart = nodes.some(n => n.type === 'startNode')
  
  // Rule 2: Must have End node
  const hasEnd = nodes.some(n => n.type === 'endNode')
  
  // Rule 3: All non-terminal nodes must be connected
  nodes.forEach(node => {
    if (node.type !== 'startNode' && node.type !== 'endNode') {
      const hasIncoming = edges.some(e => e.target === node.id)
      const hasOutgoing = edges.some(e => e.source === node.id)
      if (!hasIncoming || !hasOutgoing) errors.push(...)
    }
  })
  
  // Rule 4: No cycles allowed
  const hasCycle = detectCycle(nodes, edges)
  if (hasCycle) errors.push(...)
  
  return errors.length === 0
}
```

---

## Performance Considerations

### Optimization Strategies

1. **Memoization**
   - `useMemo` for nodeTypes (expensive to create)
   - `useCallback` for event handlers
   - React Flow's built-in optimizations

2. **State Updates**
   - Zustand for efficient state updates
   - Minimal re-renders with proper dependencies
   - No unnecessary object creation

3. **Rendering**
   - React Flow handles virtual rendering
   - Custom nodes are lightweight
   - Forms only render when selected

4. **Bundle Size**
   - React Flow: ~50KB (gzipped)
   - Zustand: ~2KB (gzipped)
   - React Hook Form: ~8KB (gzipped)
   - Total: ~60KB additional (acceptable)

---

## Error Handling

### Error Boundaries

```typescript
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Validation Errors

```typescript
// Workflow validation errors shown in sandbox
if (validationErrors.length > 0) {
  return <div className="p-2 bg-destructive/10">
    {validationErrors.map(error => (
      <div key={error}>{error}</div>
    ))}
  </div>
}
```

### Form Validation Errors

```typescript
// React Hook Form handles field-level errors
{errors.title && (
  <span className="text-destructive text-xs">
    {errors.title.message}
  </span>
)}
```

---

## Extensibility & Scalability

### Adding New Node Types

To add a new node type (e.g., "Decision Node"):

1. **Create node component** (`client/src/components/nodes/CustomNodes.tsx`)
   ```typescript
   export function DecisionNode({ data, selected }: NodeProps) {
     return <div>...</div>
   }
   ```

2. **Register in nodeTypes** (`client/src/pages/WorkflowDesigner.tsx`)
   ```typescript
   const nodeTypes = {
     ...
     decisionNode: DecisionNode,
   }
   ```

3. **Add to palette** (`client/src/lib/initialWorkflow.ts`)
   ```typescript
   export const nodeTypeDefinitions = {
     ...
     decisionNode: { label: 'Decision', icon: '◇', color: '#...' }
   }
   ```

4. **Create form** (`client/src/components/NodeEditor.tsx`)
   ```typescript
   {nodeType === 'decisionNode' && (
     <DecisionNodeForm nodeId={nodeId} data={node.data} />
   )}
   ```

### Adding New Features

- **Undo/Redo**: Add history middleware to Zustand
- **Export/Import**: Serialize nodes/edges to JSON
- **Templates**: Store workflow templates in localStorage
- **Persistence**: Connect to backend API
- **Collaboration**: Add WebSocket for real-time updates

---

## Testing Strategy

### Unit Tests (Recommended)

```typescript
// Test: Node validation
describe('validateWorkflow', () => {
  it('should error if no Start node', () => {
    const result = validateWorkflow(nodes, edges)
    expect(result).toContain('Start node required')
  })
})

// Test: Form submission
describe('TaskNodeForm', () => {
  it('should update node on submit', () => {
    const { getByRole } = render(<TaskNodeForm ... />)
    fireEvent.click(getByRole('button', { name: /save/i }))
    expect(updateNode).toHaveBeenCalled()
  })
})
```

### Integration Tests (Recommended)

```typescript
// Test: Full workflow creation
describe('Workflow Creation', () => {
  it('should create a complete workflow', () => {
    // 1. Drag nodes to canvas
    // 2. Connect nodes
    // 3. Edit node properties
    // 4. Test workflow
    // 5. Verify execution log
  })
})
```

### E2E Tests (Recommended)

```typescript
// Cypress/Playwright
describe('HR Workflow Designer', () => {
  it('should create and test a workflow', () => {
    cy.visit('/')
    cy.dragAndDrop('[data-node-type="taskNode"]', '.react-flow__pane')
    cy.get('[data-node-id="task-1"]').click()
    cy.get('input[name="title"]').type('New Task')
    cy.get('button[type="submit"]').click()
    cy.get('button').contains('Test Workflow').click()
    cy.get('.execution-log').should('contain', 'Executed')
  })
})
```

---

## Security Considerations

### Current Implementation

- **No authentication**: Not required for prototype
- **No backend**: No server-side vulnerabilities
- **Client-side only**: All processing in browser
- **No data persistence**: No database exposure

### Future Considerations

- **Input validation**: Zod schemas for all inputs
- **XSS prevention**: React's built-in escaping
- **CSRF protection**: If adding backend
- **Rate limiting**: If adding backend
- **Access control**: Role-based if adding auth

---

## Deployment Architecture

### Static Site Deployment

```
Source Code (GitHub)
    ↓
Build: pnpm build
    ↓
Output: dist/ folder
    ↓
Deploy to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static host
```

### Build Process

```bash
# Development
pnpm dev          # Vite dev server on :3000

# Production
pnpm build        # Build to dist/
pnpm preview      # Preview build locally

# Type checking
pnpm check        # TypeScript check
```

---

## Future Architecture Improvements

### Phase 2: Advanced Features

1. **Undo/Redo System**
   - Add history middleware to Zustand
   - Keyboard shortcuts (Cmd+Z, Cmd+Shift+Z)
   - Visual undo/redo buttons

2. **Export/Import**
   - JSON serialization
   - File download/upload
   - Workflow sharing

3. **Node Templates**
   - Pre-built workflow templates
   - Template library
   - Quick-start workflows

### Phase 3: Backend Integration

1. **Database Persistence**
   - Save workflows to database
   - Version control
   - Audit trail

2. **Real-time Collaboration**
   - WebSocket for live updates
   - Multi-user editing
   - Presence indicators

3. **Workflow Execution**
   - Trigger actual HR processes
   - Email notifications
   - Document generation
   - Status tracking

---

## Conclusion

This architecture balances:
- **Simplicity**: Easy to understand and modify
- **Scalability**: Ready for future features
- **Performance**: Optimized for smooth interactions
- **Maintainability**: Clean code and clear patterns
- **Extensibility**: Easy to add new node types and features

The modular design allows for incremental improvements without major refactoring.
