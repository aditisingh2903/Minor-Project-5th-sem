import { registrationStatue } from "../constents.js";
import { Club } from "../models/club.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

export const registerClub = asyncHandler(async (req, res) => {
    const { clubName, description } = req.body

    const existingClub = await Club.findOne({ clubName })

    if (existingClub) {
        throw new ApiError(400, "Club Already Exist")
    }

    const club = await Club.create({
        clubName,
        description,
        clubHead: req.user?._id,

    })

    if (!club) {
        throw new ApiError(500, "Internal Server Error")
    }

    return res.status(200).json(
        new ApiResponse(200, club, "Club Registered Successfully")
    )

})

export const getAllClubs = asyncHandler(async (req, res) => {

    const clubs = await Club.find()

    if (!clubs) {
        throw new ApiError(500, "Internal Server Error")
    }

    return res.status(200).json(
        new ApiResponse(200, clubs, "Club Registered Successfully")
    )

})

export const getClubById = asyncHandler(async (req, res) => {

    const {clubId} = req.params

    const club = await Club.findById(clubId)

    if (!club) {
        throw new ApiError(500, "Internal Server Error")
    }

    return res.status(200).json(
        new ApiResponse(200, club, "Club Registered Successfully")
    )

})

export const ClubRegistrationStatus = asyncHandler(async (req, res) => {

    const {clubId} = req.params
    const {status} = req.body

    const club = await Club.findById(clubId)

    if (!club) {
        throw new ApiError(500, "Internal Server Error")
    }

    club.registrationStatus = status;
    await club.save();

    return res.status(200).json(
        new ApiResponse(200, club, "Club status changed")
    )
})

