import { Router } from "express";
import {
  createTournament,
  getAllPublicTournaments,
  getOrganizerTournaments,
  getTournamentById,
} from "../controllers/tournament.controller.js";
import { verifyOrganizerJWT } from "../middlewares/verifyOrganizerJWT.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/verifyJWT.middleware.js";
import {
  cancelTournamentRegistration,
  getMyRegistrations,
  registerForTournament,
} from "../controllers/registration.controller.js";

const router = Router();

router.route("/create-tournament").post(
  upload.fields([
    { name: "banner", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  verifyOrganizerJWT,
  createTournament,
);

router
  .route("/get-tournaments")
  .get(verifyOrganizerJWT, getOrganizerTournaments);

router.route("/get-public-tournaments").get(getAllPublicTournaments);

router.route("/:tournamentId/register").post(verifyJWT, registerForTournament);

router.route("/my-registrations").get(verifyJWT, getMyRegistrations);

router
  .route("/:tournamentId/cancel-registration")
  .patch(verifyJWT, cancelTournamentRegistration);

router.route("/:id").get(getTournamentById);


export default router;
