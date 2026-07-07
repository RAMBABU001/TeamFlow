import express from "express";

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get All Projects
router.get(
  "/",
  protect,
  getProjects
);

// Get Single Project
router.get(
  "/:id",
  protect,
  getProjectById
);

// Create Project
router.post(
  "/",
  protect,
  authorize("Admin", "Project Manager"),
  createProject
);

router.put(
  "/:id",
  protect,
  authorize("Admin", "Project Manager"),
  updateProject
);

router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteProject
);

export default router;