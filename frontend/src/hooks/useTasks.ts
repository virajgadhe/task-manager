import { useCallback, useEffect, useState } from "react";
import { Task, TaskInput } from "../types/task";
import { taskApi, UpdateTaskData } from "../services/taskApi";

const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await taskApi.getAllTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to fetch tasks";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Create task
  const addTask = useCallback(async (taskData: TaskInput) => {
    try {
      setError(null);

      const newTask = await taskApi.createTask(taskData);
      setTasks((prev) => [...prev, newTask]);

      return newTask;
    } catch (e) {
      setError("Failed to create task");
      throw e;
    }
  }, []);

  // Update task (name / priority / done)
  const updateTask = useCallback(
    async (id: number, updates: UpdateTaskData) => {
      const previousTasks = [...tasks];

      // Optimistic update
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
      );

      try {
        setError(null);

        const updatedTask = await taskApi.updateTask(id, updates);

        setTasks((prev) =>
          prev.map((task) => (task.id === id ? updatedTask : task))
        );

        return updatedTask;
      } catch (e) {
        // Rollback on error
        setTasks(previousTasks);
        setError("Failed to update task");
        throw e;
      }
    },
    [tasks]
  );

  // Delete task
  const deleteTask = useCallback(
    async (id: number) => {
      const previousTasks = [...tasks];

      // Optimistic remove
      setTasks((prev) => prev.filter((task) => task.id !== id));

      try {
        await taskApi.deleteTask(id);
        setError(null);
        return true;
      } catch {
        // Rollback on error
        setTasks(previousTasks);
        setError("Failed to delete task");
        return false;
      }
    },
    [tasks]
  );

  // Toggle done status
  const toggleTask = useCallback(
    async (id: number) => {
      const task = tasks.find((t) => t.id === id);
      if (!task) return null;

      await updateTask(id, { done: !task.done });
    },
    [tasks, updateTask]
  );

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    refetch: fetchTasks
  };
};

export default useTasks;
