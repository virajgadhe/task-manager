import { Priority, Task } from "../types/task";
import api from "./api";

export type NewTaskData = Pick<Task, "name" | "priority">;

export type UpdateTaskData = {
  name?: string;
  priority?: Priority;
  done?: boolean;
};

export const taskApi = {
  getAllTasks: async () => {
    const response = await api.get("/tasks");
    return response.data.data;
  },

  getTask: async (id: number) => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (taskData: NewTaskData) => {
    const response = await api.post<Task>("/tasks", {
      ...taskData,
      priority: taskData.priority.toLowerCase()
    });
    return response.data;
  },

  updateTask: async (id: number, updatedTask: UpdateTaskData) => {
    const response = await api.put<Task>(`/tasks/${id}`, {
      ...updatedTask,
      priority: updatedTask.priority
        ? updatedTask.priority.toLowerCase()
        : undefined
    });
    return response.data;
  },

  deleteTask: async (id: number) => {
    await api.delete(`/tasks/${id}`);
  }
};
