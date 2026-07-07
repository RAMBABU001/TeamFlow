import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  getNotifications,
  markAsRead,
} from "../controllers/notificationController.js";

const router = express.Router();

/*
====================================
Get Notifications
====================================
*/

router.get(
  "/",
  protect,
  getNotifications
);

/*
====================================
Mark Notification As Read
====================================
*/

router.put(
  "/:id/read",
  protect,
  markAsRead
);

export default router;