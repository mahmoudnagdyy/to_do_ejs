import { Schema, model } from "mongoose";

const taskSchema = new Schema(
    {
        title:{
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        isCompleted: {
            type: Boolean,
            default: false
        },
        userID: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
)

const taskModel = model('Task', taskSchema)

export default taskModel