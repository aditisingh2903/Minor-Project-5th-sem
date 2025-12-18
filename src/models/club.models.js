import mongoose, { Schema } from "mongoose";
import { registrationStatueOptions } from "../constents.js";

const clubSchema = new mongoose.Schema({

    clubName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    clubHead: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    registrationStatus: {
        type: String,
        enum: registrationStatueOptions,
        default: "PENDING",
    },

}, { timestamps: true });

export const Club = mongoose.model('Club', clubSchema)