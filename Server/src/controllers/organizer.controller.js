import Organizer from "../models/organizer.model.js";
import { ApiError } from "../utils/api-errors.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import forgotPasswordTemplate from "../templates/forgotPassword.template.js";
import sendEmail from "../utils/sendEmail.js";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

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
    termsAccepted === undefined
  ) {
    throw new ApiError(400, "All fields are required");
  }

  const isTermsTrue = termsAccepted === true || termsAccepted === "true";
  if (!isTermsTrue) {
    throw new ApiError(400, "You must accept the Terms & Conditions");
  }

  const isOrganizerExist = await Organizer.findOne({
    $or: [{ email: email.toLowerCase().trim() }, { organizerName }],
  }).select("-password -refreshToken");

  if (isOrganizerExist) {
    throw new ApiError(409, "Organizer with this email or name already exists");
  }

  const hashedPassword = await Organizer.hashPassword(password);

  const organizer = await Organizer.create({
    organizerName: organizerName.trim(),
    organizationName: organizationName.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    mobileNo: mobileNo.trim(),
    country: country.trim(),
    termsAccepted: true,
    isVerified: false,
    authProvider: "local",
  });

  const createdOrganizer = await Organizer.findById(organizer._id).select(
    "-password -refreshToken -resetPasswordToken -emailVerificationToken -emailVerificationExpiry",
  );

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { organizer: createdOrganizer },
        "Organization registered successfully. Please login to continue.",
      ),
    );
});

export const loginOrganizerController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const organizer = await Organizer.findOne({
    email: email.toLowerCase().trim(),
  });

  if (!organizer) {
    throw new ApiError(404, "Organizer not found. Please sign up first.");
  }

  if (organizer.status !== "active") {
    throw new ApiError(403, `Your account is ${organizer.status}`);
  }

  const isCorrectPassword = await organizer.comparePassword(password);

  if (!isCorrectPassword) {
    throw new ApiError(400, "Invalid Credentials");
  }

  organizer.lastLogin = new Date();

  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(organizer);

  const loggedInOrganizer = await Organizer.findById(organizer._id).select(
    "-password -refreshToken -resetPasswordToken -emailVerificationToken -emailVerificationExpiry",
  );

  const isProd = process.env.NODE_ENV?.trim() === "production";
  const options = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "None" : "Lax",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        { organizer: loggedInOrganizer, accessToken, refreshToken },
        "Organization logged in successfully",
      ),
    );
});

export const organizerGoogleLoginController = asyncHandler(async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    throw new ApiError(400, "Google credential is required");
  }

  const ticket = await googleClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  if (!payload) {
    throw new ApiError(400, "Invalid google credentials");
  }

  const { sub: googleId, email, name, picture, email_verified } = payload;

  if (!email) {
    throw new ApiError(400, "Google account does not provide an email");
  }

  let organizer = await Organizer.findOne({
    $or: [{ googleId }, { email: email.toLocaleLowerCase().trim() }],
  });

  // if new registration then this part
  if (!organizer) {
    return res.status(200).json(
      new ApiResponse(
        200,
        {
          onboardingRequired: true,
          googleUser: {
            googleId,
            email: email.toLowerCase().trim(),
            name: name || "",
            picture: picture || "",
            email_verified: email_verified || false,
          },
        },
        "Google authentication successful. Please Register the Organization.",
      ),
    );
  }

  if (organizer.status !== "active") {
    throw new ApiError(403, `Your account is ${organizer.status}`);
  }

  if (!organizer.googleId) {
    organizer.googleId = googleId;
  }

  organizer.profileImage = picture || organizer.profileImage;
  organizer.lastLogin = new Date();

  if (email_verified) {
    organizer.isVerified = true;
  }

  organizer.authProvider = "google";

  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(organizer);

  const loggedInOrganizer = await Organizer.findById(organizer._id).select(
    "-password -refreshToken -resetPasswordToken -emailVerificationToken -emailVerificationExpiry",
  );

  // later i have to change it to production level because currently i am in developer mode
  const isProd = process.env.NODE_ENV?.trim() === "prod";

  const options = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "None" : "Lax",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        {
          organizer: loggedInOrganizer,
          accessToken,
          refreshToken,
          onboardingRequired: false,
        },
        "Organizer logged in with google",
      ),
    );
});

