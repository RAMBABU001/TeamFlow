import Activity from "../models/Activity.js";

/*
========================================
Reusable Activity Logger
========================================
*/

export const logActivity = async ({
  task,
  user,
  action,
  description = "",
}) => {
  try {
    await Activity.create({
      task,
      user,
      action,
      description,
    });
  } catch (error) {
    console.log("Activity Log Error:", error);
  }
};

/*
========================================
Get Task Activities
========================================
*/

export const getTaskActivities = async (
  req,
  res
) => {
  try {

    const activities = await Activity.find({
      task: req.params.taskId,
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      activities,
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
========================================
Delete Activity (Admin Only)
========================================
*/

export const deleteActivity = async (
  req,
  res
) => {
  try {

    const activity = await Activity.findById(
      req.params.id
    );

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    await Activity.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Activity Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};