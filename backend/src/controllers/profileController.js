import User from "../models/User.js";
import bcrypt from "bcryptjs";
import cloudinary from "../config/cloudinary.js";

/*
====================================
Get My Profile
====================================
*/

export const getMyProfile = async (
  req,
  res
) => {

  try {

    const user = await User.findById(
      req.user._id
    ).select("-password");

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

/*
====================================
Update Profile
====================================
*/

export const updateProfile = async (
  req,
  res
) => {

  try {

    const user = await User.findById(
      req.user._id
    );

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }

    const {
      name,
      email,
    } = req.body;

    if (email && email !== user.email) {

      const emailExists =
        await User.findOne({
          email,
        });

      if (emailExists) {

        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });

      }

    }

    user.name = name || user.name;
    user.email = email || user.email;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile Updated Successfully",
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

/*
====================================
Change Password
====================================
*/

export const changePassword = async (
  req,
  res
) => {

  try {

    const {
      currentPassword,
      newPassword,
    } = req.body;

    const user = await User.findById(
      req.user._id
    );
    if (!user) {

  return res.status(404).json({
    success:false,
    message:"User not found"
  });

}

if (newPassword.length < 6) {

  return res.status(400).json({
    success:false,
    message:"Password must be at least 6 characters"
  });

}

    const isMatch =
      await bcrypt.compare(
        currentPassword,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });

    }

    const hashedPassword =
      await bcrypt.hash(
        newPassword,
        10
      );

    user.password = hashedPassword;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password Changed Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

/*
====================================
Upload Profile Photo
====================================
*/

export const uploadProfilePhoto = async (
  req,
  res
) => {

  try {

    if (!req.file) {

      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });

    }

    const user = await User.findById(
      req.user._id
    );

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }

    // Delete old profile photo if exists
    if (user.profilePublicId) {

      await cloudinary.uploader.destroy(
        user.profilePublicId
      );

    }

    const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result =
      await cloudinary.uploader.upload(
        base64,
        {
          folder: "TeamFlow/Profile",
        }
      );

    user.profileImage =
      result.secure_url;

    user.profilePublicId =
      result.public_id;

    await user.save();

    res.status(200).json({
      success: true,
      message:
        "Profile Photo Updated Successfully",
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Upload Failed",
    });

  }

};