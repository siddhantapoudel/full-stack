
import { Request,Response,NextFunction } from "express";
import { IUser } from "../types/user.types";
import { userSchema } from "../validations/user.validations";
import { createUser, getUser } from "../services/user.services";

export class UserController {
    public async registerUser(req:Request,res: Response,next: NextFunction) {
        try {
            const user: IUser = req.body;
            const {error,value} = userSchema.validate(user);

            if(error) return res.status(400).json({success: false, message: "Bad request"});

            const newUser = await createUser(value);

             res.status(201).json({ success: true, message: "User registered successfully" });

        } catch(error) {
            return res.status(500).json({success: false, message: error})
        }
    }

    public async getUserById(req:Request,res: Response,next: NextFunction) {
        try {
            const id = req.params.id

            if(!id) return res.status(400).json({success: false, message: "Bad request"});

            const newUser = await getUser(id);

             res.status(201).json({ success: true, message: "User registered successfully" });

        } catch(error) {
            return res.status(500).json({success: false, message: error})
        }
    }

}