"use client";

import { useState } from "react";
import {
  DragDropProvider,
  useDraggable,
  useDroppable,
  DragOverlay,
} from "@dnd-kit/react";

// ─────────────────────────────────────────────
// Dummy Data
// ─────────────────────────────────────────────
const COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "✅ Done" },
];

const INITIAL_TASKS = [
  { id: "task-1", title: "Design homepage", column: "todo" },
  { id: "task-2", title: "Setup database", column: "todo" },
  { id: "task-3", title: "Write API docs", column: "in-progress" },
  { id: "task-4", title: "Fix login bug", column: "in-progress" },
  { id: "task-5", title: "Deploy to Vercel", column: "done" },
];

// ─────────────────────────────────────────────
// Draggable Task Card
// ─────────────────────────────────────────────
function TaskCard({ task }: { task: (typeof INITIAL_TASKS)[0] }) {
  const { ref, isDragging } = useDraggable({
    id: task.id,
    data: { task },
  });

  return (
    <div
      ref={ref}
      className={`
        cursor-grab rounded-lg border bg-white p-4 shadow-sm transition-all
        hover:shadow-md active:cursor-grabbing
        ${isDragging ? "opacity-30" : "opacity-100"}
      `}
    >
      <p className="font-medium text-gray-800">{task.title}</p>
      <p className="mt-1 text-xs text-gray-500">ID: {task.id}</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// Droppable Column
// ─────────────────────────────────────────────
function Column({
  column,
  tasks,
}: {
  column: (typeof COLUMNS)[0];
  tasks: typeof INITIAL_TASKS;
}) {
  const { ref, isDropTarget } = useDroppable({
    id: column.id,
    data: { column },
  });

  return (
    <div
      ref={ref}
      className={`
        flex min-h-[300px] flex-1 flex-col gap-3 rounded-xl border-2 p-4 transition-colors
        ${isDropTarget ? "border-blue-400 bg-blue-50" : "border-gray-200 bg-gray-50"}
      `}
    >
      <h2 className="mb-2 text-lg font-bold text-gray-700">
        {column.title}
        <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-sm text-gray-600">
          {tasks.length}
        </span>
      </h2>

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}

      {tasks.length === 0 && (
        <p className="mt-8 text-center text-sm text-gray-400">
          Drop tasks here
        </p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Main Board Component
// ─────────────────────────────────────────────
export default function KanbanBoard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeTask = tasks.find((t) => t.id === activeId);

  return (
    <DragDropProvider
      onDragStart={(event) => {
        setActiveId(event.operation.source?.id as string);
      }}
      onDragEnd={(event) => {
        setActiveId(null);

        if (event.canceled) return;

        const targetId = event.operation.target?.id as string;
        const sourceId = event.operation.source?.id as string;

        if (!targetId || !sourceId) return;

        // Target holo column, source holo task
        setTasks((prev) =>
          prev.map((task) =>
            task.id === sourceId ? { ...task, column: targetId } : task
          )
        );
      }}
    >
      <div className="mx-auto max-w-6xl p-6">
        <h1 className="mb-8 text-3xl font-bold text-gray-800">
          🎯 Kanban Board
        </h1>

        <div className="flex gap-6">
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              column={column}
              tasks={tasks.filter((t) => t.column === column.id)}
            />
          ))}
        </div>

        {/* Drag Overlay — drag er somoy jei item ta drag kortesi sheta er ekta copy dekhay */}
        <DragOverlay>
          {activeTask ? (
            <div className="rounded-lg border bg-white p-4 shadow-lg">
              <p className="font-medium text-gray-800">{activeTask.title}</p>
              <p className="mt-1 text-xs text-gray-500">ID: {activeTask.id}</p>
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DragDropProvider>
  );
}
