import { NextFunction, Response } from "express";
import * as TaskModel from "../models/taskModel";
import { AuthRequest, Task } from "../types";

const sortableFields: readonly (keyof Task)[] = ["name", "priority", "done"];

const sendTaskNotFound = (res: Response) => {
  return res.status(404).json({ message: "Task not found" });
};

const ensureIsAuthenticated = (req: AuthRequest, res: Response) => {
  if (!req.userId) {
    res.status(401).json({ message: "Not authenticated" });
    return false;
  }
  return true;
};

// GET /api/tasks/:id - only one task
export const getTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const { id } = req.params;
    const task = await TaskModel.getTaskById(Number(id), req.userId!);

    if (!task) {
      return sendTaskNotFound(res);
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks (LIST + FILTER + SEARCH + PAGINATION)
export const getTasks = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    let tasks = await TaskModel.getAllTasksByUserId(req.userId!);

    await new Promise((resolve) => setTimeout(resolve, 500));

    const {
      q,
      priority,
      done,
      sortBy,
      order = "asc",
      page = "1",
      limit = "10"
    } = req.query;

    // Search
    if (q && typeof q === "string") {
      tasks = tasks.filter((task) =>
        task.name.toLowerCase().includes(q.toLowerCase())
      );
    }

    // Filter by priority
    if (priority && typeof priority === "string") {
      tasks = tasks.filter((task) => task.priority === priority);
    }

    // Filter by done
    if (done === "true" || done === "false") {
      tasks = tasks.filter((task) => task.done === (done === "true"));
    }

    // Sorting
    if (sortBy && typeof sortBy === "string") {
      if (sortableFields.includes(sortBy as keyof Task)) {
        const key = sortBy as keyof Task;

        tasks.sort((a, b) => {
          if (order === "desc") {
            return a[key] < b[key] ? 1 : -1;
          }
          return a[key] > b[key] ? 1 : -1;
        });
      }
    }

    // Pagination
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;

    res.json({
      total: tasks.length,
      page: pageNum,
      limit: limitNum,
      data: tasks.slice(start, end)
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/tasks - Create a task
export const createTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const newTask = await TaskModel.createTask(req.body, req.userId!);
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

// PUT /api/tasks/:id - Update a task
export const updateTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const { id } = req.params;
    const updatedTask = await TaskModel.updateTask(
      Number(id),
      req.userId!,
      req.body
    );
    if (!updatedTask) {
      return sendTaskNotFound(res);
    }

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const toggleTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const { id } = req.params;
    const task = await TaskModel.toggleTaskDone(Number(id), req.userId!);

    if (!task) {
      return sendTaskNotFound(res);
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id = Delete a task
export const deleteTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const { id } = req.params;
    const deleted = await TaskModel.deleteTask(Number(id), req.userId!);
    if (!deleted) {
      return sendTaskNotFound(res);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const getTaskStats = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const tasks = await TaskModel.getAllTasksByUserId(req.userId!);
    const total = tasks.length;
    const done = tasks.filter((task) => task.done).length;
    const active = total - done;

    res.json({ total, active, done });
  } catch (error) {
    next(error);
  }
};
