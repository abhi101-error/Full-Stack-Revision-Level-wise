import mongoose from "mongoose";

 let userSchema =new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    unique:true,
    required:true
  },
  age:{
    type:Number,

  }
 },{timestamps:true});
 let User=mongoose.model("User",userSchema)
 export default User;