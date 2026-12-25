import express, { Router } from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";
let userRouter = express(Router);
userRouter.post("/signup", signup);
userRouter.post("/login",login);
userRouter.get("/logout",logout)
export default userRouter;
