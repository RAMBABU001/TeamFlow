import express from "express";

import {
  uploadAttachment,
  getAttachments,
  deleteAttachment,
} from "../controllers/attachmentController.js";

import upload from "../middleware/upload.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/*
====================================
Upload Attachment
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
  upload.single("file"),
  uploadAttachment
);

/*
====================================
Get Task Attachments
====================================
*/
router.get(
  "/task/:taskId",
  protect,
  getAttachments
);

/*
====================================
Delete Attachment
====================================
*/
router.delete(
  "/:id",
  protect,
  authorize(
    "Admin",
    "Project Manager"
  ),
  deleteAttachment
);

export default router;