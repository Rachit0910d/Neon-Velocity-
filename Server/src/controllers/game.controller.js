import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/api-errors.js";
import { ApiResponse } from "../utils/api-response.js";
import cloudinary, { uploadOnCloudinary } from "../utils/cloudinary.js";
import Game from "../models/game.model.js";

export const createGame = asyncHandler(async (req, res) => {
  const { name, slug } = req.body;

  if (!name || !slug) {
    throw new ApiError(400, "Please provide all the field's Data");
  }

  if (!req.file) {
    throw new ApiError(400, "Game Image is required");
  }

  const existingGame = await Game.findOne({
    $or: [{ name }, { slug }],
  });

  if (existingGame) {
    throw new ApiError(400, "Game already Exists");
  }

  const cloudinaryResponse = await uploadOnCloudinary(req.file.path);

  if (!cloudinaryResponse) {
    throw new ApiError(400, "Failed to uploadan image");
  }

  const game = await Game.create({
    name,
    slug,
    image: cloudinaryResponse.secure_url,
    imagePublicId: cloudinaryResponse.public_id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, { data: game }, "Game created successfully"));
});

export const getAllGames = asyncHandler(async (req, res) => {
  const games = await Game.find().sort({ createdAt: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, { data: games }, "Games fetched successfully"));
});

export const deleteGame = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const game = await Game.findById(id);

  if (!game) {
    throw new ApiError(404, "Game not found");
  }

  if (game.imagePublicId) {
    const cloudinaryResult = await cloudinary.uploader.destroy(
      game.imagePublicId,
    );

    console.log("Cloudinary Delete: ", cloudinaryResult);
  }

  await Game.findByIdAndDelete(id);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        data: null,
      },
      "Game Deleted Successfully",
    ),
  );
});

export const updateGame = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, slug } = req.body;

  const game = await Game.findById(id);

  if (!game) {
    throw new ApiError(404, "Game not found");
  }

  if (name) {
    game.name = name;
  }

  if (slug) {
    game.slug = slug;
  }

  if (req.file) {
    const oldImagePublicId = game.imagePublicId;

    const cloudinaryResponse = await uploadOnCloudinary(req.file.path);

    if (!cloudinaryResponse) {
      throw new ApiError(500, "Failed to upload new game image");
    }

    game.image = cloudinaryResponse.secure_url;
    game.imagePublicId = cloudinaryResponse.public_id;

    await game.save();

    if (oldImagePublicId) {
      await cloudinary.uploader.destroy(oldImagePublicId);
    }
  } else {
    await game.save();
  }
  return res.status(200, { data: game }, "Game updated successfully");
});
