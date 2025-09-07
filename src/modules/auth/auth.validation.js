import Joi from "joi";


export const signupSchema = {
    body: Joi.object({
        firstname: Joi.string().min(3).max(20),
        lastname: Joi.string().min(3).max(20),
        email: Joi.string().email(),
        password: Joi.string().min(8),
        confirmPassword: Joi.string().valid(Joi.ref('password')),
        gender: Joi.string().valid('male', 'female')
    }).options({ presence: "required" }),
};