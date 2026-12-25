import mongoose from "mongoose"

export let connectdb=async()=>{
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("server connected");
    
  } catch (error) {
    console.log(`error occured as ${error}`);
    
  }
  
}