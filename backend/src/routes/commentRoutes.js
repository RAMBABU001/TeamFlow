import express from "express";

import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/*
====================================
Add Comment
====================================
*/
router.post(
  "/",
  protect,
  createComment
);

/*
====================================
Get Task Comments
====================================
*/
router.get(
  "/task/:taskId",
  protect,
  getComments
);

/*
====================================
Update Comment
====================================
*/
router.put(
  "/:id",
  protect,
  updateComment
);

/*
====================================
Delete Comment
====================================
*/
router.delete(
  "/:id",
  protect,
  deleteComment
);

export default router;