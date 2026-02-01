import { body, param, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";
import { PRIORITIES } from "../types";

// Common validation for task name

const taskNameValidator = body("name")
  .exists({ checkFalsy: true })
  .withMessage("Name is required")
  .bail()
  .isString()
  .withMessage("Name must be a string")
  .bail()
  .trim()
  .isLength({ min: 1, max: 200 })
  .withMessage("Name must be between 1 and 200 characters");

// Validation rules for creating a task

export const createTaskRules = [
  taskNameValidator,

  body("priority")
    .optional()
    .isIn(PRIORITIES)
    .withMessage("Priority must be low, medium, or high")
];

// Validation rules for updating a task

export const updateTaskRules = [
  param("id").isInt().withMessage("Task id must be a number"),

  body("name")
    .optional()
    .isString()
    .withMessage("Name must be a string")
    .bail()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage("Name must be between 1 and 200 characters"),

  body("priority")
    .optional()
    .isIn(PRIORITIES)
    .withMessage("Priority must be low, medium, or high"),

  body("done").optional().isBoolean().withMessage("Done must be a boolean")
];

// Common validation result handler

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array()
    });
  }

  next();
};