export const organizerGoogleRegistrationController = asyncHandler(
  async (req, res) => {
    const {
      credential,
      organizationName,
      organizerName,
      mobileNo,
      country,
      termsAccepted,
    } = req.body;

    if (
      !credential ||
      !organizationName ||
      !organizerName ||
      !mobileNo ||
      !country ||
      termsAccepted === undefined
    ) {
      throw new ApiError(400, "All fields required");
    }

    const isTermsTrue = termsAccepted === true || termsAccepted === "true";

    if (!isTermsTrue) {
      throw new ApiError(400, "please accept the terms & conditions first");
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw new ApiError(400, "Invalid google credentials");
    }

    const { sub: googleId, email, name, picture, email_verified } = payload;

    if (!email) {
      throw new ApiError(400, "Google account does not provide an email");
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingOrganizer = await Organizer.findOne({
      $or: [
        { googleId },
        { email: normalizedEmail },
        { organizerName: organizationName.trim() },
      ],
    });

    if (existingOrganizer) {
      throw new ApiError(409, "Organizer with this email already exists");
    }

    const organizer = await Organizer.create({
      organizerName: organizerName.trim(),
      organizationName: organizationName.trim(),
      email: normalizedEmail,
      mobileNo: mobileNo.trim(),
      country: country.trim(),
      termsAccepted: true,

      googleId,
      profileImage: picture || "",

      authProvider: "google",

      isVerified: email_verified === true,

      lastLogin: new Date(),
    });

    const { accessToken, refreshToken } =
      await generateAccessAndRefreshToken(organizer);

    const createdOrganizer = await Organizer.findById(organizer._id).select(
      "-password -refreshToken -resetPasswordToken -emailVerificationToken -emailVerificationExpiry",
    );

    const isProd = process.env.NODE_ENV?.trim() === "production";

    const options = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
    };

    // 11. Send tokens and organizer
    return res
      .status(201)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(
        new ApiResponse(
          201,
          {
            organizer: createdOrganizer,
            accessToken,
            refreshToken,
          },
          "Organization registered successfully with Google",
        ),
      );
  },
);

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
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { organizerName, email } = req.body;

  if (!organizerName || !email) {
    throw new ApiError(400, "Name and Email are required");
  }

  const organizer = await Organizer.findByIdAndUpdate(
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
    .json(new ApiResponse(200, organizer, "Profile updated successfully"));
});

export const forgotPassword = asyncHandler(async (req, res) => {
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
    subject: "Reset ur password",
    html,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password reset email sent successfully"));
});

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
        "Password reset successful. Please login with your new password.",
      ),
    );
});

export const getOrganizerSettings = asyncHandler(async (req, res) => {
  const organizer = await Organizer.findById(req.organizer._id).select(
    "settings",
  );

  if (!organizer) {
    throw new ApiError(400, "Organizer not found");
  }

  return res.status(200).json({
    success: true,
    message: "Organizer Settings fetch successfully",
    settings: organizer.settings,
  });
});

export const updateOrganizerSettings = asyncHandler(async (req, res) => {
  const organizer = await Organizer.findById(req.organizer._id);
  if (!organizer) {
    throw new ApiError(404, "Organizer not found");
  }

  const { profile, payouts, notifications, rules } = req.body;

  if (profile) {
    organizer.settings.profile = {
      ...organizer.settings.profile,
      ...profile,
    };
  }

  if (payouts) {
    organizer.settings.payouts = {
      ...organizer.settings.payouts,
      ...payouts,
    };
  }

  if (notifications) {
    organizer.settings.notifications = {
      ...organizer.settings.notifications,
      ...notifications,
    };
  }

  if (rules) {
    organizer.settings.rules = {
      ...organizer.settings.rules,
      ...rules,
    };
  }

  await organizer.save();

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        organizer.settings,
        "Organizer profile updated successfully",
      ),
    );
});

export const refreshOrganizerToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    throw new ApiError(401, "Refresh token is not found");
  }

  const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

  const organizer = await Organizer.findById(decoded?._id);

  if (!organizer) {
    throw new ApiError(401, "Organizer not found");
  }

  if (organizer.refreshToken !== token) {
    throw new ApiError(401, "Invalid refresh token");
  }

  const accessToken = organizer.generateAuthToken();

  const options = {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
    secure: process.env.NODE_ENV?.trim() === "production",
  };

  res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .json(
      new ApiResponse(
        200,
        {},
        "Organizer refresh token refreshed successfully",
      ),
    );
});
