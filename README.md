# React CRUD POC

A small React app for learning the basics: a task manager with Create, Read, Update and Delete.
Data lives in the browser's `localStorage`, so there is no backend.

## Run

```bash
npm install
npm run dev
```

Needs Node 18 or newer.

## Concepts covered

| Concept | Where |
| --- | --- |
| Components and props | `src/components/` |
| `useState` (form fields, edit mode) | `TaskForm.jsx`, `App.jsx` |
| `useEffect` and a custom hook | `src/useLocalStorage.js` |
| Controlled inputs | `TaskForm.jsx` |
| Lists and keys | `TaskList.jsx` |
| Lifting state up | `App.jsx` owns the tasks |
| CRUD | `addTask`, `updateTask`, `deleteTask` in `App.jsx` |
