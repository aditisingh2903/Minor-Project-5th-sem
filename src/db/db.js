import mongoose from "mongoose";
import { enviroment } from "../constents.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${enviroment.MONGODB_URL}`)
        console.log(`MongoDB connection successfully host:${connectionInstance.connection.host}`);
        
    } catch (error) {
        console.log("MongoDB connection failed");
        process.exit(1)      
    }
}

export default connectDB