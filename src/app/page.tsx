'use client';

import { useBoard } from '@/hooks/useBoard';
import { KanbanBoard } from '@/components/KanbanBoard';
import { Sidebar } from '@/components/Sidebar';

export default function Home() {
  const {
    tasks,
    todos,
    notes,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
    addTodo,
    toggleTodo,
    deleteTodo,
    promoteTodoToTask,
    updateNotes,
  } = useBoard();

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="flex items-center px-4 h-12 border-b border-[#262626]">
        <h1 className="text-base font-medium text-[#e5e5e5]">Vibe Board</h1>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 min-h-0">
        {/* Kanban Board */}
        <main className="flex-1 overflow-hidden">
          <KanbanBoard
            tasks={tasks}
            onAddTask={addTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            onReorderTasks={reorderTasks}
          />
        </main>

        {/* Sidebar */}
        <Sidebar
          todos={todos}
          notes={notes}
          onAddTodo={addTodo}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onPromoteToTask={promoteTodoToTask}
          onUpdateNotes={updateNotes}
        />
      </div>
    </div>
  );
}
