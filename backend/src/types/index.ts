import { Request } from "express";

export const PRIORITIES = ["low", "medium", "high"] as const;

export type Priority = (typeof PRIORITIES)[number];

export type Task = {
  id: number;
  name: string;
  done: boolean;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
};

export type CreateTaskPayload = {
  name: string;
  priority: Priority;
  userId: number;
};

export type UpdateTaskPayload = {
  name?: string;
  priority?: Priority;
  done?: boolean;
};

export type User = {
  id: number;
  email: string;
  name: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
};

export type RegistrationPayload = {
  email: string;
  password: string;
  name: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export interface AuthRequest extends Request {
  userId?: number;
}
