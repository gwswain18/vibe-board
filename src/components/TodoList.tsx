'use client';

import { useState } from 'react';
import { TodoItem } from '@/types';
import { Check, Plus, ArrowRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TodoListProps {
  todos: TodoItem[];
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onPromoteToTask: (id: string) => void;
}

export function TodoList({
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onPromoteToTask,
}: TodoListProps) {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      onAddTodo(newTodo.trim());
      setNewTodo('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-sm font-medium text-[#a1a1a1] px-3 py-2 border-b border-[#262626]">
        Quick Tasks
      </h3>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="group flex items-center gap-2 px-2 py-1.5 rounded hover:bg-[#1a1a1a] transition-colors"
          >
            <button
              onClick={() => onToggleTodo(todo.id)}
              className={cn(
                'flex items-center justify-center w-4 h-4 rounded border transition-colors',
                todo.completed
                  ? 'bg-[#3b82f6] border-[#3b82f6] text-white'
                  : 'border-[#404040] hover:border-[#525252]'
              )}
            >
              {todo.completed && <Check size={12} />}
            </button>
            <span
              className={cn(
                'flex-1 text-sm truncate',
                todo.completed ? 'text-[#525252] line-through' : 'text-[#e5e5e5]'
              )}
            >
              {todo.text}
            </span>
            <button
              onClick={() => onPromoteToTask(todo.id)}
              className="opacity-0 group-hover:opacity-100 text-[#525252] hover:text-[#3b82f6] transition-opacity"
              title="Move to kanban"
            >
              <ArrowRight size={14} />
            </button>
            <button
              onClick={() => onDeleteTodo(todo.id)}
              className="opacity-0 group-hover:opacity-100 text-[#525252] hover:text-[#ef4444] transition-opacity"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-2 border-t border-[#262626]">
        <div className="flex items-center gap-2">
          <Plus size={16} className="text-[#525252]" />
          <input
            type="text"
            value={newTodo}
            onChange={e => setNewTodo(e.target.value)}
            placeholder="Add quick task..."
            className="flex-1 bg-transparent text-sm text-[#e5e5e5] placeholder-[#525252] focus:outline-none"
          />
        </div>
      </form>
    </div>
  );
}
