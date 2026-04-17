import mongoose from "mongoose";

import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

const connectDB = async () => {
  try {
    // console.log(
    //   "🚀 ~ connectDB ~ process.env.MONGODB_URI:",
    //   process.env.MONGODB_URI,
    // );
    const db = await mongoose.connect(
      `${process.env.MONGODB_URI}/${process.env.DB_NAME}`,
    );
    // console.log(`\n MongoDB connected || DB HOST: ${db.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection error ", error.message);
    process.exit(1);
  }
};

export default connectDB;
