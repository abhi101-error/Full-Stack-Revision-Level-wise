import mongoose from "mongoose";
let userSchema= new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true
  },
  Password:{
    type:String,
    required:true
  },
  username:{
    type:String,
    required:true
  },
},{timestamps:true})
let User=mongoose.model("User",userSchema)
export default User;