import express from "express";
import {
  userLoginValidator,
  userRegisterValidator,
} from "../validators/user.validator.js";
import {
  refreshAccessToken,
  registerUserController,
  getProfile,
  userLoginController,
  updateUserProfile,
  forgotPassword,
  resetPassword,
  logoutUser,
  googleLoginController,
  facebookLoginController,
} from "../controllers/user.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { verifyJWT } from "../middlewares/verifyJWT.middleware.js";
import passport from "../config/passport.js";

const router = express.Router();

router
  .route("/register")
  .post(userRegisterValidator(), validate, registerUserController);

router
  .route("/login")
  .post(userLoginValidator(), validate, userLoginController);

router.route("/refresh-token").post(refreshAccessToken);

router.route("/logout").post(verifyJWT, logoutUser);

router.route("/profile").get(verifyJWT, getProfile);

router.route("/update-profile").patch(verifyJWT, updateUserProfile);

router.route("/forgot-password").post(forgotPassword);

router.route("/reset-password/:token").post(resetPassword);

// router.route("/verify-email/:token").get(verifyEmail);

// router.route("/resend-verification").post(verifyJWT, resendVerificationEmail);

router.route("/google").get(
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "consent select_account",
  }),
);

router.route("/google/callback").get(
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login`,
  }),
  googleLoginController,
);

router.route("/facebook").get(
  passport.authenticate("facebook", {
    scope: ["email"],
  }),
);

router.route("/facebook/callback").get(
  passport.authenticate("facebook", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login`,
  }),
  facebookLoginController,
);

export default router;
