'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Task, TodoItem, ColumnId, Priority } from '@/types';
import { generateId } from '@/lib/utils';

const STORAGE_KEY = 'vibe-board-data';

interface BoardData {
  tasks: Task[];
  todos: TodoItem[];
  notes: string;
}

const initialData: BoardData = {
  tasks: [],
  todos: [],
  notes: '',
};

export function useBoard() {
  const [data, setData] = useLocalStorage<BoardData>(STORAGE_KEY, initialData);

  // Task operations
  const addTask = useCallback((title: string, column: ColumnId = 'todo', priority: Priority = 'none') => {
    const newTask: Task = {
      id: generateId(),
      title,
      column,
      priority,
      createdAt: Date.now(),
      order: Date.now(),
    };
    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
  }, [setData]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === id ? { ...task, ...updates } : task
      ),
    }));
  }, [setData]);

  const deleteTask = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task.id !== id),
    }));
  }, [setData]);

  const moveTask = useCallback((taskId: string, newColumn: ColumnId, newOrder?: number) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === taskId
          ? { ...task, column: newColumn, order: newOrder ?? Date.now() }
          : task
      ),
    }));
  }, [setData]);

  const reorderTasks = useCallback((tasks: Task[]) => {
    setData(prev => ({
      ...prev,
      tasks,
    }));
  }, [setData]);

  // Todo operations
  const addTodo = useCallback((text: string) => {
    const newTodo: TodoItem = {
      id: generateId(),
      text,
      completed: false,
    };
    setData(prev => ({
      ...prev,
      todos: [...prev.todos, newTodo],
    }));
  }, [setData]);

  const toggleTodo = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      todos: prev.todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  }, [setData]);

  const deleteTodo = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      todos: prev.todos.filter(todo => todo.id !== id),
    }));
  }, [setData]);

  const promoteTodoToTask = useCallback((todoId: string) => {
    const todo = data.todos.find(t => t.id === todoId);
    if (!todo) return;

    // Add as task and remove from todos
    const newTask: Task = {
      id: generateId(),
      title: todo.text,
      column: 'todo',
      priority: 'none',
      createdAt: Date.now(),
      order: Date.now(),
    };

    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
      todos: prev.todos.filter(t => t.id !== todoId),
    }));
  }, [data.todos, setData]);

  // Notes operations
  const updateNotes = useCallback((notes: string) => {
    setData(prev => ({
      ...prev,
      notes,
    }));
  }, [setData]);

  return {
    tasks: data.tasks,
    todos: data.todos,
    notes: data.notes,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks,
    addTodo,
    toggleTodo,
    deleteTodo,
    promoteTodoToTask,
    updateNotes,
  };
}
