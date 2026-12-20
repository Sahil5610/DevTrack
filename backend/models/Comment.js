import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
    {
        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000
        },

        authorUid: {
            type: String,
            required: true
        },

        authorName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        }
    },
    {
        timestamps: true
    }
);

export default commentSchema;