import { Router } from "express";
import { UserController } from "../controllers/user.controllers";
import { authMiddleware } from "../middleware/auth.middleware";
import { Request,Response,NextFunction } from "express";

const userRouter = Router();

const userController = new UserController()

userRouter.post("/",userController.registerUser)
userRouter.get('/:id',[authMiddleware], userController.getUserById)

userRouter.get('/test',[authMiddleware], (req:Request,res:Response,next: NextFunction)=>{return res.status(200).json({status:"Su ccessful"})})

export default userRouter