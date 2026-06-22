# Todo App Specification

## Goal
Build a fully functional, polished todo app using React 18 + TypeScript + Vite + Tailwind CSS with localStorage persistence.

## Tech Stack
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS v3 (styling)
- localStorage (persistence)
- No external state management library (use React state + custom hook)

## Files & Structure

### Config / Scaffold
- `package.json` — dependencies, scripts
- `vite.config.ts` — Vite config
- `tsconfig.json` — TypeScript config
- `tailwind.config.js` — Tailwind config
- `postcss.config.js` — PostCSS config
- `index.html` — HTML entry point

### Source
- `src/main.tsx` — React DOM render entry
- `src/index.css` — Tailwind directives + global styles
- `src/types.ts` — `Todo` interface
- `src/hooks/useLocalStorage.ts` — Generic localStorage hook with JSON parse/stringify
- `src/App.tsx` — Main app: state, handlers, layout
- `src/components/TodoForm.tsx` — Input + add button
- `src/components/TodoList.tsx` — Renders list of TodoItems
- `src/components/TodoItem.tsx` — Single todo row (checkbox, text, delete)
- `src/components/TodoFilters.tsx` — All / Active / Completed filter buttons
- `src/components/TodoStats.tsx` — Items left count + clear completed

## Behavior Spec

### Todo Type
```ts
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}
```

### Features
1. **Add todo**: Input field + button. Enter key also submits. Empty input is ignored.
2. **Toggle complete**: Click checkbox to mark done/ undone.
3. **Delete todo**: Click delete button (trash icon) to remove.
4. **Filter**: Buttons for All / Active / Completed. Default is All.
5. **Clear completed**: Button to remove all completed todos at once.
6. **Items left counter**: Shows count of active (incomplete) todos.
7. **Persistence**: All changes sync to localStorage under key `"todos"`. Load on mount.
8. **Empty state**: Friendly message when no todos match current filter.

### UX Details
- Smooth transitions on add / remove / toggle (optional Tailwind transitions)
- Completed todos have strikethrough text + muted color
- Input is focused on mount
- Responsive layout (max-width container centered)
- Accessible: labels, aria-pressed on filter buttons

### localStorage Hook Requirements
- Accepts key and initial value
- Syncs state to localStorage on every change
- Parses JSON on read, stringifies on write
- Handles JSON parse errors gracefully (fallback to initial value)
- Prerequisite for App.tsx

## Acceptance Criteria
1. `npm install` completes without errors
2. `npm run dev` starts the dev server
3. `npm run build` produces a successful build
4. Can add, toggle, delete todos in the UI
5. Filtering works (All / Active / Completed)
6. "Clear completed" removes only completed todos
7. Refreshing the page restores todos from localStorage
8. Empty input is rejected (no blank todos)
9. Responsive layout works on mobile and desktop widths
