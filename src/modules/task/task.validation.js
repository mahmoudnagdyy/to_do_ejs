import Joi from "joi";

export const addTaskSchema = {

    body: Joi.object({
        title: Joi.string().min(5)
    }).options({presence: 'required'})

}


export const editTaskSchema = {
    body: Joi.object({
        title: Joi.string().min(5),
    }).options({ presence: "required" }),
};