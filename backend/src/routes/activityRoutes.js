import express from "express";

import {
  getTaskActivities,
  deleteActivity,
} from "../controllers/activityController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/*
====================================
Get Activities By Task
====================================
*/

router.get(
  "/task/:taskId",
  protect,
  getTaskActivities
);

/*
====================================
Delete Activity
(Admin Only)
====================================
*/

router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteActivity
);

export default router;