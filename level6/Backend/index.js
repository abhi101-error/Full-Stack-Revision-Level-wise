import express from "express";
import mongoose from "mongoose";
import User from "./Models/User.Model.js";
const app = express();
app.use(express.json());
let mongoURL =
  "mongodb+srv://Abhishek_db:Abhishek123@cluster0.u1eutts.mongodb.net/second";
let connect = async () => {
  try {
    await mongoose.connect(mongoURL);
    console.log("sussecfully connected");
  } catch (error) {
    console.log(`error occured as ${error}`);
  }
};

app.post("/create", async (req, res) => {
  try {
    let { name, email, age } = req.body;
    let newUser = await User.create({
      name,
      email,
      age,
    });
    return res.status(201).json({ messae: `sussecfully created` });
  } catch (error) {
    return res.status(400).json({ message: `error occured as ${error}` });
  }
});
app.listen(8000, () => {
  connect();
  console.log("server started");
});
