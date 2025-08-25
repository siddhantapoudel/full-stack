import jwt from "jsonwebtoken"
import { Request,Response,NextFunction } from "express";

const ACCESS_TOKEN = process.env.ACCESS_TOKEN_SECRET || ""

export const authMiddleware = (req:Request, res:Response, next:NextFunction) => {
    const token = req.cookies['accessToken'];

    if (!token) return res.status(401).json({ message: "Access denied, no token provided" });

    try {
        jwt.verify(token, ACCESS_TOKEN, function (err: any, decoded: any) {
            if(err) {
                return res.status(400).json({success: false, message: "Bad Request"})
            }
            next();
        });
    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
};