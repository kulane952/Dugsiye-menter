import User from "../models/users.js";
import cloudinary from "../utils/cloudinary.js";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "dugsiye_upload",
    });
   await User.findByIdAndUpdate(req.user._id,{profile: result.secure_url})

     return res.status(201).json({
      success: true,
      fileUrl: result.secure_url,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};