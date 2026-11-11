import { Router } from "express";
import { createGame, deleteGame, getAllGames, updateGame } from "../controllers/game.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

router.route("/").post(upload.single("image"), createGame);

router.route("/").get(getAllGames);

router.route("/:id").delete(deleteGame);

router.route("/:id").patch(upload.single("image"), updateGame);

export default router;
