import { Router } from "express";
import { UserController } from "../controllers/user.controllers";
import { authMiddleware } from "../middleware/auth.middleware";

const userRouter = Router();

const userController = new UserController()

userRouter.post("/",userController.registerUser)
userRouter.get('/:id',[authMiddleware], userController.getUserById)

export default userRouter