import jwt from "jsonwebtoken"
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.models.js";
import { Club } from "../models/club.models.js";


const verifyJWT = async (req, _, next) => {
    try {
        const token = req.cookies?.accessToken
        console.log(token);

        if (!token) {
            throw new ApiError(400, "Unauthorized request")
        }

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
        console.log(decodedToken);
        req.user = decodedToken
        next()
    } catch (error) {
        console.log("invalid token");
    }
}


const checkUserRole = (roles = []) => (async (req, _, next) => {
    try {
        const userId = req.user._id

        if (!userId) {
            throw new ApiError(400, "Not logged in")
        }

        const user = await User.findById(userId)

        if (!user) {
            throw new ApiError(400, "user not found")
        }

        const role = user?.role

        req.user.role = role

        if (!roles.includes(role)) {
            throw new ApiError(400, "unauthorized request")
        }

        next()

    } catch (error) {
        console.log("invalid token");
    }

})


const isClubHead = async (req, _, next) => {
    try {
        const userId = req.user?._id
        const { clubId } = req.params
    
    
        const user = await User.findById(userId)
    
        const club = await Club.findOne({
            _id: clubId,
            clubHead: user.fullname,
        })
    
        if (!club) {
            throw new ApiError(400, "Unauthorized user")
        }
        next()
    
    } catch (error) {
        console.log('error', error);
        
    }
}






export { verifyJWT, checkUserRole, isClubHead }