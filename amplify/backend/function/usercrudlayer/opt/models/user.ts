import { Schema, model } from 'mongoose';


const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        age: {
            type: String,
            required: true
        },
        mobileNo: {
            type: String,
            required: true,
        },
        isActive: {
            type: Boolean,
            required: true,
            default: true,
        },
        createdAt: {
            type: Number
        },
        updatedAt: {
            type: Number
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export const userModel = model("User", userSchema);