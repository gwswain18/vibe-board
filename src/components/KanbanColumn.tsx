'use client';

import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Task, ColumnId } from '@/types';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface KanbanColumnProps {
  id: ColumnId;
  title: string;
  tasks: Task[];
  onAddTask: (title: string, column: ColumnId) => void;
  onDeleteTask: (id: string) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
}

export function KanbanColumn({
  id,
  title,
  tasks,
  onAddTask,
  onDeleteTask,
  onUpdateTask,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle.trim(), id);
      setNewTaskTitle('');
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsAdding(false);
      setNewTaskTitle('');
    }
  };

  return (
    <div
      className={cn(
        'flex flex-col w-72 min-w-72 bg-[#141414] rounded-lg border border-[#262626]',
        isOver && 'border-[#3b82f6]/50'
      )}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#262626]">
        <h3 className="text-sm font-medium text-[#a1a1a1]">{title}</h3>
        <span className="text-xs text-[#525252]">{tasks.length}</span>
      </div>

      <div
        ref={setNodeRef}
        className="flex-1 p-2 space-y-2 overflow-y-auto min-h-[200px]"
      >
        <SortableContext
          items={tasks.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onUpdate={onUpdateTask}
            />
          ))}
        </SortableContext>
      </div>

      <div className="p-2 border-t border-[#262626]">
        {isAdding ? (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!newTaskTitle.trim()) {
                  setIsAdding(false);
                }
              }}
              placeholder="Task title..."
              className="w-full px-3 py-2 text-sm bg-[#0a0a0a] border border-[#262626] rounded-md text-[#e5e5e5] placeholder-[#525252] focus:outline-none focus:border-[#3b82f6]"
              autoFocus
            />
          </form>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-1 w-full px-2 py-1.5 text-sm text-[#525252] hover:text-[#a1a1a1] hover:bg-[#1a1a1a] rounded transition-colors"
          >
            <Plus size={16} />
            Add task
          </button>
        )}
      </div>
    </div>
  );
}
