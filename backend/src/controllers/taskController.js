import Task from "../models/Task.js";
import { logActivity } from "./activityController.js";

// Create Task
export const createTask = async (req, res) => {
  try {

    const {
      title,
      description,
      project,
      assignedTo,
      priority,
      dueDate
    } = req.body;

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      priority,
      dueDate,
      createdBy: req.user._id,
    });

    await logActivity({
  task: task._id,
  user: req.user._id,
  action: "Task Created",
  description: `Created task "${task.title}"`,
});

    res.status(201).json({
      success: true,
      message: "Task Created Successfully",
      task,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }
};

export const getTasks = async (req, res) => {
  try {

    const tasks = await Task.find({
  createdBy: req.user._id,
})
.populate("project", "title")
.populate("assignedTo", "name email")
.populate("createdBy", "name email");

    res.status(200).json({
      success: true,
      tasks
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};

export const getTaskById = async (req, res) => {

  try {

    const task = await Task.findById(req.params.id)
      .populate("project")
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      task
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

export const updateTask = async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    // Save old values BEFORE updating
    const oldStatus = task.status;
    const oldPriority = task.priority;
    const oldAssignedTo = task.assignedTo?.toString();

    const {
      title,
      description,
      status,
      priority,
      assignedTo,
      dueDate
    } = req.body;

    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.priority = priority || task.priority;
    task.assignedTo = assignedTo || task.assignedTo;
    task.dueDate = dueDate || task.dueDate;

    await task.save();

    // General Update
    if (
  title !== task.title ||
  description !== task.description ||
  dueDate !== task.dueDate
) {
  await logActivity({
    task: task._id,
    user: req.user._id,
    action: "Task Updated",
    description: "Task information updated",
  });
}

    // Status Changed
    if (oldStatus !== task.status) {

      await logActivity({
        task: task._id,
        user: req.user._id,
        action: "Status Changed",
        description: `${oldStatus} → ${task.status}`,
      });

    }

    // Priority Changed
    if (oldPriority !== task.priority) {

      await logActivity({
        task: task._id,
        user: req.user._id,
        action: "Priority Changed",
        description: `${oldPriority} → ${task.priority}`,
      });

    }

    // Assignee Changed
    if (oldAssignedTo !== task.assignedTo?.toString()) {

      await logActivity({
        task: task._id,
        user: req.user._id,
        action: "Assignee Changed",
        description: "Task reassigned",
      });

    }

    // Task Completed
    if (oldStatus !== "Done" && task.status === "Done") {

      await logActivity({
        task: task._id,
        user: req.user._id,
        action: "Task Completed",
        description: "Task marked as completed",
      });

    }

    res.status(200).json({
      success: true,
      message: "Task Updated Successfully",
      task
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

export const deleteTask = async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    await logActivity({
  task: task._id,
  user: req.user._id,
  action: "Task Deleted",
  description: `Deleted task "${task.title}"`,
});

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Task Deleted Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

export const getProjectTasks = async (req, res) => {

  try {

    const tasks = await Task.find({
      project: req.params.projectId
    })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    res.json({
      success: true,
      tasks
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

export const myTasks = async (req, res) => {

  try {

    const tasks = await Task.find({
      assignedTo: req.user._id
    })
      .populate("project", "title")
      .populate("createdBy", "name email");

    res.json({
      success: true,
      tasks
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};