import mongoose from "mongoose"

export const connectdb=async()=>{
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("db connected sussesfully");
    
  } catch (error) {
    console.log("db connection error");
    
  }
}