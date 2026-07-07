import User from "../models/User.js";

/*
====================================
Get All Users
====================================
*/

export const getUsers = async (req, res) => {

  try {

    const users = await User.find()
      .select("-password");

    res.status(200).json({
      success: true,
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

/*
====================================
Get Theme
====================================
*/

export const getTheme = async (req, res) => {

  try {

    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      theme: user.theme,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

/*
====================================
Update Theme
====================================
*/

export const updateTheme = async (req, res) => {

  try {

    const { theme } = req.body;

    if (
      theme !== "light" &&
      theme !== "dark"
    ) {

      return res.status(400).json({
        success: false,
        message: "Invalid Theme",
      });

    }

    const user =
      await User.findById(req.user._id);

    user.theme = theme;

    await user.save();

    res.json({
      success: true,
      theme: user.theme,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};