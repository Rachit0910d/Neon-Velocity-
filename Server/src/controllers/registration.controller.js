import { ApiError } from "../utils/api-errors.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Tournament } from "../models/tournament.model.js";
import Registration from "../models/registration.model.js";


export const registerForTournament = asyncHandler(async (req, res) => {
  const { tournamentId } = req.params;

  // 1. Check user account status
  if (req.user.status !== "active") {
    throw new ApiError(403, "Your account is not active");
  }

  // 2. Find tournament
  const tournament = await Tournament.findById(tournamentId);

  if (!tournament) {
    throw new ApiError(404, "Tournament not found");
  }

  const now = new Date();

  // 3. Validate registration status and dates
  if (
    tournament.status !== "Registration Open" ||
    tournament.registrationOpen > now ||
    tournament.registrationDeadline < now
  ) {
    throw new ApiError(400, "Tournament registration is closed");
  }

  // 4. Check existing registration
  const existingRegistration = await Registration.findOne({
    user: req.user._id,
    tournament: tournament._id,
  });

  if (existingRegistration?.status === "Registered") {
    throw new ApiError(
      409,
      "You are already registered for this tournament"
    );
  }

  // 5. Reserve a participant slot atomically
  const updatedTournament = await Tournament.findOneAndUpdate(
    {
      _id: tournament._id,
      status: "Registration Open",
      registrationOpen: { $lte: now },
      registrationDeadline: { $gte: now },
      $expr: {
        $lt: ["$currentParticipants", "$maxParticipants"],
      },
    },
    {
      $inc: { currentParticipants: 1 },
    },
    {
      new: true,
    }
  );

  if (!updatedTournament) {
    throw new ApiError(400, "Tournament is full or registration is closed");
  }

  let registration;

  try {
    if (existingRegistration) {
      // 6A. Reactivate cancelled registration
      registration = await Registration.findOneAndUpdate(
        {
          _id: existingRegistration._id,
          status: "Cancelled",
        },
        {
          $set: {
            status: "Registered",
            registeredAt: new Date(),
          },
        },
        {
          new: true,
        }
      );

      if (!registration) {
        throw new Error("Registration could not be reactivated");
      }
    } else {
      // 6B. Create a new registration
      registration = await Registration.create({
        user: req.user._id,
        tournament: tournament._id,
        status: "Registered",
      });
    }
  } catch (error) {
    // 7. Roll back participant count if registration fails
    await Tournament.updateOne(
      {
        _id: tournament._id,
        currentParticipants: { $gt: 0 },
      },
      {
        $inc: { currentParticipants: -1 },
      }
    );

    if (error.code === 11000) {
      throw new ApiError(
        409,
        "You are already registered for this tournament"
      );
    }

    if (error.message === "Registration could not be reactivated") {
      throw new ApiError(
        409,
        "Registration has already been updated. Please try again."
      );
    }

    throw error;
  }

  // 8. Send response
  return res.status(201).json(
    new ApiResponse(
      201,
      {
        registration,
        tournament: updatedTournament,
      },
      "Tournament registration successful"
    )
  );
});


export const getMyRegistrations = asyncHandler(async (req, res) => {
  // find registration belonging to the logged in user
  const registrations = await Registration.find({
    user: req.user._id,
  })
    .populate({
      path: "tournament",
      select: "-roomId -roomPassword",
    })
    .sort({ createdAt: -1 });

  // remove registration whose tournament no longer exist
  const validRegistrations = registrations.filter(
    (registration) => registration.tournament !== null,
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        validRegistrations,
        "Your tournament registration fetched successfully",
      ),
    );
});

export const cancelTournamentRegistration = asyncHandler(async (req, res) => {
  const { tournamentId } = req.params;

  const registration = await Registration.findOneAndUpdate(
    {
      user: req.user._id,
      tournament: tournamentId,
      status: "Registered",
    },
    {
      $set: {
        status: "Cancelled",
      },
    },
    {
      new: true,
    },
  );

  if (!registration) {
    throw new ApiError(404, "Active tournament registration not found");
  }

  const updatedTournament = await Tournament.findOneAndUpdate(
    {
      _id: tournamentId,
      currentParticipants: { $gt: 0 },
    },
    {
      $inc: { currentParticipants: -1 },
    },
    {
      new: true,
    },
  );

  if (!updatedTournament) {
    await Registration.updateOne(
      {
        _id: registration._id,
        status: "Cancelled",
      },
      {
        $set: { status: "Registered" },
      },
    );

    throw new ApiError(500, "Unable to cancel registration. Please try again.");
  }

  // 4. Return response
  return res.status(200).json(
    new ApiResponse(
      200,
      {
        registration,
        tournament: updatedTournament,
      },
      "Tournament registration cancelled successfully",
    ),
  );
});
