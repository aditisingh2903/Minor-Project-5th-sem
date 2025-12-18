import mongoose, { Schema } from "mongoose";

const studentSchema = new mongoose.Schema({

    studentId:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    rollNo: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        required: true
    },
    year: {
        type: String,
        required: true
    },


}, {timestamps: true});

export const Student = mongoose.model('Student', studentSchema)