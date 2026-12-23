import { Router } from "express";
import { authController } from "./auth.controller";
import bookRouter from "../books/book.route";

const authRouter = Router();
authRouter.post("/register",authController.register);
authRouter.post("/login",authController.login);
// authRouter.post("/book",bookRouter)


export default authRouter;