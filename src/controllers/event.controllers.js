import { Club } from "../models/club.models.js";
import { Event } from "../models/Event.models.js";
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

export const registerEvent = asyncHandler(async (req, res) => {
    const { title, description, date, time, venue, status } = req.body
    const { clubId } = req.params


    const event = await Event.create({
        title,
        description,
        date,
        time,
        venue,
        clubId

    })

    if (!event) {
        throw new ApiError(500, "Internal server error")
    }

    return res.status(200).json(
        new ApiResponse(200, event, "Event registered Successfully")
    )
})

export const getAllEvent = asyncHandler(async (req, res) => {
    const events = await Event.find()

    if (!events) {
        throw new ApiError(400, "Events not found")
    }

    return res.status(200).json(
        new ApiResponse(200, events, "events found successfully")
    )
})

export const getEventById = asyncHandler(async (req, res) => {
    const { eventId } = req.params

    const event = await Event.findById(eventId)

    if (!event) {
        throw new ApiError(400, "No event found")
    }

    return res.status(200).json(
        new ApiResponse(200, event, "Event found successfully")
    )
})

export const changeEventStatus = asyncHandler(async (req, res) => {
    const { eventStatus } = req.body
    const { eventId } = req.params

    const event = await Event.findById(eventId);

    if (!event) {
        throw new ApiError(400, "Event not found")
    }

    event.status = eventStatus
    await event.save()

    return res.status(200).json(
        new ApiResponse(200, event, "event status changed succesfully")
    )

})