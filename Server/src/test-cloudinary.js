import cloudinary from "./utils/cloudinary.js";

const testCloudinary = async () => {
  try {
    const result = await cloudinary.api.ping();

    console.log("Cloudinary connection successful:");
    console.log(result);
  } catch (error) {
    console.error("Cloudinary connection failed:");
    console.error(error);
  }
};

testCloudinary();