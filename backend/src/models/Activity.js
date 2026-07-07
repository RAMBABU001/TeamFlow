import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    action: {
  type: String,
enum: [
  "Task Created",
  "Task Updated",
  "Task Deleted",
  "Status Changed",
  "Priority Changed",
  "Assignee Changed",

  "Comment Added",
  "Comment Updated",
  "Comment Deleted",

  "Attachment Uploaded",
  "Attachment Deleted",

  "Task Completed",

  "RCA Added",
  "RCA Updated",
  "RCA Deleted",
],
  required: true,
},

    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Activity = mongoose.model(
  "Activity",
  activitySchema
);

export default Activity;