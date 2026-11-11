import mongoose from "mongoose";
import { Tournament } from "../models/tournament.model.js";
import { ApiError } from "../utils/api-errors.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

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

  const bannerFile = req.files?.banner?.[0];
  const thumbnailFile = req.files?.thumbnail?.[0];

  if (
    !title ||
    !game ||
    (!banner && !bannerFile) ||
    !organizerName ||
    !mode ||
    !format ||
    !platform ||
    !startDate ||
    !endDate ||
    !maxParticipants ||
    !registrationOpen ||
    !registrationDeadline
  ) {
    throw new ApiError(400, "All required fields are required");
  }

  const bannerUpload = bannerFile
    ? await uploadOnCloudinary(bannerFile.path)
    : null;
  const thumbnailUpload = thumbnailFile
    ? await uploadOnCloudinary(thumbnailFile.path)
    : null;

  if (bannerFile && !bannerUpload) {
    throw new ApiError(400, "Failed to upload banner image");
  }

  if (thumbnailFile && !thumbnailUpload) {
    throw new ApiError(400, "Failed to upload thumbnail image");
  }

  const tournament = await Tournament.create({
    title,
    game,
    banner: bannerUpload?.secure_url || banner,
    thumbnail: thumbnailUpload?.secure_url || thumbnail || "",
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

export const getOrganizerTournaments = asyncHandler(async (req, res) => {
  const tournaments = await Tournament.find({
    organizer: req.organizer._id,
  }).sort({ createdAt: -1 });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        tournaments,
        "Organizer tournaments fetched successfully",
      ),
    );
});

export const getAllPublicTournaments = asyncHandler(async (req, res) => {
  const tournaments = await Tournament.find({
    isPublic: true,
    status: {
      $in: ["Upcoming", "Registration Open", "Live"],
    },
  })
    .select("-roomId -roompassword")
    .populate("organizer", "organizerName")
    .sort({ createdAt: -1 });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        tournaments,
        "Public tournaments fetched successfully",
      ),
    );
});


export const getTournamentById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(400, "Tournament ID is required");
  }

  const visibilityFilter = { isPublic: { $ne: false } };
  const query = mongoose.Types.ObjectId.isValid(id)
    ? { _id: id, ...visibilityFilter }
    : { slug: id.toLowerCase(), ...visibilityFilter };

  const tournament = await Tournament.findOne(query).select(
    "-roomId -roomPassword",
  );

  if (!tournament) {
    throw new ApiError(404, "Tournament not found");
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      tournament,
      "Tournament fetched successfully"
    )
  );
});
