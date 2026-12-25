import mongoose from "mongoose";
let userSchema = new mongoose.Schema(
  {
    name: {
      type: "string",
      required: true,
    },
    password: {
      type: "string",
      required: true,
    },
    email: {
      type: "string",
      required: true,
      unique: true,
    },
    userName: {
      type: "string",
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);
let User = mongoose.model("User", userSchema);
export default User;
