import {Router} from "express";
import { createTournament } from "../controllers/tournament.controller.js";
import  {verifyOrganizerJWT}  from "../middlewares/verifyOrganizerJWT.middleware.js";


const router = Router();

router.route("/").post(verifyOrganizerJWT, createTournament);

export default router;