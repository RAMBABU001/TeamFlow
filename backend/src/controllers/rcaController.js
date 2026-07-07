import RCA from "../models/RCA.js";
import Notification from "../models/Notification.js";
import { logActivity } from "./activityController.js";

/*
====================================
Create RCA
====================================
*/

export const createRCA = async (req, res) => {

  try {

    const {
      task,
      rootCause,
      impact,
      resolution,
      preventiveAction,
    } = req.body;

    const rca = await RCA.create({
      task,
      rootCause,
      impact,
      resolution,
      preventiveAction,
      createdBy: req.user._id,
    });

    await logActivity({
      task,
      user: req.user._id,
      action: "RCA Added",
      description: "Root Cause Analysis added",
    });

    res.status(201).json({
      success: true,
      message: "RCA Created Successfully",
      rca,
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
Get Task RCA
====================================
*/

export const getTaskRCA = async (req, res) => {

  try {

    const rca = await RCA.find({
  task: req.params.taskId,
})
.populate("createdBy", "name email")
.populate("reviewedBy", "name email")
.sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      rca,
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
Update RCA
====================================
*/

export const updateRCA = async (req, res) => {

  try {

    const rca = await RCA.findById(req.params.id);

    if (!rca) {
      return res.status(404).json({
        success: false,
        message: "RCA not found",
      });
    }

    rca.rootCause =
      req.body.rootCause || rca.rootCause;

    rca.impact =
      req.body.impact || rca.impact;

    rca.resolution =
      req.body.resolution || rca.resolution;

    rca.preventiveAction =
      req.body.preventiveAction ||
      rca.preventiveAction;

    await rca.save();

    await Notification.create({

  user: rca.createdBy,

  title:
    status === "Approved"
      ? "RCA Approved"
      : "RCA Rejected",

  message:
    status === "Approved"
      ? "Your Root Cause Analysis has been approved."
      : `Your Root Cause Analysis has been rejected.\nReason: ${reviewComment}`,

});

    await logActivity({
      task: rca.task,
      user: req.user._id,
      action: "RCA Updated",
      description: "Root Cause Analysis updated",
    });

    res.status(200).json({
      success: true,
      message: "RCA Updated Successfully",
      rca,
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
Delete RCA
====================================
*/

export const deleteRCA = async (req, res) => {

  try {

    const rca = await RCA.findById(req.params.id);

    if (!rca) {
      return res.status(404).json({
        success: false,
        message: "RCA not found",
      });
    }

    await logActivity({
      task: rca.task,
      user: req.user._id,
      action: "RCA Deleted",
      description: "Root Cause Analysis deleted",
    });

    await RCA.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "RCA Deleted Successfully",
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
Review RCA
====================================
*/

export const reviewRCA = async (req, res) => {

  try {

    if (
      req.user.role !== "Admin" &&
      req.user.role !== "Project Manager"
    ) {

      return res.status(403).json({
        success: false,
        message: "Only Admin or Project Manager can review RCA",
      });

    }

    const {
      status,
      reviewComment,
    } = req.body;

    if (
      status !== "Approved" &&
      status !== "Rejected"
    ) {

      return res.status(400).json({
        success: false,
        message: "Invalid Review Status",
      });

    }

    if (
      status === "Rejected" &&
      !reviewComment?.trim()
    ) {

      return res.status(400).json({
        success: false,
        message: "Review comment is required",
      });

    }

    const rca = await RCA.findById(req.params.id);

    if (!rca) {

      return res.status(404).json({
        success: false,
        message: "RCA not found",
      });

    }

    rca.status = status;
    rca.reviewComment = reviewComment || "";
    rca.reviewedBy = req.user._id;
    rca.reviewedAt = new Date();

    await rca.save();

    await logActivity({
      task: rca.task,
      user: req.user._id,
      action: `RCA ${status}`,
      description:
        status === "Approved"
          ? "Root Cause Analysis approved"
          : "Root Cause Analysis rejected",
    });

    res.status(200).json({
      success: true,
      message: `RCA ${status} Successfully`,
      rca,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};