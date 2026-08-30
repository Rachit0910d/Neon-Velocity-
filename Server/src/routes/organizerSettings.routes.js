import { Router } from "express";
import { verifyOrganizerJWT } from "../middlewares/verifyOrganizerJWT.middleware.js";
import {
  getOrganizerSettings,
  updateOrganizerSettings,
} from "../controllers/organizer.controller.js";
import organizerSettingsValidator from "../validators/organizerSettings.validator.js";
import {validate} from "../middlewares/validator.middleware.js";

const router = Router();

router
  .route("/settings")
  .get(verifyOrganizerJWT, getOrganizerSettings)
  .patch(verifyOrganizerJWT, organizerSettingsValidator(), validate, updateOrganizerSettings);



export default router;