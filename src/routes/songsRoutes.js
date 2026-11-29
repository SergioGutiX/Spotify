import express from "express"
const router = express.Router()

import songsControllers from "../controllers/songsControllers.js"

import validate from "../middlewares/validate.js"
import { idParamSchema, songBodySchema } from "../schemas/songsSchema.js"

router
    .get("/", songsControllers.getSongs)
    .get("/:id", validate(idParamSchema, "params"), songsControllers.getOneSong)
    .post("/", validate(songBodySchema, "body"), songsControllers.createSong)
    .put("/:id", validate(idParamSchema, "params"), validate(songBodySchema, "body"), songsControllers.updateSong)
    .delete("/:id", validate(idParamSchema, "params"), songsControllers.deleteSong)

export default router