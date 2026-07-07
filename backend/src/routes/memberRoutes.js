import express from "express";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

import {
  createMember,
  getMembers,
  updateMember,
  deleteMember,
} from "../controllers/memberController.js";

const router = express.Router();

// Get Members
router.get(
  "/",
  protect,
  getMembers
);

// Add Member
router.post(
  "/",
  protect,
  authorize("Admin", "Project Manager"),
  createMember
);

router.put(
  "/:id",
  protect,
  authorize("Admin", "Project Manager"),
  updateMember
);

router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  deleteMember
);

export default router;