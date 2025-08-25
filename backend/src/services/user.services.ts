import { MongooseError } from "mongoose"
import { IUser } from "../types/user.types"
import userModels from "../models/user.models"
import bcrypt from "bcrypt"

const User = require("../models/user.models")


export const createUser = async (user: IUser) => {
    try {
        let findUser = await User.findOne({ email:user.email });
        if (!findUser) throw new Error("User already exists");
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        const newUserInstance = new userModels({...user, password: hashedPassword});
        const newUser = newUserInstance.save();
        return newUser;
    } catch (error: any) {
        // todo handle this error
        throw new Error("Error creating User")
       
    }
}

export const getUser = async (id: string) => {
     try {
       const findUser = userModels.findById(id);
       return findUser;
    } catch (error: any) {
        // todo handle this error
        throw new Error("Error getting User")
    }
}