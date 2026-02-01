import { Task } from "../types/task";
import { useState } from "react";

const badgeClasses: Record<Task["priority"], string> = {
  low: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300",
  medium:
    "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300",
  high: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
};

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string, priority?: Task["priority"]) => void;
};

const priorityNames: Record<Task["priority"], string> = {
  low: "Low",
  medium: "Medium",
  high: "High"
};

const TaskItem = ({ task, onToggle, onDelete, onUpdate }: TaskItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.name);
  const [editPriority, setEditPriority] = useState<Task["priority"]>(
    task.priority
  );

  const handleSave = () => {
    if (editName.trim() === "") return;

    onUpdate(task.id, editName, editPriority);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(task.name);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  return (
    <div
      className={`
      flex flex-col sm:flex-row justify-between items-start sm:items-center
      border border-gray-300 dark:border-gray-600 rounded-lg p-4 mb-3 transition-colors
      ${task.done ? "opacity-40" : ""}
    `}
    >
      <div className="flex items-center gap-3">
        {isEditing ? (
          <>
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border px-2 py-1 rounded border-gray-300 dark:border-gray-600
              bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
            />
            <select
              value={editPriority}
              onChange={(e) =>
                setEditPriority(e.target.value as Task["priority"])
              }
              className="border px-2 py-1 rounded border-gray-300 dark:border-gray-600
              bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </>
        ) : (
          <>
            <h3
              className={`font-medium dark:text-white ${task.done ? "line-through" : ""}`}
              onDoubleClick={() => setIsEditing(true)}
            >
              {task.name}
            </h3>

            <span
              className={`
              px-2 py-1 rounded-full text-xs font-semibold
              ${badgeClasses[task.priority]}
            `}
            >
              {priorityNames[task.priority]}
            </span>
          </>
        )}
      </div>

      <div className="flex gap-2 mt-2 sm:mt-0">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onToggle(task.id)}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              {task.done ? "Undone" : "Done"}
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
