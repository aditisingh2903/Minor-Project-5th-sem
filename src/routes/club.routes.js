import { Router } from "express";
import { getAllClubs, getClubById, registerClub } from "../controllers/club.controllers.js";
import { checkUserRole } from "../middlewares/auth.middleware.js";

const clubRouter = Router();

clubRouter.route("/register-club").post(checkUserRole(["ADMIN", "STUDENT"]), registerClub)
clubRouter.route("/get-all-clubs").post(checkUserRole(["ADMIN"]), getAllClubs)
clubRouter.route("/get-club-by-id/:clubId").post(checkUserRole(["ADMIN", "STUDENT", "CLUB_ADMIN"]), getClubById)

export default clubRouter