import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import {
  getUsers,
  getTheme,
  updateTheme,
} from "../controllers/userController.js";
const router = express.Router();

router.get("/", protect, getUsers);
router.get(
  "/theme",
  protect,
  getTheme
);

router.put(
  "/theme",
  protect,
  updateTheme
);
export default router;