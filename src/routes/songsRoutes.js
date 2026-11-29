import express from "express"
const router = express.Router()

import songsControllers from "../controllers/songsControllers.js"

router
    .get("/", songsControllers.getSongs)
    .get("/:id", songsControllers.getOneSong)
    .post("/", songsControllers.createSong)
    .put("/:id", songsControllers.updateSong)
    .delete("/:id", songsControllers.deleteSong)

export default router