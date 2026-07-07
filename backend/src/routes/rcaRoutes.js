import express from "express";

import {
  createRCA,
  getTaskRCA,
  updateRCA,
  deleteRCA,
  reviewRCA,
} from "../controllers/rcaController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/*
====================================
Create RCA
====================================
*/

router.post(
  "/",
  protect,
  authorize(
    "Admin",
    "Project Manager",
    "Developer",
    "Tester"
  ),
  createRCA
);

/*
====================================
Get RCA By Task
====================================
*/

router.get(
  "/task/:taskId",
  protect,
  getTaskRCA
);

/*
====================================
Update RCA
====================================
*/

router.put(
  "/:id",
  protect,
  authorize(
    "Admin",
    "Project Manager"
  ),
  updateRCA
);

/*
====================================
Delete RCA
====================================
*/

router.delete(
  "/:id",
  protect,
  authorize(
    "Admin",
    "Project Manager"
  ),
  deleteRCA
);

/*
====================================
Review RCA
====================================
*/

router.put(
  "/review/:id",
  protect,
  authorize(
    "Admin",
    "Project Manager"
  ),
  reviewRCA
);

export default router;