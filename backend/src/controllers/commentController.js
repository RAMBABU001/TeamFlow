import Comment from "../models/Comment.js";
import { logActivity } from "./activityController.js";

/*
====================================
Add Comment
====================================
*/
export const createComment = async (req, res) => {
  try {

    const { comment, taskId } = req.body;

    if (!comment || !taskId) {
      return res.status(400).json({
        success: false,
        message: "Comment and Task are required",
      });
    }

    const newComment = await Comment.create({
      comment,
      task: taskId,
      user: req.user._id,
    });

   const populatedComment = await Comment.findById(
  newComment._id
).populate("user", "name email");

await logActivity({
  task: taskId,
  user: req.user._id,
  action: "Comment Added",
  description: comment,
});

res.status(201).json({
  success: true,
  message: "Comment Added Successfully",
  comment: populatedComment,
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
Get Task Comments
====================================
*/
export const getComments = async (req, res) => {
  try {

    const comments = await Comment.find({
      task: req.params.taskId,
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      comments,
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
Update Comment
====================================
*/
export const updateComment = async (req, res) => {
  try {

    const comment = await Comment.findById(
      req.params.id
    );

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (
      comment.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    comment.comment = req.body.comment;
    comment.isEdited = true;

    await comment.save();

    res.status(200).json({
      success: true,
      message: "Comment Updated Successfully",
      comment,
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
Delete Comment
====================================
*/
export const deleteComment = async (req, res) => {
  try {

    const comment = await Comment.findById(
      req.params.id
    );

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (
      comment.user.toString() !== req.user._id.toString() &&
      req.user.role !== "Admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Comment Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};