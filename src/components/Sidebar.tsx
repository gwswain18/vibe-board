'use client';

import { TodoItem } from '@/types';
import { TodoList } from './TodoList';
import { Notes } from './Notes';

interface SidebarProps {
  todos: TodoItem[];
  notes: string;
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onPromoteToTask: (id: string) => void;
  onUpdateNotes: (notes: string) => void;
}

export function Sidebar({
  todos,
  notes,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onPromoteToTask,
  onUpdateNotes,
}: SidebarProps) {
  return (
    <aside className="flex flex-col w-72 min-w-72 bg-[#141414] border-l border-[#262626]">
      <div className="flex-1 min-h-0 border-b border-[#262626]">
        <TodoList
          todos={todos}
          onAddTodo={onAddTodo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          onPromoteToTask={onPromoteToTask}
        />
      </div>
      <div className="flex-1 min-h-0">
        <Notes notes={notes} onUpdateNotes={onUpdateNotes} />
      </div>
    </aside>
  );
}
