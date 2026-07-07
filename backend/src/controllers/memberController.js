import Member from "../models/Member.js";

// Create Member
export const createMember = async (req, res) => {
  try {

    const { name, email, role } = req.body;

    const member = await Member.create({
      name,
      email,
      role,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Member Added Successfully",
      member,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });

  }
};

// Get All Members
export const getMembers = async (req, res) => {
  try {

    const members = await Member.find({
      createdBy: req.user._id,
    });

    res.status(200).json({
      success: true,
      members,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });

  }
};

// Update Member
export const updateMember = async (req, res) => {
  try {

    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member Not Found",
      });
    }

    if (
      member.createdBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { name, email, role } = req.body;

    member.name = name || member.name;
    member.email = email || member.email;
    member.role = role || member.role;

    await member.save();

    res.status(200).json({
      success: true,
      message: "Member Updated Successfully",
      member,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });

  }
};

// Delete Member
export const deleteMember = async (req, res) => {
  try {

    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member Not Found",
      });
    }

    if (
      member.createdBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await member.deleteOne();

    res.status(200).json({
      success: true,
      message: "Member Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });

  }
};