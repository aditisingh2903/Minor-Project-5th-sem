import { Router } from "express";
import { getAllEvent, registerEvent } from "../controllers/event.controllers.js";
import { checkUserRole, isClubHead, verifyJWT } from "../middlewares/auth.middleware.js";

const eventRouter = Router();

eventRouter.route("/register-event").post(verifyJWT, isClubHead, registerEvent)
eventRouter.route("/get-all-event").post(verifyJWT, checkUserRole(["ADMIN", "STUDENT", "CLUB_HEAD"]), getAllEvent)




export default eventRouter