import { Router } from "express";
import {
    loginUser,
    logoutUser,

    registerUser,
} from "../controllers/auth.controllers.js";

import { validator } from "../middlewares/validator.middleware.js";
import {
    userLoginValidator,
    userRegistrationVaidator
} from "../validators/index.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

const userRouter = Router()

userRouter.route("/register").post(userRegistrationVaidator(), validator, registerUser)
userRouter.route("/login").post(userLoginValidator(), validator, loginUser)
userRouter.route("/logout").post(verifyJWT, logoutUser)




export default userRouter



