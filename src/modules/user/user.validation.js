import Joi from "joi";

export const editProfileSchema = {
    body: Joi.object({
        firstname: Joi.string().min(3).max(20),
        lastname: Joi.string().min(3).max(20),
        password: Joi.string().min(8).allow(''),
        confirmPassword: Joi.string().valid(Joi.ref("password")).allow(''),
        gender: Joi.string().valid("male", "female"),
    }),
};
