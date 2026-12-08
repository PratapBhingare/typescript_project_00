import mongoose from "mongoose";
import ENV from "./env.config.js";

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(ENV.MONGO_URI);
    console.log("connected to db");
  } catch (error) {
    console.log(`Error in db connection ${error}`);
    process.exit(1);
  }
}
