import { Router } from "express";
import { AuthController } from "../controllers/auth.controllers";
// import { authMiddleware } from "../middleware/auth.middleware";

const authRouter = Router();

const authController = new AuthController()

authRouter.post("/login", authController.loginUserFromEmail)
authRouter.get('/token', authController.generateAccessToken)

export default authRouter