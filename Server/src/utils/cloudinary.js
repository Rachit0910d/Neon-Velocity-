import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import "dotenv/config";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

 const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) {
      return null;
    }

    const response = await cloudinary.uploader.upload(localFilePath, {
      folder: "tournament-platform/games",
      resource_type: "image",
      timeout: 120000,
    });

    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
    return response;
  } catch (error) {
    if(fs.existsSync(localFilePath)){
      fs.unlinkSync(localFilePath);
    }

    console.error("Cloudinary upload failed: ", error);

    return null;
  }
};

export { uploadOnCloudinary };

export default cloudinary;
