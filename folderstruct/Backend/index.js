import express from "express";
import dotenv from "dotenv";
import { connectdb } from "./config/db.js";
import userRouter from "./routes/user.router.js";
dotenv.config();
let app = express();
app.use("/", userRouter);
let port = process.env.PORT || 4000;
app.listen(port, () => {
  connectdb();
  console.log("server started at ", port);
});
