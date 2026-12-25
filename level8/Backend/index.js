import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import User from "./Model/User.Model.js";
let app = express();
app.get("/", (req, res) => {
  res.send("hello server");
});
//coneect db
let connect = async () => {
  try {
    let mongoUrl =
      "mongodb+srv://Abhishek_db:Abhishek123@cluster0.u1eutts.mongodb.net/Abhishek1";
    await mongoose.connect(mongoUrl);
    console.log("db connected  susssesfully");
  } catch (error) {
    console.log(`error occured as ${error}`);
  }
};
//getting data from frontend
app.use(express.json());
app.use(cors());

//
app.post("/", async (req, res) => {
  try {
    let data = await req.body;
    let { name, email, Password, username } = req.body;
    let newuser = await User.create({
      name,
      email,
      Password,
      username,
    });
    res.send(data);
    console.log(data);
    console.log("sussefully submited");
  } catch (error) {
    console.log(`error occured as ${error}`);
  }
});

//create opration
// app.post("/", async (req, res) => {
//   try {
//     let { name, email, Password, username } = res.body;
//     let newuser = await User.create({
//       name,
//       email,
//       Password,
//       username,
//     });
//     return res.status(201).json({ messaage: "created" });
//   } catch (error) {
//     return res.status(400).json({ messaage: error });
//   }
// });
let port = 8000;
app.listen(port, () => {
  connect();
  console.log("server started");
});
