import mongoose from "mongoose";
import { MONGODB_URL } from "@/config/env.config";

export async function ConnectToDatabase() {
  if (!MONGODB_URL) {
    throw new Error("MongoDB is missing");
  }

  if (mongoose.connection.readyState === 1) {
    console.log("Already connected!");
    return;
  }

  if (mongoose.connection.readyState === 2) {
    console.log("Connecting to Database!");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URL);
    console.log("Connected to Database!");
  } catch (err) {
    console.log("error connecting to database:" + err);
    throw err;
  }
}
