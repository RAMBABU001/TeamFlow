import Project from "../models/Project.js";
import Task from "../models/Task.js";

export const dashboard = async (req, res) => {

  try {

    console.log("Logged User:", req.user._id);

    const [
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
    ] = await Promise.all([

      Project.countDocuments({
        createdBy: req.user._id,
      }),

      Task.countDocuments({
        createdBy: req.user._id,
      }),

      Task.countDocuments({
        createdBy: req.user._id,
        status: "Done",
      }),

      Task.countDocuments({
        createdBy: req.user._id,
        status: {
          $ne: "Done",
        },
      }),

    ]);

    console.log({
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalProjects,
        totalTasks,
        completedTasks,
        pendingTasks,
      },
    });

  } catch (error) {

    console.log("Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};