import mongoose, { Schema } from "mongoose";

const adminSchema = new mongoose.Schema({

    adminId:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    designation: {
        type: String,
        required: true
    },
   
}, {timestamps: true});

export const Admin = mongoose.model('Admin', adminSchema)