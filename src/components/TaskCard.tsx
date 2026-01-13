'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task, Priority, PRIORITIES } from '@/types';
import { GripVertical, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

export function TaskCard({ task, onDelete, onUpdate }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const currentPriority = PRIORITIES.find(p => p.id === task.priority) || PRIORITIES[0];

  const cyclePriority = () => {
    const currentIndex = PRIORITIES.findIndex(p => p.id === task.priority);
    const nextIndex = (currentIndex + 1) % PRIORITIES.length;
    onUpdate(task.id, { priority: PRIORITIES[nextIndex].id });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-center gap-2 p-3 bg-[#141414] border border-[#262626] rounded-md',
        'hover:border-[#404040] transition-colors',
        isDragging && 'opacity-50 shadow-lg'
      )}
    >
      <button
        {...attributes}
        {...listeners}
        className="touch-none text-[#525252] hover:text-[#737373] cursor-grab active:cursor-grabbing"
      >
        <GripVertical size={16} />
      </button>

      {/* Priority indicator */}
      <button
        onClick={cyclePriority}
        className="flex-shrink-0 w-2 h-2 rounded-full transition-colors"
        style={{ backgroundColor: currentPriority.color }}
        title={`Priority: ${currentPriority.label} (click to change)`}
      />

      <span
        className="flex-1 text-sm text-[#e5e5e5] truncate cursor-text"
        onClick={() => {
          const newTitle = prompt('Edit task:', task.title);
          if (newTitle && newTitle.trim()) {
            onUpdate(task.id, { title: newTitle.trim() });
          }
        }}
      >
        {task.title}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 text-[#525252] hover:text-[#ef4444] transition-opacity"
      >
        <X size={14} />
      </button>
    </div>
  );
}
