import express from "express";
import mongoose from "mongoose";
import User from "./Models/User.Model.js";
const app = express();

//connect server to database
let mongoUrl =
  "mongodb+srv://Abhishek_db:Abhishek123@cluster0.u1eutts.mongodb.net/Revision1";
let connectDb = async () => {
  try {
    await mongoose.connect(mongoUrl);
    console.log("database connected sussesfully");
  } catch (error) {
    console.log(`error occured as ${error}`);
  }
};
// create operation
app.use(express.json());
app.post("/create", async (req, res) => {
  try {
    let { name, email, age, username } = req.body;
    let newUser = await User.create({
      name,
      email,
      age,
      username,
    });
    return res.status(201).json({ message: "sussessfully created" });
  } catch (error) {
    return res.status(400).json({ message: `error ocuured as ${error}` });
  }
});
//Read operation
app.get("/read", async (req, res) => {
  try {
    let data = await User.find();
    res.json(data);
  } catch (error) {
    return res.status(400).json({ message: `error ocuured as ${error}` });
  }
});
//update operation
app.put("/update/:id", async (req, res) => {
  try {
    let { name } = req.body;
    let id = req.params.id;
    let newUser = await User.findByIdAndUpdate(id, { name }, { new: true });
    return res.status(200).json(User);
  } catch (error) {
    return res.status(400).json({ message: `error ocuured as ${error}` });
  }
});
//update using updateOne
app.put("/updateOne",async(req,res)=>{
  try {
    let {username,name,age}=req.body
    let newUser=await User.updateOne({username},{name,age},{new:true})
    return res.status(200).json({message:"updated sussesfully"});
  } catch (error) {
    return res.status(400).json({ message: `error ocuured as ${error}` });
  }
})
//delete operation sasme as update bs update k jagah delete use kar dena.
// starting server
let port = 8000;
app.listen(port, () => {
  connectDb();
  console.log("server started");
});
