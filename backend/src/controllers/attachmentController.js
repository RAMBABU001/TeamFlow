import Attachment from "../models/Attachment.js";
import cloudinary from "../config/cloudinary.js";
import { logActivity } from "./activityController.js";

/*
====================================
Upload Attachment
====================================
*/
export const uploadAttachment = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const { taskId } = req.body;

    const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(base64, {
      folder: "TeamFlow/Attachments",
      resource_type: "auto",
    });

    const attachment = await Attachment.create({
      fileName: req.file.originalname,
      fileUrl: result.secure_url,
      publicId: result.public_id,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      task: taskId,
      uploadedBy: req.user._id,
    });

    await logActivity({
  task: taskId,
  user: req.user._id,
  action: "Attachment Uploaded",
  description: req.file.originalname,
});

    res.status(201).json({
      success: true,
      message: "Attachment Uploaded Successfully",
      attachment,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Upload Failed",
    });

  }
};

/*
====================================
Get Attachments
====================================
*/
export const getAttachments = async (req, res) => {
  try {

    const attachments = await Attachment.find({
      task: req.params.taskId,
    }).populate(
      "uploadedBy",
      "name email"
    );

    res.status(200).json({
      success: true,
      attachments,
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
Delete Attachment
====================================
*/
export const deleteAttachment = async (req, res) => {
  try {

    const attachment = await Attachment.findById(
      req.params.id
    );

    if (!attachment) {
      return res.status(404).json({
        success: false,
        message: "Attachment not found",
      });
    }

    await cloudinary.uploader.destroy(
  attachment.publicId,
  {
    resource_type: "auto",
  }
);

await logActivity({
  task: attachment.task,
  user: req.user._id,
  action: "Attachment Deleted",
  description: attachment.fileName,
});

await Attachment.findByIdAndDelete(
  req.params.id
);

res.status(200).json({
  success: true,
  message: "Attachment Deleted Successfully",
});

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};