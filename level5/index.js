import express from "express";
import mongoose from "mongoose";
import User from "./Models/User.Model.js";
let app = express();
app.use(express.json())
let connect = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://Abhishek_db:Abhishek123@cluster0.u1eutts.mongodb.net/First"
    );
    console.log("Database sussessfully connected");
  } catch (error) {
    console.log(`Error occured as  ${error}`);
  }
};


app.post("/create", async (req, res) => {
  try {
    let { Name, age, email } = req.body
    let newUser = await User.create({
      Name,
      age,
      email,
    });
    return res.status(201).json({ message: "created sussesfully" });
  } catch (error) {
    return res.status(400).json({ message: `error ocuured ${error}` });
  }
});

app.listen(8000, () => {
  connect();
  console.log("server stated");
});
