/// <reference types="jest" />

import { Request, Response, NextFunction } from "express";
import * as TasksController from "../controllers/tasksController";
import * as TaskModel from "../models/taskModel";

jest.mock("../models/taskModel");

const mockResponse = (): Response => {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext: NextFunction = jest.fn();

describe("TasksController unit tests", () => {
  describe("getTask", () => {
    it("returns task when task exists", async () => {
      const req = {
        params: { id: "1" }
      } as unknown as Request;

      const res = mockResponse();

      (TaskModel.getTaskById as jest.Mock).mockResolvedValue({
        id: 1,
        name: "Test task",
        done: false,
        priority: "low",
        createdAt: "",
        updatedAt: ""
      });

      await TasksController.getTask(req, res, mockNext);

      expect(res.json).toHaveBeenCalled();
    });

    it("returns 404 when task does not exist", async () => {
      const req = {
        params: { id: "999" }
      } as unknown as Request;

      const res = mockResponse();

      (TaskModel.getTaskById as jest.Mock).mockResolvedValue(null);

      await TasksController.getTask(req, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe("createTask", () => {
    it("returns 201 when task is created", async () => {
      const req = {
        body: { name: "New task", priority: "low" }
      } as Request;

      const res = mockResponse();

      (TaskModel.createTask as jest.Mock).mockResolvedValue({
        id: 1,
        name: "New task",
        done: false,
        priority: "low",
        createdAt: "",
        updatedAt: ""
      });

      await TasksController.createTask(req, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalled();
    });
  });

  describe("updateTask", () => {
    it("returns updated task when task exists", async () => {
      const req = {
        params: { id: "1" },
        body: { name: "Updated task" }
      } as unknown as Request;

      const res = mockResponse();

      (TaskModel.updateTask as jest.Mock).mockResolvedValue({
        id: 1,
        name: "Updated task",
        done: false,
        priority: "low",
        createdAt: "",
        updatedAt: ""
      });

      await TasksController.updateTask(req, res, mockNext);

      expect(res.json).toHaveBeenCalled();
    });

    it("returns 404 when task does not exist", async () => {
      const req = {
        params: { id: "999" },
        body: {}
      } as unknown as Request;

      const res = mockResponse();

      (TaskModel.updateTask as jest.Mock).mockResolvedValue(null);

      await TasksController.updateTask(req, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe("getTasks", () => {
    it("returns list of tasks", async () => {
      (TaskModel.getAllTasks as jest.Mock).mockResolvedValue([]);

      const req = { query: {} } as Request;
      const res = mockResponse();

      await TasksController.getTasks(req, res, mockNext);

      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({ data: [] })
      );
    });
  });

  describe("toggleTask", () => {
    it("returns toggled task when task exists", async () => {
      (TaskModel.toggleTaskDone as jest.Mock).mockResolvedValue({
        id: 1,
        done: true
      });

      const req = { params: { id: "1" } } as unknown as Request;
      const res = mockResponse();

      await TasksController.toggleTask(req, res, mockNext);

      expect(res.json).toHaveBeenCalled();
    });

    it("returns 404 when task does not exist", async () => {
      (TaskModel.toggleTaskDone as jest.Mock).mockResolvedValue(null);

      const req = { params: { id: "999" } } as unknown as Request;
      const res = mockResponse();

      await TasksController.toggleTask(req, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe("deleteTask", () => {
    it("returns 204 when task is deleted", async () => {
      (TaskModel.deleteTask as jest.Mock).mockResolvedValue(true);

      const req = { params: { id: "1" } } as unknown as Request;
      const res = mockResponse();

      await TasksController.deleteTask(req, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(204);
    });

    it("returns 404 when task does not exist", async () => {
      (TaskModel.deleteTask as jest.Mock).mockResolvedValue(false);

      const req = { params: { id: "999" } } as unknown as Request;
      const res = mockResponse();

      await TasksController.deleteTask(req, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe("getTaskStats", () => {
    it("returns task statistics", async () => {
      (TaskModel.getAllTasks as jest.Mock).mockResolvedValue([
        { done: true },
        { done: false }
      ]);

      const req = {} as Request;
      const res = mockResponse();

      await TasksController.getTaskStats(req, res, mockNext);

      expect(res.json).toHaveBeenCalledWith({
        total: 2,
        active: 1,
        done: 1
      });
    });
  });

  describe("error handling", () => {
    it("calls next when model throws error", async () => {
      const error = new Error("DB error");

      (TaskModel.getTaskById as jest.Mock).mockRejectedValue(error);

      const req = { params: { id: "1" } } as unknown as Request;
      const res = mockResponse();
      const next = jest.fn();

      await TasksController.getTask(req, res, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
