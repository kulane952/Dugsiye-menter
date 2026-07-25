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


    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        profileImage: result.secure_url
      },
      {
        new: true
      }
    );


    return res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",
      user
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};