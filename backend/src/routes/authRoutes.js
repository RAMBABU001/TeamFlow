import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
  forgotPassword,
  resetPassword,
  sendOTP,
  verifyOTP,
  updateProfile,
  changePassword
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/me", protect, getProfile);

router.post("/logout", logoutUser);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password/:token", resetPassword);

router.post("/send-otp", sendOTP);

router.post("/verify-otp", verifyOTP);

router.put("/update-profile", protect, updateProfile);

router.put("/change-password", protect, changePassword);

export default router;