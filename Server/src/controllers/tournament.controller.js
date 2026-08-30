import { Tournament } from "../models/tournament.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createTournament = asyncHandler(async (req, res) => {
  const {
    title,
    game,
    banner,
    thumbnail,
    description,
    organizerName,
    mode,
    format,
    map,
    region,
    platform,
    entryFee,
    prizePool,
    currency,
    maxParticipants,
    registrationOpen,
    registrationDeadline,
    checkInTime,
    startDate,
    endDate,
    rules,
  } = req.body;

  if (
    !title ||
    !game ||
    !banner ||
    !organizerName ||
    !mode ||
    !format ||
    !platform ||
    !startDate ||
    !endDate
  ) {
    throw new ApiError(400, "All required fields are required");
  }

  const tournament = await Tournament.create({
    title,
    game,
    banner,
    thumbnail,
    description,
    organizerName,
    organizer: req.organizer._id,
    mode,
    format,
    map,
    region,
    platform,
    entryFee,
    prizePool,
    currency,
    maxParticipants,
    registrationOpen,
    registrationDeadline,
    checkInTime,
    startDate,
    endDate,
    rules,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, tournament, "Tournament created successfully"));
});
