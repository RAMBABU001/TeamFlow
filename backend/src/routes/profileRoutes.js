import express from "express";

import {
  getMyProfile,
  updateProfile,
  changePassword,
  uploadProfilePhoto,
} from "../controllers/profileController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

import upload from "../middleware/upload.js";
const router = express.Router();

/*
====================================
Get My Profile
====================================
*/

router.get(
  "/",
  protect,
  getMyProfile
);

/*
====================================
Update Profile
====================================
*/

router.put(
  "/",
  protect,
  updateProfile
);

/*
====================================
Change Password
====================================
*/

router.put(
  "/password",
  protect,
  changePassword
);

/*
====================================
Upload Profile Photo
====================================
*/

router.put(
  "/photo",
  protect,
  upload.single("photo"),
  uploadProfilePhoto
);

export default router;