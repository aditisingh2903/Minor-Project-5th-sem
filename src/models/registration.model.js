import mongoose, { Schema } from "mongoose";

const registrationSchema = new mongoose.Schema({

    studentId: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },
    eventId: {
        type: Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    registrationDate: {
        type: String,
        required: true
    },
    

}, { timestamps: true });

export const Registration = mongoose.model('Registration', registrationSchema)