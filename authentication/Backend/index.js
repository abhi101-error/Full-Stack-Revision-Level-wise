import express from "express";
import dotenv from "dotenv";
import userRouter from "./routers/user.router.js";
import { connectdb } from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config();
let app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
let port = process.env.port;
app.use("/api", userRouter);
app.listen(port, () => {
  connectdb();
  console.log("server started");
});
