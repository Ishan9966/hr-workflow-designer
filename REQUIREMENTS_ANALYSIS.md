# HR Workflow Designer - Requirements Analysis

## Executive Summary
Build a **mini-HR Workflow Designer** prototype where HR admins can visually create and test internal workflows (onboarding, leave approval, document verification). The application must demonstrate React Flow expertise, modular architecture, and clean code practices.

---

## Functional Requirements

### 1. Workflow Canvas (React Flow)
A drag-and-drop canvas with the following node types:

#### Node Types
- **Start Node**: Workflow entry point
- **Task Node**: Human task (e.g., collect documents)
- **Approval Node**: Manager or HR approval step
- **Automated Step Node**: System-triggered actions (e.g., send email, generate PDF)
- **End Node**: Workflow completion

#### Canvas Actions
- Drag nodes from sidebar onto canvas
- Connect nodes with edges
- Select node to edit
- Delete nodes/edges
- Auto-validate basic constraints (Start Node must be first)

### 2. Node Editing / Configuration Forms
Each node type must have an editable "Node Form Panel" that appears when selected.

#### Start Node Fields
- Start title
- Optional metadata key-value pairs

#### Task Node Fields
- Title (required)
- Description
- Assignee (string input)
- Due date (text input or simple date field)
- Optional custom fields (key-value)

#### Approval Node Fields
- Title
- Approver role (e.g., "Manager", "HRBP", "Director")
- Auto-approve threshold (number)

#### Automated Step Node Fields
- Title
- Choose an action from mock API list
- Action parameters (dynamic based on mock action definition)

#### End Node Fields
- End message
- Summary flag (boolean toggle)

**Evaluation Focus**: Dynamic forms, controlled components, clean state handling, type safety, modularity.

### 3. Mock API Layer
Lightweight API layer (JSON Server, MSW, or local mocks) supporting:

#### GET /automations
Returns mock automated actions:
```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"] }
]
```

#### POST /simulate
Accepts workflow JSON and returns step-by-step execution result.

### 4. Workflow Testing / Sandbox Panel
A panel or modal that:
- Serializes the entire workflow graph
- Sends it to mock /simulate API
- Displays step-by-step execution log (basic text or timeline UI)
- Validates structure (missing connections, cycles)

### 5. Architecture Expectations
- Clean folder structure
- Separation of canvas logic, node logic, and API logic
- Reusable custom hooks
- Extensible abstractions for new node types
- Thoughtful component decomposition
- Form structure extensible to new node types
- Clear interfaces/types for workflow nodes

---

## Optional (Bonus) Features
- Export/Import workflow as JSON
- Node templates
- Undo/Redo
- Mini-map or zoom controls
- Workflow validation errors visually shown on nodes
- Auto-layout
- Node version history

---

## Design Requirements
- **Theme**: Dark theme (professional, modern)
- **Reference**: UI reference provided in PDF (not a strict spec, improvements encouraged)
- **Focus**: Architectural clarity and working functionality over pixel-perfect UI
- **Time-boxed**: 4-6 hours for prototype

---

## Tech Stack (Inferred)
- **Frontend**: React 19, TypeScript, Tailwind CSS 4, shadcn/ui
- **Canvas**: React Flow
- **Forms**: React Hook Form + Zod
- **State Management**: React Context or Zustand
- **Mock API**: MSW or JSON Server
- **Build**: Vite
- **Styling**: Dark theme with professional color palette

---

## Assessment Criteria
| Area | What We Look For |
|------|-----------------|
| React Flow proficiency | Custom nodes, positioning, edge management |
| React architecture | Hooks, context, components, folder structure |
| Complex form handling | Node forms, dynamic fields, validation |
| Mock API interaction | Data layer, async patterns, abstraction |
| Scalability | Is the solution extensible? |
| Communication | README, assumptions, design notes |
| Delivery speed | Can a senior engineer ship value fast? |

---

## Deliverables
1. Fully functional React application (Vite)
2. React Flow canvas with custom nodes
3. Node configuration/editing forms for each node type
4. Mock API integration
5. Workflow Test/Sandbox panel
6. Comprehensive README explaining architecture, design choices, and assumptions
7. No authentication or backend persistence required

---

## Design Philosophy
- **Professional Dark Theme**: Modern, sophisticated, suitable for enterprise HR tools
- **Clarity Over Decoration**: Clean UI that prioritizes usability and clarity
- **Responsive & Accessible**: Works across devices, keyboard navigable
- **Component-Driven**: Reusable, well-typed components
- **Performance-Focused**: Efficient rendering, smooth interactions

---

## Key Success Metrics
✅ Functional workflow canvas with all 5 node types  
✅ Editable node forms with validation  
✅ Mock API integration working  
✅ Workflow simulation/testing feature  
✅ Clean, modular architecture  
✅ TypeScript type safety throughout  
✅ Professional dark theme implementation  
✅ Comprehensive README with architecture explanation  
