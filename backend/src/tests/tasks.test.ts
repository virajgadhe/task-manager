/// <reference types="jest" />

import request from "supertest";
import express from "express";
import tasksRouter from "../routes/tasks";

const app = express();
app.use(express.json());
app.use("/api/tasks", tasksRouter);

describe("Tasks API", () => {
  it("GET /api/tasks should return 200", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
  });

  it("GET /api/tasks/:id returns 404 when task does not exist", async () => {
    const res = await request(app).get("/api/tasks/999999");
    expect(res.status).toBe(404);
  });

  it("POST /api/tasks returns 400 when name is missing", async () => {
    const res = await request(app).post("/api/tasks").send({ priority: "low" });

    expect(res.status).toBe(400);
  });

  it("POST /api/tasks creates a task with valid input", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ name: "Test task", priority: "low" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Test task");
  });
});
