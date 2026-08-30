import User from "../models/users.model.js";
import bcrypt from "bcrypt";
import { ApiError } from "../utils/api-errors.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/api-response.js";
import forgotPasswordTemplate from "../templates/forgotPassword.template.js";
import sendEmail from "../utils/sendEmail.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const generateAccessAndRefreshToken = async (user) => {
  const accessToken = user.generateAuthToken();
  const refreshToken = user.generateRefreshToken();

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return { accessToken, refreshToken };
};

const registerUserController = asyncHandler(async (req, res) => {
  const { email, password, username, phone, termsAccepted } = req.body;

  if (!email || !password || !username || !phone) {
    throw new ApiError(
      400,
      "All fields (email, password, username, phone number) are required",
    );
  }

  if (!termsAccepted) {
    return res
      .status(400)
      .json(new ApiResponse(400, "You must accept the Terms & Conditions"));
  }

  const userAlreadyExist = await User.findOne({
    $or: [{ username }, { email }],
  }).select("-password -refreshToken");

  if (userAlreadyExist) {
    throw new ApiError(409, "User already exists", []);
  }

  const hashedPassword = await User.hashPassword(password);

  const user = await User.create({
    username: username,
    email: email.trim().toLowerCase(),
    passwordHash: hashedPassword,
    phone: phone,
    termsAccepted,
    authProvider: "local",
    isVerified: true,
  });

  const accessToken = user.generateAuthToken();

  res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { user: user },
        "User registered ho gya. ja ab login kr le",
      ),
    );
});

const userLoginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password both are required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });

  if (!user) {
    throw new ApiError(400, "User doesn't exists");
  }

  if (user.authProvider === "google") {
    throw new ApiError(
      400,
      "This account uses Google Sign-In. Please continue with Google",
    );
  }

  const isCorrectPassword = await user.comparePassword(password);

  if (!isCorrectPassword) {
    throw new ApiError(400, "Ivalid Credentails");
  }

  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(user);

  const options = {
    httpOnly: true,
    sameSite: "Strict",
    secure: false,
  };

  res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, { user }, "User logged in successfully"));
});

const googleLoginController = asyncHandler(async (req, res) => {
  const user = req.user;

  // generate tokens
  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(user);

  // set cookies
  const options = {
    httpOnly: true,
    sameSite: "Strict",
    secure: false,
  };

  // redirect frontend

  return res
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .redirect(`${process.env.FRONTEND_URL}/social-success`);
});

const facebookLoginController = asyncHandler(async (req, res) => {
  const user = req.user;

  // generate tokens
  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(user);

  // set cookies
  const options = {
    httpOnly: true,
    sameSite: "Strict",
    secure: false,
  };

  // redirect frontend

  return res
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .redirect(`${process.env.FRONTEND_URL}/social-success`);
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  try {
    const incomingRefreshToken =
      req.cookies?.refreshToken || req.body.refreshToken;

    if (!incomingRefreshToken) {
      return res
        .status(401)
        .json(new ApiError(401, { message: "Unauthorized request" }));
    }

    //verify token
    const decodedToken = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET,
    );

    //compare with db
    const user = await User.findById(decodedToken._id);

    if (!user) {
      throw new ApiError(401, " Invalid refresh token.");
    }
    //create new access token
    if (incomingRefreshToken !== user.refreshToken) {
      return res.status(401).json(
        new ApiError(401, {
          message: "Refresh Token is expired or already used.",
        }),
      );
    }

    //return new access token and refresh token
    const { accessToken, refreshToken } =
      await generateAccessAndRefreshToken(user);

    const options = {
      httpOnly: true,
      sameSite: "Strict",
      secure: false,
    };
    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(
        new ApiResponse(
          200,
          accessToken,
          "Refresh token refreshed successfully",
        ),
      );
  } catch (error) {
    throw new res.status(401).json(
      new ApiError(401, "Invalid or expired refresh token."),
    );
  }
});

const getProfile = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, req.user, "Profile fetched successfully"));
});

const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user._id,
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

const updateUserProfile = asyncHandler(async (req, res) => {
  const { username, email } = req.body;

  if (!username || !email) {
    throw new ApiError(400, "Name and Email are required");
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: {
        username,
        email,
      },
    },
    { new: true },
  ).select("-password -refreshToken");

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Profile updated successfully"));
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw new ApiError(400, "Email is required");
  }

  const user = await User.findOne({ email });

  if (!user) {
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

  if (user.authProvider === "google") {
    throw new ApiError(400, "This account doesn't have a password.");
  }

  const resetToken = user.generateResetPasswordToken();

  await user.save({ validateBeforeSave: false });

  // reset passowrd link
  const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  // generate email
  const html = forgotPasswordTemplate({
    username: user.username,
    resetLink,
  });

  // send email
  await sendEmail({
    to: user.email,
    subject: "Reset ur passowrd",
    html,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password reset email sent successfully"));
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!password) {
    throw new ApiError(400, "All fields are required");
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpiry: {
      $gt: Date.now(),
    },
  });

  if (!user) {
    throw new ApiError(400, "Reset token is invalid or has expired");
  }

  user.passwordHash = await User.hashPassword(password);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpiry = undefined;

  await user.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        {},
        "Password reset successfull. Please login with your new password.",
      ),
    );
});

export {
  registerUserController,
  userLoginController,
  refreshAccessToken,
  getProfile,
  logoutUser,
  updateUserProfile,
  forgotPassword,
  resetPassword,
  generateAccessAndRefreshToken,
  googleLoginController,
  facebookLoginController,
};
