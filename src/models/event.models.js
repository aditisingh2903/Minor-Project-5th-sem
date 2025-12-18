import mongoose, { Schema } from "mongoose";

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    venue: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    clubId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },


}, { timestamps: true });

export const Event = mongoose.model('Event', eventSchema)