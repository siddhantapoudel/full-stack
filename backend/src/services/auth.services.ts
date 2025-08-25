import jwt from "jsonwebtoken"
import db from "../config/database";
import userModels from "../models/user.models";
import bcrypt from "bcryptjs"

const ACCESS_TOKEN = process.env.ACCESS_TOKEN_SECRET || ""
const REFRESH_TOKEN = process.env.REFRESH_TOKEN_SECRET || ""

interface LoginData {
    email: string;
    password: string;
}

export const loginUser = async (data: LoginData) => {
    const {email,password} = data
    let user = await userModels.findOne({ email });

    if(!user) throw new Error("User Not Found")

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch) throw new Error("User Or Password is Incorret")
    
    return {accessToken: generateAccessToken(user.id), refreshToken: generatRefreshToken(user.id)}
    
}

export const generateAccessToken = (userId: string) => {
    const accessKey = jwt.sign({userId},ACCESS_TOKEN, {
        expiresIn: "15m"
    })

    return accessKey
}

export const generatRefreshToken = (userId: string) => {
    const accessKey = jwt.sign({userId},REFRESH_TOKEN, {
        expiresIn: "7m"
    })

    return accessKey
}