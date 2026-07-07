import express from "express";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  myTasks,
  getProjectTasks,
} from "../controllers/taskController.js";

const router = express.Router();

// Create Task
router.post(
  "/",
  protect,
  authorize("Admin", "Project Manager"),
  createTask
);

// Get All Tasks
router.get(
  "/",
  protect,
  getTasks
);

// My Tasks
router.get(
  "/my",
  protect,
  myTasks
);

// Tasks By Project
router.get(
  "/project/:projectId",
  protect,
  getProjectTasks
);

// Single Task
router.get(
  "/:id",
  protect,
  getTaskById
);

// Update Task
router.put(
  "/:id",
  protect,
  authorize(
    "Admin",
    "Project Manager",
    "Developer",
    "Tester"
  ),
  updateTask
);

// Delete Task
router.delete(
  "/:id",
  protect,
  authorize(
    "Admin",
    "Project Manager"
  ),
  deleteTask
);

export default router;