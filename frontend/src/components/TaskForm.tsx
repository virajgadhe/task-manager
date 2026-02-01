import { TaskInput } from "../types/task";
import { useState, useRef } from "react";

type TaskFormProps = {
  onSubmit: (task: TaskInput) => Promise<void>;
};

export default function TaskForm({ onSubmit }: TaskFormProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [name, setName] = useState("");
  const [priority, setPriority] = useState<TaskInput["priority"]>("low");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsSaving(true);
    try {
      await onSubmit({ name, priority });
      setName("");
      setPriority("low");
      inputRef.current?.focus();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="bg-white dark:bg-gray-800 p-6 rounded-xl mb-6 shadow transition-colors">
      <h2 className="text-lg font-semibold mb-4 dark:text-white">
        Add New Task
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          ref={inputRef}
          type="text"
          placeholder="Task title..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="
          flex-1 px-3 py-2
          border border-gray-300 dark:border-gray-600
          rounded-md
          bg-white dark:bg-gray-700
          text-gray-800 dark:text-gray-100
          focus:outline-none focus:ring-2 focus:ring-blue-500
          dark:focus:ring-blue-400
          transition-colors"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskInput["priority"])}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600
          rounded-md
          bg-white dark:bg-gray-700
          text-gray-800 dark:text-gray-100
          focus:outline-none focus:ring-2 focus:ring-blue-500
          dark:focus:ring-blue-400
          transition-colors"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button
          type="submit"
          disabled={isSaving}
          className="
          bg-blue-500 dark:bg-blue-600
          text-white px-5 py-2 rounded-md
          disabled:opacity-60 disabled:cursor-not-allowed
          hover:bg-blue-600 dark:hover:bg-blue-700
          transition-colors"
        >
          {isSaving ? "Saving..." : "Add Task"}
        </button>
      </form>
    </section>
  );
}
