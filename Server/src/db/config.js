import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connected = await mongoose.connect(process.env.MONGO_URI);
        console.log(`DataBase is connected.`);

    } catch (error) {
        console.error("DB connection failed.")
        console.error(error.message);
        process.exit(1);
    }
}

export default connectDB;