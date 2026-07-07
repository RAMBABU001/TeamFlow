import Project from "../models/Project.js";
import Task from "../models/Task.js";
import User from "../models/User.js";

/*
====================================
Global Search
====================================
*/

export const globalSearch = async (req, res) => {

  try {

    const query = req.query.q;

    if (!query) {

      return res.json({
        success: true,
        projects: [],
        tasks: [],
        users: [],
      });

    }

    const regex = new RegExp(query, "i");

    const [projects, tasks, users] =
      await Promise.all([

        Project.find({
          title: regex,
        }).select("title"),

        Task.find({
          $or: [
            { title: regex },
            { description: regex },
          ],
        })
          .populate(
            "project",
            "title"
          )
          .select(
            "title status priority project"
          ),

        User.find({
          $or: [
            { name: regex },
            { email: regex },
          ],
        }).select(
          "name email role profileImage"
        ),

      ]);

    res.status(200).json({

      success: true,

      projects,

      tasks,

      users,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};