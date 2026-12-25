import express, { Router } from "express";
import { usercontroller } from "../controller/user.controller.js";
let userRouter = express(Router);
userRouter.get("/", usercontroller);
export default userRouter;
