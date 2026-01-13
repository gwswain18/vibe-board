export type ColumnId = 'todo' | 'in-progress' | 'complete';

export type Priority = 'low' | 'medium' | 'high' | 'none';

export const PRIORITIES: { id: Priority; label: string; color: string }[] = [
  { id: 'none', label: 'None', color: 'transparent' },
  { id: 'low', label: 'Low', color: '#22c55e' },
  { id: 'medium', label: 'Medium', color: '#eab308' },
  { id: 'high', label: 'High', color: '#ef4444' },
];

export interface Task {
  id: string;
  title: string;
  column: ColumnId;
  priority: Priority;
  createdAt: number;
  order: number;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface AppState {
  tasks: Task[];
  todos: TodoItem[];
  notes: string;
}

export interface Column {
  id: ColumnId;
  title: string;
}

export const COLUMNS: Column[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'complete', title: 'Complete' },
];
