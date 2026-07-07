import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("Connecting...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      family: 4
    });

    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error(err);
  }
};

export default connectDB;