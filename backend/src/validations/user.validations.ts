import Joi from "joi"


export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(18).required()
})

export const userSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(18).required(),
    name: Joi.string().required(),
    role: Joi.string().equal("role").required()
})