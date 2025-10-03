import mongoose from "mongoose";
import dotenv from "dotenv"
import { configDotenv } from "dotenv";
dotenv.config() ;
export default async function connectDB()
{
  try
  {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("connected")
  }
  catch
  {
    console.log("error")
    process.exit(1);
  }
   
}
