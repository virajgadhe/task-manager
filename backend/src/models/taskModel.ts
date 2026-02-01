import prisma from "../config/prisma";
import { CreateTaskPayload, Task, UpdateTaskPayload } from "../types";

// Get all tasks for a user
export const getAllTasksByUserId = async (userId: number): Promise<Task[]> => {
  try {
    return await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
};

// Get task by id for a user
export const getTaskById = async (
  id: number,
  userId: number
): Promise<Task | null> => {
  return prisma.task.findFirst({
    where: { id, userId }
  });
};

//Create task
export const createTask = async (
  taskData: CreateTaskPayload,
  userId: number
): Promise<Task> => {
  try {
    return await prisma.task.create({
      data: {
        name: taskData.name,
        priority: taskData.priority,
        userId
      }
    });
  } catch (error) {
    console.error("Error creating task:", error);
    throw error;
  }
};

//Update task
export const updateTask = async (
  id: number,
  userId: number,
  updatedTask: UpdateTaskPayload
): Promise<Task | null> => {
  try {
    const task = await prisma.task.findFirst({
      where: { id, userId }
    });

    if (!task) return null;

    return await prisma.task.update({
      where: { id },
      data: updatedTask
    });
  } catch (error) {
    console.error(`Error updating task with id ${id}:`, error);
    return null;
  }
};

//Delete task
export const deleteTask = async (
  id: number,
  userId: number
): Promise<boolean> => {
  try {
    const result = await prisma.task.deleteMany({
      where: { id, userId }
    });

    return result.count > 0;
  } catch (error) {
    console.error(`Error deleting task with id ${id}:`, error);
    return false;
  }
};

export const toggleTaskDone = async (
  id: number,
  userId: number
): Promise<Task | null> => {
  try {
    const task = await prisma.task.findFirst({
      where: { id, userId }
    });

    if (!task) return null;

    return await prisma.task.update({
      where: { id },
      data: {
        done: !task.done
      }
    });
  } catch (error) {
    console.error(`Error toggling task with id ${id}:`, error);
    return null;
  }
};
