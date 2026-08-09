import express from 'express';
import { validate } from '../middlewares/validator.middleware.js';
import { registerOrganizerController, loginOrganizerController, getProfile, updateProfile, forgotPassword, resetPassword, logoutOrganizer } from '../controllers/organizer.controller.js';
import {organizerRegisterValidator, organizerLoginValidator} from '../validators/organizer.validator.js';
import {verifyOrganizerJWT} from "../middlewares/verifyOrganizerJWT.middleware.js";

const router = express.Router();


router.route("/register").post(organizerRegisterValidator(), validate, registerOrganizerController);

router.route("/login").post(organizerLoginValidator(), validate, loginOrganizerController);

router.route("/home").get(verifyOrganizerJWT, getProfile);

router.route("/logout").post(verifyOrganizerJWT, logoutOrganizer);

router.route("/update-profile").patch(verifyOrganizerJWT, updateProfile);

router.route("/forgot-password").post(forgotPassword);

router.route("/reset-password/:token").post(resetPassword);
export default router;