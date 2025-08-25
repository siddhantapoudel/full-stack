import { Request,Response,NextFunction } from "express";
import { loginSchema } from "../validations/user.validations";
import { generateAccessToken, loginUser } from "../services/auth.services";
import jwt from "jsonwebtoken"


const REFRESH_TOKEN = process.env.REFRESH_TOKEN_SECRET || ""

export class AuthController {
    public async loginUserFromEmail(req:Request,res: Response,next: NextFunction) {
        try {
            const data = req.body;

            console.log("login data", data)

            const {error,value} = loginSchema.validate(data);

            if(error) return res.status(400).json({success: false, message: "Bad Request"})

            const {accessToken, refreshToken} = await loginUser(value)

            res.cookie("accessToken",accessToken, {
                sameSite: "lax",
                secure: false,
                path : "/",
                httpOnly: true
            })

            res.cookie("refreshToken",refreshToken, {
                sameSite: "lax",
                secure: false,
                path : "/",
                httpOnly: true
            })

            res.status(201).json({ success: true, message: "User loggedIn successfully" });

        } catch(error) {
            return res.status(500).json({success: false, message: error})
        }
    }

    public async generateAccessToken(req:Request,res: Response,next: NextFunction) {
        const refreshToken = req.cookies['refreshToken'];

        if(!refreshToken) return res.status(400).json({success: false, message: "Bad Request"})
        const verify = jwt.verify(refreshToken,REFRESH_TOKEN, function(err: any, decoded: any) {
            if(err) {
                return res.status(400).json({success: false, message: "Bad Request"})
            }
            const id = decoded.userId
            const accessToken = generateAccessToken(id)
            res.cookie("accessToken",accessToken, {
                sameSite: "lax",
                secure: false,
                path : "/",
                httpOnly: true
            })
             res.status(201).json({ success: true, message: "Access Token Generated" });
        });
    }
}