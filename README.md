# Contract Management Platform (Frontend)

## About the Project
This project is a frontend contract management system created as part of an assignment.  
The focus of the project is to implement the required functionality in a clean and understandable way, without adding unnecessary features.

The application allows users to create contract templates (blueprints), generate contracts from them, and manage contracts through a defined lifecycle.

The project is frontend-only and uses browser localStorage for data persistence.

 ---

## Technologies Used
- React (Vite)
- TypeScript
- React Router
- Context API
- CSS

---

## Features Implemented

### Blueprint Creation
- Users can create contract blueprints
- Each blueprint can contain multiple fields
- Supported field types:
  - Text
  - Date
  - Checkbox
  - Signature

### Contract Creation
- Contracts are created using existing blueprints
- All fields from the blueprint are copied into the contract
- Each contract is independent after creation

### Contract Lifecycle
Contracts follow a fixed lifecycle:
CREATED -> APPROVED -> SENT -> SIGNED -> LOCKED
CREATED -> REVOKED
SENT -> REVOKED

### Rules followed:
- Lifecycle steps cannot be skipped
- Locked contracts cannot be edited
- Revoked contracts cannot continue further

### Dashboard
- Displays all contracts in a table
- Shows contract status and creation time
- Allows valid lifecycle transitions

### Contract Details
- Individual contract view
- Field values can be filled by the user
- Values are saved and persist after refresh
- Fields become read-only once a contract is locked or revoked

---

## State Management
- React Context API is used for state management
- Separate contexts are used for blueprints and contracts
- All data is stored in browser localStorage

---

## Project Structure

 ```txt
src/
 pages/        # Application pages
 store/        # Context stores
 types/        # TypeScript interfaces
 utils/        # Lifecycle rules
 styles/       # External CSS
 App.tsx
 main.tsx
```
---

## Accessibility
- All inputs have associated labels
- Semantic HTML is used
- Basic accessibility warnings were addressed

---

## How to Run
```bash
npm install
npm run dev
http://localhost:5173
```
---

## Assumptions
- Single-user application
- No authentication required
- No backend or API integration
- Lifecycle integrity is prioritized over extra features

## Limitations
- No backend persistence
- No deletion or undo functionality
- No drag-and-drop field placement
- Basic UI styling only (visual polish not prioritized)

---

## Author
Built as part of a frontend engineering assignment to demonstrate core concepts such as state management, lifecycle control, and clean code structure.