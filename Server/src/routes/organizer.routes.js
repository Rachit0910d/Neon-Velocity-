import express from "express";
import { validate } from "../middlewares/validator.middleware.js";
import {
  registerOrganizerController,
  loginOrganizerController,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
  logoutOrganizer,
  organizerGoogleLoginController,
  organizerGoogleRegistrationController,
  refreshOrganizerToken,
} from "../controllers/organizer.controller.js";
import {
  organizerRegisterValidator,
  organizerLoginValidator,
  organizerProfileUpdateValidator,
} from "../validators/organizer.validator.js";
import { verifyOrganizerJWT } from "../middlewares/verifyOrganizerJWT.middleware.js";
import organizerSettingRouter from "./organizerSettings.routes.js";

const router = express.Router();

router.use("/", organizerSettingRouter);

router
  .route("/register")
  .post(organizerRegisterValidator(), validate, registerOrganizerController);

router
  .route("/login")
  .post(organizerLoginValidator(), validate, loginOrganizerController);

router.route("/home").get(verifyOrganizerJWT, getProfile);

router.route("/logout").post(verifyOrganizerJWT, logoutOrganizer);

router
  .route("/update-profile")
  .patch(
    verifyOrganizerJWT,
    organizerProfileUpdateValidator(),
    validate,
    updateProfile,
  );

router.route("/forgot-password").post(forgotPassword);

router.route("/reset-password/:token").post(resetPassword);

// google login route

router.route("/google").post(organizerGoogleLoginController);

router.route("/google/register").post(organizerGoogleRegistrationController);

router.route("/refresh-token").post(refreshOrganizerToken);

export default router;
