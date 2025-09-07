import { Schema, model } from "mongoose";
import bcrypt from 'bcryptjs'
import { allRoles } from "../../src/utils/systemRoles.js";

const userSchema = new Schema(
    {
        firstname: {
            type: String,
            required: true,
        },
        lastname: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true
        },
        gender: {
            type: String,
            required: true,
            enum: ['male', 'female']
        },
        isConfirmed: {
            type: Boolean,
            default: false
        },
        profilePicture: {
            public_id: String,
            secure_url: String
        },
        role: {
            type: String,
            default: allRoles.user,
            enum: [allRoles.user, allRoles.admin]
        }
    },
    {
        timestamps: true
    }
)

userSchema.pre('save', function(next) {
    this.password = bcrypt.hashSync(this.password, +process.env.SALT_ROUND);
    next()
})

const userModel = model('User', userSchema)

export default userModel