import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    profileImage: {
  type: String,
  default: "",
},

profilePublicId: {
  type: String,
  default: "",
},

role: {
  type: String,
  enum: [
    "Admin",
    "Project Manager",
    "Developer",
    "Tester",
  ],
  default: "Developer",
},

theme: {
  type: String,
  enum: ["light", "dark"],
  default: "dark",
},

    isVerified: {
      type: Boolean,
      default: false,
    },

    otp: {
      type: String,
      default: "",
    },

    otpExpiry: {
      type: Date,
    },

    resetPasswordToken: {
      type: String,
      default: "",
    },

    resetPasswordExpiry: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;