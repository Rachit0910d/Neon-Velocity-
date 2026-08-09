import Organizer from "../models/organizer.model.js";
import { ApiError } from "../utils/api-errors.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import crypto from "crypto";
import forgotPasswordTemplate from "../templates/forgotPassword.template.js";
import sendEmail from "../utils/sendEmail.js";

const generateAccessAndRefreshToken = async (organizer) => {
  const accessToken = organizer.generateAuthToken();
  const refreshToken = organizer.generateRefreshToken();

  organizer.refreshToken = refreshToken;
  await organizer.save({ validateBeforeSave: false });

  return { accessToken, refreshToken };
};

export const registerOrganizerController = asyncHandler(async (req, res) => {
  const {
    organizerName,
    organizationName,
    email,
    mobileNo,
    country,
    password,
    termsAccepted,
  } = req.body;

  if (
    !organizerName ||
    !organizationName ||
    !country ||
    !mobileNo ||
    !email ||
    !password ||
    !termsAccepted
  ) {
    throw new ApiError(400, "All Fields are required");
  }

  if (!termsAccepted) {
    return res
      .status(400)
      .json(new ApiResponse(400, "You must accept the Terms & Conditions"));
  }

  const isOrganizerExist = await Organizer.findOne({
    $or: [{ email }, { organizerName }],
  }).select("-password -refreshToken");

  if (isOrganizerExist) {
    throw new ApiError(409, "Organizer already exists", []);
  }

  const hashedPassword = await Organizer.hashPassword(password);

  const organizer = await Organizer.create({
    organizerName: organizerName,
    organizationName: organizationName,
    email: email,
    password: hashedPassword,
    mobileNo: mobileNo,
    country: country,
    termsAccepted,
    isVerified: true,
    authProvider: "local",
  });

  const accessToken = organizer.generateAuthToken();

  res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { organizer: organizer },
        "organization registered ho gyi. ja ab login kr le",
      ),
    );
});

export const loginOrganizerController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "All fields are required");
  }
  const organizer = await Organizer.findOne({ email });

  if (!organizer) {
    throw new ApiError(404, "Organizer not found. please signup first!");
  }

  const isCorrectPassword = await organizer.comparePassword(password);

  if (!isCorrectPassword) {
    throw new ApiError(400, "Ivalid Credentails");
  }

  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(organizer);

  const options = {
    httpOnly: true,
    sameSite: "Strict",
    secure: false,
  };

  res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, { organizer }, "Organization logged in successfully"));
  
});

export const getProfile = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, req.organizer, "Profile fetched successfully"));
});

export const logoutOrganizer = asyncHandler(async (req, res) => {
  await Organizer.findByIdAndUpdate(
    req.organizer._id,
    {
      $unset: {
        refreshToken: 1,
      },
    },
    { new: true },
  );

  const options = {
    httpOnly: true,
    sameSite: "Strict",
    secure: false,
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User logout successfully"));
})

export const updateProfile = asyncHandler(async (req, res) => {
  const { organizerName, email } = req.body;

  if (!organizerName || !email) {
    throw new ApiError(400, "Name and Email are required");
  }

  const orgainzer = await Organizer.findByIdAndUpdate(
    req.organizer._id,
    {
      $set: {
        organizerName,
        email,
      },
    },
    { new: true },
  ).select("-password -refreshToken");

  return res
    .status(200)
    .json(new ApiResponse(200, orgainzer, "Profile updated successfully"));
})

export const forgotPassword = asyncHandler(async (req, res) =>{
  const { email } = req.body;
  
    if (!email) {
      throw new ApiError(400, "Email is required");
    }
  
    const organizer = await Organizer.findOne({ email });
  
    if (!organizer) {
      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            {},
            "If an account exists, a reset link has been sent",
          ),
        );
    }
  
    if (organizer.authProvider === "google") {
      throw new ApiError(400, "This account doesn't have a password.");
    }
  
    const resetToken = organizer.generateResetPasswordToken();
  
    await organizer.save({ validateBeforeSave: false });
  
    // reset passowrd link
    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
  
    // generate email
    const html = forgotPasswordTemplate({
      organizerName: organizer.organizerName,
      resetLink,
    });
  
    // send email
    await sendEmail({
      to: organizer.email,
      subject: "Reset ur passowrd",
      html,
    });
  
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Password reset email sent successfully"));
})

export const resetPassword = asyncHandler(async (req, res) => {
const { token } = req.params;
  const { password } = req.body;

  if (!password) {
    throw new ApiError(400, "All fields are required");
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const organizer = await Organizer.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpiry: {
      $gt: Date.now(),
    },
  });

  if (!organizer) {
    throw new ApiError(400, "Reset token is invalid or has expired");
  }

  organizer.password = await Organizer.hashPassword(password);
  organizer.resetPasswordToken = undefined;
  organizer.resetPasswordExpiry = undefined;

  await organizer.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {},
        "Password reset successfull. Please login with your new password.",
      ),
    );
})